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
    .get(req.params.id, req.session.userId);

    if (!foundProject) {
      return res.status(404).send({ errorMessage: "Project not found" });
    }

    req.project = foundProject;
    next();
}
