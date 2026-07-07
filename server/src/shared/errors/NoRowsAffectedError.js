const AppError = require("./AppError");

class NoRowsAffectedError extends AppError {
    constructor(
        message = "Expected database operation to affect at least one record"
    ) {
        super(message, 500, "NO_ROWS_AFFECTED",);
    }
}

module.exports = NoRowsAffectedError;