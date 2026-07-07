const authMiddleware = (err, req, res, next) => {
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            code: err.code,
            message: err.message,
            details: err.details,
        });
    }

    console.error(err);

    res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred",
    });
};

module.exports = authMiddleware;