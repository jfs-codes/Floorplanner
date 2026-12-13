import db from "../database/connection.js";

export function isLoggedIn(req, res, next) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).send({ errorMessage: "You need to be logged in" });
  }
}

export function isProjectOwner(req, res, next) {
  const foundProject = db
    .prepare("SELECT * FROM projects WHERE id = ? AND owner_id = ?;")
    .get(req.params.projectId, req.session.userId);

  if (!foundProject) {
    return res.status(404).send({ errorMessage: "Project not found" });
  }

  req.project = foundProject;
  next();
}

export function isProjectMember(req, res, next) {
  const foundProject = db.prepare("SELECT * FROM projects WHERE id = ?;").get(req.params.projectId);

  if (!foundProject) {
    return res.status(404).send({ errorMessage: "Project not found" });
  }

  if (foundProject.owner_id === req.session.userId) {
    req.project = foundProject;
    return next();
  }

  const sharedProjectFound = db
    .prepare("SELECT * FROM projects_shared WHERE project_id = ? AND user_id = ?;")
    .get(req.params.projectId, req.session.userId);

  if (!sharedProjectFound) {
    return res.status(404).send({ errorMessage: "Project not found" });
  }

  req.project = foundProject;
  next();
}

export function isRoomInProject(req, res, next) {
  const foundRoom = db
    .prepare("SELECT * FROM rooms WHERE id = ? AND project_id = ?;")
    .get(req.params.roomId, req.params.projectId);

  if (!foundRoom) {
    return res.status(404).send({ errorMessage: "Room not found" });
  }

  req.room = foundRoom;
  next();
}

export function isFurnitureInProject(req, res, next) {
  const foundFurniture = db
    .prepare("SELECT * FROM furniture WHERE id = ? AND project_id = ?;")
    .get(req.params.furnitureId, req.params.projectId);

  if (!foundFurniture) {
    return res.status(404).send({ errorMessage: "Furniture not found" });
  }

  req.furniture = foundFurniture;
  next();
}
