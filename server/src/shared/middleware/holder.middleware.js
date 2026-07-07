const userRepo = require(
    "../../users/user.repository"
);

const {
    AuthenticationError,
    AuthorizationError,
} = require("../errors");

const docMiddleware = async (req, res, next) => {
    try{
        const user = await userRepo.findById(
            req.userId
        );

        if (!user) {
            throw new AuthenticationError();
        }

        req.user = user;
        
        if (user.type === "attorney") {
            if (!user.firm) {
                throw new AuthorizationError(
                    "User is not associated with a firm"
                );
            }

            req.user.holderId = user.firm;
        } else {
            req.user.holderId = user._id;
        }
        
        next();
    } catch (error) {
        console.log(error);
    }
};

module.exports = docMiddleware;