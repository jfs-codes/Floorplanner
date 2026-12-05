import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner } from "../../middleware/authMiddleware.js";

const router = Router();

router.get(
  "/api/projects/:projectId/rooms",
  isLoggedIn,
  isProjectOwner,
  (req, res) => {
    const rooms = db
      .prepare("SELECT * FROM rooms WHERE project_id = ?;")
      .all(req.project.id);

    res.send({ data: rooms });
  },
);

router.post(
  "/api/projects/:projectId/rooms",
  isLoggedIn,
  isProjectOwner,
  (req, res) => {
    res.send({});
  },
);

router.patch(
  "/api/projects/:projectId/rooms/:roomId",
  isLoggedIn,
  isProjectOwner,
  (req, res) => {
    res.send();
  },
);

router.delete(
  "/api/projects/:projectId/rooms/:roomId",
  isLoggedIn,
  isProjectOwner,
  (req, res) => {
    res.send();
  },
);

export default router;
