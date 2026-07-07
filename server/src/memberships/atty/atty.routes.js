const express = require("express");

const router = express.Router();

const validateMiddleware = require(
    "../../shared/middleware/validate.middleware"
);

const {
    paramsIdSchema,
    bodyEmailSchema,
} = require("../membership.schemas");

const {
    getPending,
    createPending,
    deletePending,
    rejectPending,
    updatePending,
    getActive,
    updateActive
} = require("./atty.controller");

// get attorney's pending requests/invites
router.get(
    "/pending",
    getPending
);

// request join firm and create membership
router.post(
    "/",
    validateMiddleware({
        body: bodyEmailSchema,
    }),
    createPending
);

// cancel request and delete membership
router.delete(
    "/:id/cancel", 
    validateMiddleware({
        params: paramsIdSchema,
    }),
    deletePending
);

// reject invite and delete membership
router.delete(
    "/:id", 
    validateMiddleware({
        params: paramsIdSchema,
    }),
    rejectPending
);

// accept invite and activate membership
router.patch(
    "/:id",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    updatePending
);

// get other attorneys in user's firm
router.get("/active", getActive);

// leave firm and deactivate membership
router.patch("/", updateActive);

module.exports = router;