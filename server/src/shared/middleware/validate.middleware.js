const { ValidationError } = require("../errors");

const parseData = require("../utils/parseData");

const validateMiddleware = (schemas) => {
    return (req, res, next) => {
        try {
            req.validated = {};

            if (schemas.body) {
                req.validated.body = parseData(
                    req.body,
                    schemas.body,
                );
            }

            if (schemas.params) {
                req.validated.params = parseData(
                    req.params,
                    schemas.params
                );
            }

            if (schemas.query) {
                req.validated.query = parseData(
                    req.query,
                    schemas.query
                );
            }
            
            next();
        } catch (err) {
            throw new ValidationError(
                "Data could not be parsed to schema",
            );
        }
    };
};

module.exports = validateMiddleware;