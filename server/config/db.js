const Database = require('better-sqlite3');
const mongoose = require('mongoose');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'cipher_sql_studio.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

console.log('✅ Connected to SQLite at', dbPath);

let mongoConnected = false;

const connectMongoDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/cipher_sql_studio';
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    mongoConnected = true;
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    mongoConnected = false;
    console.warn('⚠️  MongoDB not available — query history will not be saved.');
    console.warn('   The app will still work for assignments, queries, and hints.');
  }
};

module.exports = { db, connectMongoDB, isMongoConnected: () => mongoConnected };
