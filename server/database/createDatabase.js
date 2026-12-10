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
    color TEXT NOT NULL DEFAULT '#b08968',
    type TEXT NOT NULL DEFAULT 'furniture' CHECK( type IN ('furniture', 'door', 'window') ),
    length REAL NOT NULL,
    width REAL NOT NULL,
    x_position REAL NOT NULL,
    y_position REAL NOT NULL,
    rotation INTEGER NOT NULL DEFAULT 0,
    project_id INTEGER NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS furniture_presets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled furniture',
    color TEXT NOT NULL DEFAULT '#b08968',
    type TEXT NOT NULL DEFAULT 'furniture' CHECK( type IN ('furniture', 'door', 'window') ),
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

if (createMode) {
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Single Bed', 200, 90);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Double Bed', 200, 160);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Desk', 70, 140);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Closet', 60, 100);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Couch', 90, 220);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Dining Table', 90, 160);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Chair', 50, 45);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Armchair', 85, 80);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('TV Table', 40, 160);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Coffee Table', 60, 110);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Fridge', 65, 60);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Oven', 60, 60);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Kitchen Counter', 60, 120);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Bookshelf', 30, 80);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Sink', 45, 60);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Toilet', 65, 40);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Shower', 90, 90);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Bath', 70, 170);");
  db.exec("INSERT INTO furniture_presets (title, type, length, width) VALUES ('Door', 'door', 90, 90);");
  db.exec("INSERT INTO furniture_presets (title, type, length, width) VALUES ('Window', 'window', 10, 120);");
  db.exec("INSERT INTO furniture_presets (title, length, width) VALUES ('Custom Item', 100, 100);");
}
