import db from "./connection.js";

const createMode = process.argv.includes("--create-database");

if (createMode) {
  db.exec("DROP TABLE IF EXISTS projects_shared;");
  db.exec("DROP TABLE IF EXISTS furniture_presets;");
  db.exec("DROP TABLE IF EXISTS furniture;");
  db.exec("DROP TABLE IF EXISTS rooms;");
  db.exec("DROP TABLE IF EXISTS projects;");
  db.exec("DROP TABLE IF EXISTS users;");
}

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled project',
    owner_id INTEGER NOT NULL, 
    FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled room',
    color TEXT NOT NULL DEFAULT '#a3b18a',
    length REAL NOT NULL DEFAULT 400,
    width REAL NOT NULL DEFAULT 300,
    x_position REAL NOT NULL,
    y_position REAL NOT NULL,
    project_id INTEGER NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS furniture (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled furniture',
    color TEXT NOT NULL DEFAULT '#a3b18a',
    length REAL NOT NULL,
    width REAL NOT NULL,
    x_position REAL NOT NULL,
    y_position REAL NOT NULL,
    rotation INTEGER NOT NULL DEFAULT 0,
    room_id INTEGER NOT NULL,
    FOREIGN KEY (room_id) REFERENCES rooms (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS furniture_presets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled furniture',
    color TEXT NOT NULL DEFAULT '#a3b18a',
    length REAL NOT NULL,
    width REAL NOT NULL,
    owner_id INTEGER,
    FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS projects_shared (
    user_id INTEGER NOT NULL,
    project_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE,
    UNIQUE (project_id, user_id)
    );
    `);
