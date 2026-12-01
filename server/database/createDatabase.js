import db from "./connection.js";

const createMode = process.argv.includes("--create-database");

if (createMode) {
  db.exec("DROP TABLE IF EXISTS users;");
}

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
    );
    `);
