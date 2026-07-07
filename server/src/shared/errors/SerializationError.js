const AppError = require("./AppError");

class SerializationError extends AppError {
    constructor(
        message = "Serialization failed",
        details = null
    ) {
        super(message, 500, "SERIALIZATION_ERROR");
        this.details = details;
    }
}

module.exports = SerializationError;