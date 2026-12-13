import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import session from "express-session";
import { Server } from "socket.io";
import { setUpSockets } from "./util/socketUtil.js";
import authRouter from "./routers/authRouter.js";
import projectsRouter from "./routers/api/projectsRouter.js";
import roomsRouter from "./routers/api/roomsRouter.js";
import furnitureRouter from "./routers/api/furnitureRouter.js";
import furniturePresetsRouter from "./routers/api/furniturePresetsRouter.js";
import collaboratorsRouter from "./routers/api/collaboratorsRouter.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false },
});

app.use(sessionMiddleware);

app.use(authRouter);
app.use(projectsRouter);
app.use(roomsRouter);
app.use(furnitureRouter);
app.use(furniturePresetsRouter);
app.use(collaboratorsRouter);

const server = http.createServer(app);

const io = new Server(server, { cors: { origin: "http://localhost:5173", credentials: true } });

io.engine.use(sessionMiddleware);

setUpSockets(io);

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
