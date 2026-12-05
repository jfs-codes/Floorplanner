import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner } from "../../middleware/authMiddleware.js";

const router = Router();

router.get("/api/projects", isLoggedIn, (req, res) => {
  const projects = db.prepare("SELECT * FROM projects WHERE owner_id = ?;").all(req.session.userId);

  res.send({ data: projects });
});

router.get("/api/projects/:projectId", isLoggedIn, isProjectOwner, (req, res) => {
  res.send({ data: req.project });
});

router.post("/api/projects", isLoggedIn, (req, res) => {
  const { title } = req.body || {};

  let insertResult;

  if (title) {
    insertResult = db.prepare("INSERT INTO projects (owner_id, title) VALUES (?, ?);").run(req.session.userId, title);
  } else {
    insertResult = db.prepare("INSERT INTO projects (owner_id) VALUES (?);").run(req.session.userId);
  }

  const project = db.prepare("SELECT * FROM projects WHERE id = ?;").get(insertResult.lastInsertRowid);

  res.send({ data: project });
});

router.patch("/api/projects/:projectId", isLoggedIn, isProjectOwner, (req, res) => {
  const { title } = req.body || {};

  const newTitle = title || req.project.title;

  db.prepare("UPDATE projects SET title = ? WHERE id = ?;").run(newTitle, req.params.projectId);

  const project = db.prepare("SELECT * FROM projects WHERE id = ?;").get(req.params.projectId);

  res.send({ data: project });
});

router.delete("/api/projects/:projectId", isLoggedIn, isProjectOwner, (req, res) => {
  const result = db.prepare("DELETE FROM projects WHERE id = ?;").run(req.params.projectId);

  res.send({ data: result });
});

export default router;
