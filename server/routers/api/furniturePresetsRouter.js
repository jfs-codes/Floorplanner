import { Router } from "express";
import db from "../../database/connection.js";
import { isLoggedIn } from "../../middleware/authMiddleware.js";

const router = Router();

router.use("/api/furniture-presets", isLoggedIn);

router.get("/api/furniture-presets", (req, res) => {
  const furniturePresets = db
    .prepare("SELECT * FROM furniture_presets WHERE owner_id IS NULL OR owner_id = ?;")
    .all(req.session.userId);

  res.send({ data: furniturePresets });
});

router.post("/api/furniture-presets", (req, res) => {
  res.send();
});

router.delete("/api/furniture-presets/:furniturePresetId", (req, res) => {
  res.send();
});

export default router;
