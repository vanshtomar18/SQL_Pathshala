require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectMongoDB } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/query', require('./routes/query'));
app.use('/api/hints', require('./routes/hints'));
app.use('/api/attempts', require('./routes/attempts'));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'CipherSQLStudio API is running' });
});

const startServer = async () => {
    await connectMongoDB();
    app.listen(PORT, () => {
        console.log(`🚀 CipherSQLStudio server running on http://localhost:${PORT}`);
    });
};

startServer();
