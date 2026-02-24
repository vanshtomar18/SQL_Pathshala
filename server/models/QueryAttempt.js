const mongoose = require('mongoose');

const queryAttemptSchema = new mongoose.Schema({
    assignmentId: {
        type: Number,
        required: true,
    },
    query: {
        type: String,
        required: true,
    },
    success: {
        type: Boolean,
        default: false,
    },
    errorMessage: {
        type: String,
        default: null,
    },
    executedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('QueryAttempt', queryAttemptSchema);
