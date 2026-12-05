import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner, isRoomInProject } from "../../middleware/authMiddleware.js";

const router = Router();

router.use("/api/projects/:projectId/rooms/:roomId/furniture", isLoggedIn, isProjectOwner, isRoomInProject);

router.get("/api/projects/:projectId/rooms/:roomId/furniture", (req, res) => {
  const furniture = db.prepare("SELECT * FROM furniture WHERE room_id = ?;").all(req.params.roomId);

  res.send({ data: furniture });
});

router.post("/api/furniture", (req, res) => {
  res.send();
});

router.patch("/api/furniture/:id", (req, res) => {
  res.send();
});

router.delete("/api/furniture/:id", (req, res) => {
  res.send();
});

export default router;
