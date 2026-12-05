import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner } from "../../middleware/authMiddleware.js";

const router = Router();

router.get("/api/projects/:projectId/rooms", isLoggedIn, isProjectOwner, (req, res) => {
  const rooms = db.prepare("SELECT * FROM rooms WHERE project_id = ?;").all(req.params.projectId);

  res.send({ data: rooms });
});

router.post("/api/projects/:projectId/rooms", isLoggedIn, isProjectOwner, (req, res) => {
  const edgeResult = db
    .prepare("SELECT MAX(x_position + width) AS furthest_right_edge FROM rooms WHERE project_id = ?;")
    .get(req.params.projectId);

  const newXPosition = edgeResult.furthest_right_edge ?? 0;

  const insertResult = db
    .prepare("INSERT INTO rooms (x_position, y_position, project_id) VALUES (?, ?, ?);")
    .run(newXPosition, 0, req.params.projectId);

  const room = db.prepare("SELECT * FROM rooms WHERE id = ?;").get(insertResult.lastInsertRowid);

  res.send({ data: room });
});

router.patch("/api/projects/:projectId/rooms/:roomId", isLoggedIn, isProjectOwner, (req, res) => {
  res.send();
});

router.delete("/api/projects/:projectId/rooms/:roomId", isLoggedIn, isProjectOwner, (req, res) => {
  res.send();
});

export default router;
