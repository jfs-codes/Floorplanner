import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectMember, isFurnitureInProject } from "../../middleware/authMiddleware.js";
import { isValidItemChange } from "../../middleware/validationMiddleware.js";

const router = Router();

router.use("/api/projects/:projectId/furniture", isLoggedIn, isProjectMember);

router.get("/api/projects/:projectId/furniture", (req, res) => {
  const furniture = db.prepare("SELECT * FROM furniture WHERE project_id = ?;").all(req.params.projectId);

  res.send({ data: furniture });
});

router.post("/api/projects/:projectId/furniture", (req, res) => {
  const { preset_id } = req.body || {};

  if (!preset_id) {
    return res.status(400).send({ errorMessage: "You must choose a preset" });
  }

  const preset = db
    .prepare("SELECT * FROM furniture_presets WHERE id = ? AND (owner_id IS NULL OR owner_id = ?);")
    .get(preset_id, req.session.userId);

  if (!preset) {
    return res.status(404).send({ errorMessage: "No preset was found" });
  }

  const insertResult = db
    .prepare(
      "INSERT INTO furniture (title, color, type, length, width, x_position, y_position, project_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?);",
    )
    .run(preset.title, preset.color, preset.type, preset.length, preset.width, 700, 200, req.params.projectId);

  const furniture = db.prepare("SELECT * FROM furniture WHERE id = ?;").get(insertResult.lastInsertRowid);

  res.send({ data: furniture });
});

router.patch("/api/projects/:projectId/furniture/:furnitureId", isFurnitureInProject, isValidItemChange, (req, res) => {
  const { title, color, length, width, x_position, y_position, rotation } = req.body || {};

  const newTitle = title || req.furniture.title;
  const newColor = color || req.furniture.color;
  const newLength = length || req.furniture.length;
  const newWidth = width || req.furniture.width;
  const newXPosition = x_position ?? req.furniture.x_position;
  const newYPosition = y_position ?? req.furniture.y_position;
  const newRotation = rotation ?? req.furniture.rotation;

  db.prepare(
    "UPDATE furniture SET title = ?, color = ?, length = ?, width = ?, x_position = ?, y_position = ?, rotation = ? WHERE id = ?;",
  ).run(newTitle, newColor, newLength, newWidth, newXPosition, newYPosition, newRotation, req.params.furnitureId);

  const furniture = db.prepare("SELECT * FROM furniture WHERE id = ?;").get(req.params.furnitureId);

  res.send({ data: furniture });
});

router.delete("/api/projects/:projectId/furniture/:furnitureId", isFurnitureInProject, (req, res) => {
  db.prepare("DELETE FROM furniture WHERE id = ?;").run(req.params.furnitureId);

  res.send({ data: req.furniture });
});

export default router;
