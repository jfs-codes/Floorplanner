import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectMember } from "../../middleware/authMiddleware.js";

const router = Router();

router.use("/api/projects/:projectId/collaborators", isLoggedIn, isProjectMember);

router.post("/api/projects/:projectId/collaborators", (req, res) => {
  const { email } = req.body || {};

  if (!email) {
    return res.status(400).send({ errorMessage: "You must enter an email address" });
  }

  const user = db.prepare("SELECT id, email FROM users WHERE email = ?;").get(email);

  if (!user) {
    return res.status(404).send({ errorMessage: "No account found with that email" });
  }

  if (user.id === req.session.userId) {
    return res.status(400).send({ errorMessage: "You can't share a project with yourself" });
  }

  const sharedProject = db
    .prepare("SELECT * FROM projects_shared WHERE project_id = ? AND user_id = ?;")
    .get(req.params.projectId, user.id);

  if (sharedProject) {
    return res.status(400).send({ errorMessage: "Project is already shared with this person" });
  }

  db.prepare("INSERT INTO projects_shared (project_id, user_id) VALUES (?, ?);").run(req.params.projectId, user.id);

  res.send({ data: user });
});

export default router;
