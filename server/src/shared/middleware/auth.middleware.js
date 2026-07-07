const jwt = require("jsonwebtoken");

const { verifyToken } = require("../../auth/auth.services");
const { AuthenticationError } = require("../errors");

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            throw new AuthenticationError();
        }

        const result = verifyToken(
            authHeader.split(" ")[1]
        );

        req.userId = result.data.id;

        next();
    } catch (err) {
        next(err);
    }
};

module.exports = authMiddleware;