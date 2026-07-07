const firmServices = require("./firm.services");

const {
    presentActive,
    presentPending,
    presentDeactivated,
} = require("../membership.presenter");

const sendSuccess = require(
    "../../shared/utils/sendSuccess"
);

// FIND REQUESTS FROM OR INVITES TO ATTORNEYS
const getPending = async (req, res) => {
    const result = await firmServices.findPending(
        req.user._id
    );

    return sendSuccess(res, {
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// CREATE MEMBERSHIP WHEN FIRM INVITES ATTORNEY TO JOIN
const createPending = async (req, res) => {
    const result = await firmServices.inviteAtty(
        req.validated.body.email,
        req.user._id
    );
        
    return sendSuccess(res, {
        status: 201,
        data: presentPending(
            result.data
        ),
        meta: result.meta,
    });
};

// DELETE INVITATION WHEN FIRM CANCELS
const deletePending = async (req, res) => {
    const result = await firmServices.cancelPending(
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

// DELETE REQUEST WHEN FIRM REJECTS ATTORNEY
const rejectPending = async (req, res) => {
    const result = await firmServices.rejectPending(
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

// ACTIVATE MEMBERSHIP WHEN FIRM APPROVES REQUEST
const updatePending = async (req, res) => {
    const result = await firmServices.approveAtty(
        req.validated.params.id,
        req.user._id
    );
    
    return sendSuccess(res, {
        data: presentActive(
            result.data
        ),
        meta: result.meta,
    });
};

// FIND ATTORNEYS THAT CURRENTLY BELONG TO FIRM
const getActive = async (req, res) => {
    const result = await firmServices.findActive(
        req.user._id
    );

    return sendSuccess(res, {
        data: presentActive(
            result.data
        ),
        meta: result.meta,
    });
};

// DEACTIVATE MEMBERSHIP WHEN FIRM REMOVES ATTORNEY
const updateActive = async (req,res) => {
    const result = await firmServices.removeAtty(
        req.validated.params.id,
        req.user._id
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