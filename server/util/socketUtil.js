import db from "../database/connection.js";

function isInProject(socket, projectId) {
  return socket.rooms.has("project-" + projectId);
}

export function setUpSockets(io) {
  io.on("connection", (socket) => {
    let userEmail;
    let currentProjectId;

    socket.on("disconnect", () => {
      if (!currentProjectId) return;
      socket.to("project-" + currentProjectId).emit("server-sends-removed-cursor", socket.id);
    });

    socket.on("client-joins-project", (data) => {
      const session = socket.request.session;

      if (!session.userId) return;

      const foundProject = db.prepare("SELECT * FROM projects WHERE id = ?;").get(data.projectId);

      if (!foundProject) return;

      const isOwner = foundProject.owner_id === session.userId;

      const sharedProjectFound = db
        .prepare("SELECT * FROM projects_shared WHERE project_id = ? AND user_id = ?;")
        .get(data.projectId, session.userId);

      if (!isOwner && !sharedProjectFound) return;

      const user = db.prepare("SELECT email FROM users WHERE id = ?;").get(session.userId);

      userEmail = user.email;
      currentProjectId = data.projectId;

      socket.join("project-" + data.projectId);
    });

    socket.on("client-adds-room", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-room", data.room);
    });

    socket.on("client-adds-furniture", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-furniture", data.furniture);
    });

    socket.on("client-updates-room", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-updated-room", data.room);
    });

    socket.on("client-updates-furniture", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-updated-furniture", data.furniture);
    });

    socket.on("client-updates-project", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-updated-project", data.project);
    });

    socket.on("client-deletes-room", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-deleted-room", data.id);
    });

    socket.on("client-deletes-furniture", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-deleted-furniture", data.id);
    });

    socket.on("client-moves-cursor", (data) => {
      if (!isInProject(socket, data.projectId)) return;
      socket.to("project-" + data.projectId).emit("server-sends-cursor", {
        socketId: socket.id,
        userId: socket.request.session.userId,
        email: userEmail,
        x: data.x,
        y: data.y,
      });
    });
  });
}
