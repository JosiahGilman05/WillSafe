const userRepo = require(
    "../../users/user.repository"
);

const {
    AuthenticationError,
    AuthorizationError,
} = require("../errors");

const roleMiddleware = (allowedRoles = []) => {
    return async (req, res, next) => {
        try {
            const user = await userRepo.findById(
                req.userId
            );

            if (!user) {
                throw new AuthenticationError();
            }

            if (!allowedRoles.includes(user.type)) {
                throw new AuthorizationError();
            }

            req.user = user;

            next();
        } catch (err) {
            next(err);
        }
    };
};

module.exports = roleMiddleware;