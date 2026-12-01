export function isLoggedIn (req, res, next) {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).send({ errorMessage: "You need to be logged in" });
    }
}