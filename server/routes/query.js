const express = require('express');
const router = express.Router();
const { db } = require('../config/db');
const QueryAttempt = require('../models/QueryAttempt');

const BLOCKED_KEYWORDS = [
    'DROP', 'ALTER', 'CREATE', 'TRUNCATE', 'DELETE',
    'UPDATE', 'INSERT', 'GRANT', 'REVOKE', 'COPY',
    'VACUUM', 'REINDEX', 'COMMENT', 'LOCK',
    'ATTACH', 'DETACH', 'PRAGMA',
];

const validateQuery = (query) => {
    const upperQuery = query.toUpperCase().trim();

    for (const keyword of BLOCKED_KEYWORDS) {
        const regex = new RegExp(`\\b${keyword}\\b`);
        if (regex.test(upperQuery)) {
            return {
                valid: false,
                error: `Query contains blocked keyword: ${keyword}. Only SELECT queries are allowed.`,
            };
        }
    }

    if (!upperQuery.startsWith('SELECT') && !upperQuery.startsWith('WITH')) {
        return {
            valid: false,
            error: 'Only SELECT queries (and CTEs with WITH) are allowed.',
        };
    }

    return { valid: true };
};

router.post('/execute', async (req, res) => {
    const { query, assignmentId } = req.body;

    if (!query || !query.trim()) {
        return res.status(400).json({ success: false, error: 'Query cannot be empty' });
    }

    const validation = validateQuery(query);
    if (!validation.valid) {
        return res.status(400).json({ success: false, error: validation.error });
    }

    try {
        const startTime = Date.now();
        const stmt = db.prepare(query);
        const rows = stmt.all();
        const executionTime = Date.now() - startTime;

        const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

        try {
            await QueryAttempt.create({
                assignmentId: assignmentId || 0,
                query: query.trim(),
                success: true,
            });
        } catch (mongoErr) {
            console.warn('Failed to save query attempt:', mongoErr.message);
        }

        res.json({
            success: true,
            data: {
                rows,
                columns,
                rowCount: rows.length,
                executionTime: `${executionTime}ms`,
            },
        });
    } catch (error) {
        try {
            await QueryAttempt.create({
                assignmentId: assignmentId || 0,
                query: query.trim(),
                success: false,
                errorMessage: error.message,
            });
        } catch (mongoErr) {
            console.warn('Failed to save query attempt:', mongoErr.message);
        }

        res.status(400).json({
            success: false,
            error: error.message,
        });
    }
});

module.exports = router;
