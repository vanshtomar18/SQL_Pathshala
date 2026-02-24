const express = require('express');
const router = express.Router();
const QueryAttempt = require('../models/QueryAttempt');

router.get('/:assignmentId', async (req, res) => {
    try {
        const { assignmentId } = req.params;
        const attempts = await QueryAttempt.find({ assignmentId: parseInt(assignmentId) })
            .sort({ executedAt: -1 })
            .limit(50);

        res.json({ success: true, data: attempts });
    } catch (error) {
        console.error('Error fetching attempts:', error.message);
        res.status(500).json({ success: false, error: 'Failed to fetch attempts' });
    }
});

module.exports = router;
