const express = require("express");

const router = express.Router();

const validateMiddleware = require(
    "../../shared/middleware/validate.middleware"
);

const {
    paramsIdSchema,
    bodyEmailSchema
} = require("../membership.schemas");

const {
    getPending,
    createPending,
    deletePending,
    rejectPending,
    updatePending,
    getActive,
    updateActive,
} = require("./firm.controller");

// get firm's pending invites/requests
router.get(
    "/pending",
    getPending
);

// invite attorney and create membership
router.post(
    "/", 
    validateMiddleware({
        body: bodyEmailSchema,
    }),
    createPending
);

// cancel invite and delete membership
router.delete(
    "/:id/cancel",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    deletePending
);

// reject request and delete membership
router.delete(
    "/:id",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    rejectPending
);

// accept invite and activate membership
router.patch(
    "/:id/activate",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    updatePending
);

// get attorneys currently belonging to firm
router.get(
    "/active",
    getActive
);

// remove attorney and deactivate membership
router.patch(
    "/:id/deactivate",
    validateMiddleware({
        params: paramsIdSchema,
    }),
    updateActive
);

module.exports = router;