import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn, isProjectOwner } from "../../middleware/authMiddleware.js";

const router = Router();

router.use("/api/projects/:projectId/furniture", isLoggedIn, isProjectOwner);

router.get("/api/projects/:projectId/furniture", (req, res) => {
  const furniture = db.prepare("SELECT * FROM furniture WHERE project_id = ?;").all(req.params.projectId);

  res.send({ data: furniture });
});

router.post("/api/projects/:projectId/furniture", (req, res) => {
  res.send();
});

router.patch("/api/projects/:projectId/furniture/:furnitureId", (req, res) => {
  res.send();
});

router.delete("/api/projects/:projectId/furniture/:furnitureId", (req, res) => {
  res.send();
});

export default router;
