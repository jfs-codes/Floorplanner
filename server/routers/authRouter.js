import { Router } from "express";
import bcrypt from "bcrypt";
import db from "../database/connection.js";
import { isLoggedIn } from "../middleware/authMiddleware.js";
import { sendWelcomeEmail } from "../util/emailUtil.js";

const router = Router();

const saltRounds = 10;

router.get("/api/auth/session", isLoggedIn, (req, res) => {
  const user = db.prepare("SELECT id, email FROM users WHERE id = ?;").get(req.session.userId);

  res.send({ data: user });
});

router.post("/api/auth/signup", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).send({ errorMessage: "You must enter both e-mail and password" });
  }

  if (password.length < 8) {
    return res.status(400).send({ errorMessage: "Password must be at least 8 characters" });
  }

  const existingUser = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);

  if (existingUser) {
    return res.status(400).send({ errorMessage: "Email is already registered" });
  }

  const passwordHash = await bcrypt.hash(password, saltRounds);

  db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?);").run(email, passwordHash);

  try {
    await sendWelcomeEmail(email);
  } catch {
    return res.send({ data: { email }, errorMessage: "Welcome email couldn't be sent" });
  }

  res.send({ data: { email } });
});

router.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).send({ errorMessage: "You must enter both e-mail and password" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?;").get(email);

  if (!user) {
    return res.status(401).send({ errorMessage: "No account found with that email" });
  }

  const isSamePassword = await bcrypt.compare(password, user.password_hash);

  if (!isSamePassword) {
    return res.status(401).send({ errorMessage: "Wrong password" });
  }

  req.session.userId = user.id;

  delete user.password_hash;

  res.send({ data: user });
});

router.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.send({ data: "Logged out" });
  });
});

router.delete("/api/auth/account", isLoggedIn, (req, res) => {
  db.prepare("DELETE FROM users WHERE id = ?;").run(req.session.userId);

  req.session.destroy(() => {
    res.send({ data: "Account deleted" });
  });
});

export default router;
