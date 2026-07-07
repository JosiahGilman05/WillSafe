const AppError = require("./AppError");

class ValidationError extends AppError {
    constructor(
        message = "Validation failed",
        code = "VALIDATION_ERROR",
        details = null
    ) {
        super(message, 500, code);
        this.details = details;
    }
}

module.exports = ValidationError;