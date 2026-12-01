import { Router } from "express";
import db from '../../database/connection.js';
import { isLoggedIn } from "../../middleware/authMiddleware.js";

const router = Router();

router.get("/api/projects", isLoggedIn, (req, res) => {
  const projects = db
    .prepare("SELECT * FROM projects WHERE owner_id = ?;")
    .all(req.session.userId);

  res.send({ data: projects });
});

router.get("/api/projects/:id", (req, res) => {
  res.send();
});

router.post("/api/projects", (req, res) => {
  res.send();
});

router.patch("/api/projects/:id", (req, res) => {
  res.send();
});

router.delete("/api/projects/:id", (req, res) => {
  res.send();
});

export default router;
