import { Router } from "express";

const router = Router();

router.post("/api/projects/:id/rooms", (req, res) => {
  res.send();
});

router.patch("/api/projects/:id/rooms/:id", (req, res) => {
  res.send();
});

router.delete("/api/projects/:id/rooms/:id", (req, res) => {
  res.send();
});

export default router;
