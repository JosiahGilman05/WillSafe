const resolveHolderIds = require("../services/auth/resolveHolderIds");

const findDocById = require("../services/doc/findDocById");
const findDocsByUser = require("../services/doc/findDocsByUser");
const createDoc = require("../services/doc/createDoc");
const removeDoc = require("../services/doc/removeDoc");
const updateDoc = require("../services/doc/updateDoc");

// GET DOCUMENT BY ID
const getDoc = async(req,res) => {
    const doc = await findDocById(req.params.id, req.user);
    
    if (!doc) {
        return res.status(404).json({
            "message": "Failed to find document",
        });
    }

    return res.json({
        "message": "Document found",
        "document": doc,
    });
};

// GET ARRAY OF USER'S DOCUMENTS ON CURRENT PAGE
const getDocs = async (req, res) => {
    const page =
        Math.max(
        1,
        Number(req.query.page) || 1
    );

    const limit =
        Math.min(
        100,
        Number(req.query.limit) || 10
    );

    const search =
        req.query.search?.trim();

    const { total, docs } = await findDocsByUser(
        req.user,
        page,
        limit,
        search
    );

    if (!docs) {
        return res.status(404).json({
            "message": "Failed to find documents",
        });
    }

    return res.json({
        message: "Documents found",

        documents: docs,

        meta: {
            page,
            limit,
            totalDocs: total,
            totalPages: Math.ceil(total / limit),
        },
    });
};

// NEW DOCUMENT
const newDoc = async (req, res) => {
    // change to use ID passed in req
    const holderIds = await resolveHolderIds(req.user);
    const doc = await createDoc(holderIds[0], ...req.body);
    
    if (!doc) {
        return res.status(500).json({
            "message": "Server error creating new document",
        });
    }

    return res.status(201).json({
        "message": "Document created",
        "document": doc,
    }); 
};

// DELETE USER'S DOCUMENT BY ID
const deleteDoc = async (req,res) => {
    const doc = await removeDoc(req.params.id, req.user);

    if (!doc) {
        return res.status(404).json({
            "message": "Failed to find document",
        });
    }

    return res.json({
        "message": "Document removed",
        "document": doc,
    });
};

// UPDATE USER'S DOCUMENT BY ID
const patchDoc = async (req, res) => {
    const doc = await updateDoc(
        req.params.id,
        req.user, 
        req.body
    );

    if (!doc) {
        return res.status(500).json({
            "message": "Server error updating document",
        });
    }

    return res.json({
        "message": "Document updated",
        "document": doc,
    });
};

// TRANSFER DOCUMENTS BETWEEN USERS/FIRMS
/*const transfer = async (req, res) => {
    const holderIds = await resolveHolderIds(req.user);

    try {
        const doc = Doc.findOneAndUpdate(
            {
                _id: req.params.id,
                holderId: { $in: holderIds },
            },
            {
                holderId: req.body._id,
            },
            { returnDocument: "after"}
        );
    } catch (error) {
        console.error(error);

        res.status(500).json({
            "message": "Server error transferring document",
        });
    }
}*/

module.exports = {
    getDoc,
    getDocs,
    newDoc,
    deleteDoc,
    patchDoc,
};