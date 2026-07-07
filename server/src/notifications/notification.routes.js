const express = require("express");

const router = express.Router();

const validateMiddleware = require(
    "../shared/middleware/validate.middleware"
);

const {
    codesSchema,
    idSchema
} = require("./notification.schemas");

const {
    getActive,
    resolveNotif
} = require("./notification.controller");

// get active notifications
router.get(
    "/",
    validateMiddleware({
        query: codesSchema
    }),
    getActive
);

router.patch(
    "/:id",
    validateMiddleware({
        params: idSchema
    }),
    resolveNotif
);

module.exports = router;