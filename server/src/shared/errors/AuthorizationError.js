const AppError = require("./AppError");

class AuthorizationError extends AppError {
    constructor(message = "Forbidden") {
        super(message, 403, "FORBIDDEN");
    }
}

module.exports = AuthorizationError;