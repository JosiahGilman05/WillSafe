const attyServices = require("./atty.services");

const {
    presentActive,
    presentPending,
    presentDeactivated,
} = require("../membership.presenter");

const sendSuccess = require(
    "../../shared/utils/sendSuccess"
);

// FIND REQUESTS OR INVITATIONS TO JOIN FIRMS
const getPending = async (req, res) => {
    const result = await attyServices.findPending(
        req.user._id
    );

    return sendSuccess(res, {
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// CREATE MEMBERSHIP WHEN USER REQUESTS TO JOIN FIRM
const createPending = async (req, res) => {
    const result = await attyServices.requestFirm(
        req.validated.body.email,
        req.user._id,
        req.user.firm
    );

    return sendSuccess(res, {
        status: 201,
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// DELETE REQUEST WHEN ATTORNEY CANCELS
const deletePending = async (req, res) => {
    const result = await attyServices.cancelPending(
        req.validated.params.id,
        req.user._id
    );
    
    return sendSuccess(res, {
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// DELETE INVITATION WHEN ATTORNEY DECLINES FIRM
const rejectPending = async (req, res) => {
    const result = await attyServices.rejectPending(
        req.validated.params.id,
        req.user._id
    );

    return sendSuccess(res, {
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// ACTIVATE MEMBERSHIP WHEN ATTORNEY ACCEPTS INVITE
const updatePending = async (req, res) => {
    const result = await attyServices.acceptFirm(
        req.validated.params.id,
        req.user._id,
        req.user.firm
    );

    return sendSuccess(res, {
        data: presentActive(
            result.data
        ),
        meta: result.meta,
    });
};

// GET OTHER ATTORNEY MEMBERSHIPS IN THE FIRM
const getActive = async (req, res) => {
    const result = await attyServices.findAttys(
        req.user.firm
    );

    return sendSuccess(res, {
        data: presentActive(
            result.data
        ),
        meta: result.meta,
    });
};

// DEACTIVATE MEMBERSHIP WHEN ATTORNEY LEAVES FIRM
const updateActive = async (req,res) => {
    const result = await attyServices.leaveFirm(
        req.user._id,
        req.user.firm
    );

    return sendSuccess(res, {
        data: presentDeactivated(
            result.data
        ),
        meta: result.meta,
    });
};

module.exports = {
    getPending,
    createPending,
    deletePending,
    rejectPending,
    updatePending,
    getActive,
    updateActive,
};