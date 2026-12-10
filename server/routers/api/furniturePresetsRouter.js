import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn } from "../../middleware/authMiddleware.js";

const router = Router();

router.use("/api/furniture-presets", isLoggedIn);

router.get("/api/furniture-presets", (req, res) => {
  const furniturePresets = db
    .prepare("SELECT * FROM furniture_presets WHERE owner_id IS NULL OR owner_id = ?;")
    .all(req.session.userId);

  res.send({ data: furniturePresets });
});

router.post("/api/furniture-presets", (req, res) => {
  const { title, color, type, length, width } = req.body || {};

  if (!title || !color || !type || !length || !width) {
    return res.status(400).send({ errorMessage: "Please fill out all the information" });
  }

  const insertResult = db
    .prepare("INSERT INTO furniture_presets (title, color, type, length, width, owner_id) VALUES (?, ?, ?, ?, ?, ?);")
    .run(title, color, type, length, width, req.session.userId);

  const furniturePreset = db.prepare("SELECT * FROM furniture_presets WHERE id = ?;").get(insertResult.lastInsertRowid);

  res.send({ data: furniturePreset });
});

router.delete("/api/furniture-presets/:furniturePresetId", (req, res) => {
  const ownedFurniturePreset = db
    .prepare("SELECT * FROM furniture_presets WHERE id = ? AND owner_id = ?;")
    .get(req.params.furniturePresetId, req.session.userId);

  if (!ownedFurniturePreset) {
    return res.status(404).send({ errorMessage: "Furniture preset wasn't found" });
  }

  db.prepare("DELETE FROM furniture_presets WHERE id = ?;").run(req.params.furniturePresetId);

  res.send({ data: ownedFurniturePreset });
});

export default router;
