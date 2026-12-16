export function isValidItemChange(req, res, next) {
  const { length, width, x_position, y_position, rotation } = req.body || {};

  if (length !== undefined && (typeof length !== "number" || length <= 0)) {
    return res.status(400).send({ errorMessage: "Length must be a positive number" });
  }

  if (width !== undefined && (typeof width !== "number" || width <= 0)) {
    return res.status(400).send({ errorMessage: "Width must be a positive number" });
  }

  if (x_position !== undefined && typeof x_position !== "number") {
    return res.status(400).send({ errorMessage: "X position must be a number" });
  }

  if (y_position !== undefined && typeof y_position !== "number") {
    return res.status(400).send({ errorMessage: "Y position must be a number" });
  }

  if (rotation !== undefined && ![0, 90, 180, 270].includes(rotation)) {
    return res.status(400).send({ errorMessage: "Rotation must be 0, 90, 180 or 270" });
  }

  next();
}
