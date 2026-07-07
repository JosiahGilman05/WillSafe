const AppError = require("./AppError");

class AuthenticationError extends AppError {
    constructor(
        message = "Authentication required",
        code = "AUTH_REQUIRED"
    ) {
        super(message, 401, code);
    }
}

module.exports = AuthenticationError;