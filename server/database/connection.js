import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("floorplanner.db");

db.exec("PRAGMA foreign_keys = ON;");

export default db;
