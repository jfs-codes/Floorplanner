import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("floorplanner.db");

export default db;
