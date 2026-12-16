import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectMember, isRoomInProject } from "../../middleware/authMiddleware.js";
import { isValidItemChange } from "../../middleware/validationMiddleware.js";

const router = Router();

router.use("/api/projects/:projectId/rooms", isLoggedIn, isProjectMember);

router.get("/api/projects/:projectId/rooms", (req, res) => {
  const rooms = db.prepare("SELECT * FROM rooms WHERE project_id = ?;").all(req.params.projectId);

  res.send({ data: rooms });
});

router.post("/api/projects/:projectId/rooms", (req, res) => {
  const edgeResult = db
    .prepare("SELECT MAX(x_position + width) AS furthest_right_edge FROM rooms WHERE project_id = ?;")
    .get(req.params.projectId);

  const newXPosition = edgeResult.furthest_right_edge ?? 700;

  const insertResult = db
    .prepare("INSERT INTO rooms (x_position, y_position, project_id) VALUES (?, ?, ?);")
    .run(newXPosition, 200, req.params.projectId);

  const room = db.prepare("SELECT * FROM rooms WHERE id = ?;").get(insertResult.lastInsertRowid);

  res.send({ data: room });
});

router.patch("/api/projects/:projectId/rooms/:roomId", isRoomInProject, isValidItemChange, (req, res) => {
  const { title, color, length, width, x_position, y_position } = req.body || {};

  const newTitle = title || req.room.title;
  const newColor = color || req.room.color;
  const newLength = length || req.room.length;
  const newWidth = width || req.room.width;
  const newXPosition = x_position ?? req.room.x_position;
  const newYPosition = y_position ?? req.room.y_position;

  db.prepare(
    "UPDATE rooms SET title = ?, color = ?, length = ?, width = ?, x_position = ?, y_position = ? WHERE id = ?;",
  ).run(newTitle, newColor, newLength, newWidth, newXPosition, newYPosition, req.params.roomId);

  const room = db.prepare("SELECT * FROM rooms WHERE id = ?;").get(req.params.roomId);

  res.send({ data: room });
});

router.delete("/api/projects/:projectId/rooms/:roomId", isRoomInProject, (req, res) => {
  db.prepare("DELETE FROM rooms WHERE id = ?;").run(req.params.roomId);

  res.send({ data: req.room });
});

export default router;
