import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import session from "express-session";
import { Server } from "socket.io";
import helmet from "helmet";
import { setUpSockets } from "./util/socketUtil.js";
import { generalLimiter, authLimiter } from "./middleware/rateLimitMiddleware.js";
import authRouter from "./routers/authRouter.js";
import projectsRouter from "./routers/api/projectsRouter.js";
import roomsRouter from "./routers/api/roomsRouter.js";
import furnitureRouter from "./routers/api/furnitureRouter.js";
import furniturePresetsRouter from "./routers/api/furniturePresetsRouter.js";
import collaboratorsRouter from "./routers/api/collaboratorsRouter.js";

const app = express();

app.use(helmet());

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

app.use(generalLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/signup", authLimiter);

app.use(authRouter);
app.use(projectsRouter);
app.use(roomsRouter);
app.use(furnitureRouter);
app.use(furniturePresetsRouter);
app.use(collaboratorsRouter);

app.all("/{*splat}", (req, res) => {
  res.status(404).send({ errorMessage: "The route doesn't exist" });
});

const server = http.createServer(app);

const io = new Server(server, { cors: { origin: "http://localhost:5173", credentials: true } });

io.engine.use(sessionMiddleware);

setUpSockets(io);

const PORT = process.env.PORT || 8080;

server.listen(PORT);
