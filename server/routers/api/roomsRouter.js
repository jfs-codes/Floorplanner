import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner } from "../../middleware/authMiddleware";

const router = Router();

router.get("/api/projects/:id/rooms", isLoggedIn, isProjectOwner, (req, res) => {
    const rooms = db
      .prepare("SELECT * FROM rooms WHERE project_id = ?;")
      .all(req.project.id);

    res.send({ data: rooms });
  });

router.post("/api/projects/:id/rooms", isLoggedIn, isProjectOwner, (req, res) => {
    res.send({});
  });

router.patch("/api/projects/:id/rooms/:id", isLoggedIn, isProjectOwner, (req, res) => {
    res.send();
  });

router.delete("/api/projects/:id/rooms/:id", isLoggedIn, isProjectOwner, (req, res) => {
    res.send();
  });

export default router;
