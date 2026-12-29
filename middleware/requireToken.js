import { UnauthorizedError } from "../errors.js";

function requireToken(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        throw new UnauthorizedError("401: No token provided");
    }
    next();
}

export default requireToken;