import db from "../database/connection.js";

export function setUpSockets(io) {
  io.on("connection", (socket) => {
    console.log("Connected to socket " + socket.id);
    socket.on("disconnect", () => {
      console.log("Socket disconnected", socket.id);
    });
    socket.on("client-joins-project", (data) => {
      const session = socket.request.session;

      if (!session.userId) return;

      const foundProject = db
        .prepare("SELECT * FROM projects WHERE id = ? AND owner_id = ?;")
        .get(data.projectId, session.userId);

      if (!foundProject) return;

      socket.join("project-" + data.projectId);
      console.log(socket.id, "joined project", data.projectId);
    });

    socket.on("client-adds-room", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-room", data.room);
    });

    socket.on("client-adds-furniture", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-furniture", data.furniture);
    });

    socket.on("client-updates-room", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-updated-room", data.room);
    });

    socket.on("client-updates-furniture", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-updated-furniture", data.furniture);
    });

    socket.on("client-updates-project", (data) => {
        socket.to("project-" + data.projectId).emit("server-sends-updated-project", data.project);
    })

    socket.on("client-deletes-room", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-deleted-room", data.id);
    });

    socket.on("client-deletes-furniture", (data) => {
      socket.to("project-" + data.projectId).emit("server-sends-deleted-furniture", data.id);
    });
  });
}
