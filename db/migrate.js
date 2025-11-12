const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const dbFile = path.join(__dirname, 'database.sqlite');
const db = new Database(dbFile);
const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

db.exec(sql);
console.log('Migration applied.');
