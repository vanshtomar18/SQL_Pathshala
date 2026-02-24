const express = require('express');
const router = express.Router();
const { db } = require('../config/db');

router.get('/', (req, res) => {
    try {
        const rows = db.prepare(
            'SELECT id, title, description, difficulty, tables_used FROM assignments ORDER BY difficulty, id'
        ).all();

        const data = rows.map((row) => ({
            ...row,
            tables_used: JSON.parse(row.tables_used),
        }));

        res.json({ success: true, data });
    } catch (error) {
        console.error('Error fetching assignments:', error.message);
        res.status(500).json({ success: false, error: 'Failed to fetch assignments' });
    }
});

router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        const assignment = db.prepare('SELECT * FROM assignments WHERE id = ?').get(id);

        if (!assignment) {
            return res.status(404).json({ success: false, error: 'Assignment not found' });
        }

        assignment.tables_used = JSON.parse(assignment.tables_used);
        const tablesUsed = assignment.tables_used;

        const tablesData = [];
        for (const tableName of tablesUsed) {
            const schemaRows = db.prepare(`PRAGMA table_info(${tableName})`).all();
            const schema = schemaRows.map((col) => ({
                column_name: col.name,
                data_type: col.type || 'TEXT',
                is_nullable: col.notnull === 0 ? 'YES' : 'NO',
            }));

            const sampleData = db.prepare(`SELECT * FROM ${tableName} LIMIT 10`).all();
            const columns = sampleData.length > 0 ? Object.keys(sampleData[0]) : schemaRows.map((c) => c.name);

            tablesData.push({
                tableName,
                schema,
                sampleData,
                columns,
            });
        }

        res.json({
            success: true,
            data: {
                assignment,
                tables: tablesData,
            },
        });
    } catch (error) {
        console.error('Error fetching assignment:', error.message);
        res.status(500).json({ success: false, error: 'Failed to fetch assignment details' });
    }
});

module.exports = router;
