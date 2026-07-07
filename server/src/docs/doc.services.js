const docRepo = require("./doc.repository");

const {
    NotFoundError,
    NoRowsAffectedError,
} = require("../shared/errors");

const docById = async (docId, holderId) => {
    const doc = await docRepo.findById(
        docId,
        holderId
    );

    if (!doc) {
        throw new NotFoundError("Document");
    }
    
    return {
        data: doc,
        meta: {
            message: "Found document",
        },
    };
};

const docsByHolder = async (holderId, query) => {
    const total = await docRepo.totalByHolder(
        holderId,
        query.search
    );

    if (!total || total === 0) {
        return {
            data: [],
            meta: {
                message: "No documents match search",
                page: query.page,
                limit: query.limit,
                totalItems: 0,
                totalPages: 0,
            },
        };
    }

    const docs = await docRepo.findByHolder(
        holderId,
        query.page,
        query.limit,
        query.search
    );

    return {
        data: docs,
        meta: {
            message: "Found documents",
            page: query.page,
            limit: query.limit,
            totalDocs: total,
            totalPages: Math.ceil(total / query.limit),
        },
    };
};

const createDoc = async (holderId, properties) => {
    const name = properties.testator?.structuredName
    if (name) {
        properties.testator.displayName = 
            Object.values(name).join(" ");
    }

    const doc = await docRepo.createDoc(
        holderId, 
        properties
    );

    if (!doc) {
        throw new NoRowsAffectedError(
            "Failed to create document"
        );
    }

    return {
        data: doc,
        meta: {
            message: "Created document",
        },
    };
};

const removeDoc = async (docId, holderId) => {
    const doc = await docRepo.removeDoc(
        docId,
        holderId,
    );

    if (!doc) {
        throw new NoRowsAffectedError(
            "Failed to remove document"
        );
    }

    return {
        data: doc,
        meta: {
            message: "Removed document",
        },
    };
};

const updateDoc = async (
    docId,
    holderId,
    properties
) => {
    const name = properties.testator?.structuredName;
    
    if (name) {
        properties.testator.displayName = 
            Object.values(name).join(" ");
    }

    const doc = await docRepo.updateDoc(
        docId,
        holderId,
        properties,
    );

    if (!doc) {
        throw new NoRowsAffectedError(
            "Failed to update document"
        );
    }

    return {
        data: doc,
        meta: {
            message: "Updated document",
        },
    };
};

module.exports = {
    docById,
    docsByHolder,
    createDoc,
    removeDoc,
    updateDoc,
};