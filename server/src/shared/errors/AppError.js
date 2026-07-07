class AppError extends Error {
    constructor(
        message,
        statusCode = 500,
        code = "Internal_error"
    ) {
        super(message);

        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.code = code;

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;