import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import authRouter from "./routers/authRouter.js";
import projectsRouter from "./routers/api/projectsRouter.js";
import roomsRouter from "./routers/api/roomsRouter.js";
import furnitureRouter from "./routers/api/furnitureRouter.js";
import furniturePresetsRouter from "./routers/api/furniturePresetsRouter.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  }),
);

app.use(authRouter);
app.use(projectsRouter);
app.use(roomsRouter);
app.use(furnitureRouter);
app.use(furniturePresetsRouter);

const PORT = process.env.PORT || 8080;

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error starting the server", error);
    return;
  }
  console.log("Server is running on port", PORT);
});
