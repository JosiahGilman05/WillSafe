const docServices = require("./doc.services");

const {
    presentDoc,
    presentDocs,
} = require("./doc.presenter");

const sendSuccess = require(
    "../shared/utils/sendSuccess"
);

// GET DOCUMENT BY ID
const getDoc = async(req,res) => {
    const result = await docServices.docById(
        req.validated.params.id,
        req.user.holderId,
    );

    return sendSuccess(res, {
        data: presentDoc(result.data),
        meta: result.meta,
    });
};

// GET ARRAY OF USER'S DOCUMENTS ON CURRENT PAGE
const getDocs = async (req, res) => {
    const result = await docServices.docsByHolder(
        req.user.holderId,
        req.validated.query,
    );

    return sendSuccess(res, {
        data: presentDocs(result.data),
        meta: result.meta,
    });
};

// NEW DOCUMENT
const newDoc = async (req, res) => {
    const result = await docServices.createDoc(
        req.user.holderId,
        req.validated.body
    );

    return sendSuccess(res, {
        status: 201,
        data: presentDoc(result.data),
        meta: result.meta,
    });
};

// DELETE USER'S DOCUMENT BY ID
const deleteDoc = async (req,res) => {
    const result = await docServices.removeDoc(
        req.validated.params.id,
        req.user.holderId
    );

    return sendSuccess(res, {
        data: presentDoc(result.data),
        meta: result.meta,
    });
};

// UPDATE USER'S DOCUMENT BY ID
const patchDoc = async (req, res) => {
    const result = await docServices.updateDoc(
        req.validated.params.id,
        req.user.holderId, 
        req.validated.body
    );

    return sendSuccess(res, {
        data: presentDoc(result.data),
        meta: result.meta,
    });
};

module.exports = {
    getDoc,
    getDocs,
    newDoc,
    deleteDoc,
    patchDoc,
};