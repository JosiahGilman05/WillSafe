const Doc = require("./doc.model");
const flattenValues = require(
    "../shared/utils/flattenValues"
);

const findById = async (docId, holderId) => {
    const doc = await Doc.findOne({
        _id: docId,
        holder: holderId,
    });

    return doc;
};

const totalByHolder = async (holderId, search) => {
    const query = {
        holder: holderId,
    };

    if (search) {
        query.searchText = {
            $regex: search,
            $options: "i",
        };
    }

    const total = await Doc.countDocuments(query);

    return total;
};

const findByHolder = async (
    holderId,
    page,
    limit,
    search
) => {
    const query = {
        holder: holderId,
    };

    if (search) {
        query.searchText = {
            $regex: search,
            $options: "i",
        };
    }

    const docs = await Doc.find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean();

    return docs;
};

const createDoc = async (holderId, properties) => {
    const doc = await Doc.create({
        ...properties,
        holder: holderId,
        searchText: flattenValues(properties),
    });

    return doc;
};

const removeDoc = async (docId, holderId) => {
    const doc = await Doc.findOneAndDelete({
        _id: docId,
        holder: holderId,
    });

    return doc;
};

const updateDoc = async (docId, holderId, properties) => {
    const doc = await Doc.findOneAndUpdate(
        {
            _id: docId,
            holder: holderId,
        },
        {
            $set: {
                ...properties, 
                searchText: flattenValues(properties)
            },
        },
        { returnDocument: "after"}
    );

    return doc;
};

module.exports = {
    findById,
    totalByHolder,
    findByHolder,
    createDoc,
    removeDoc,
    updateDoc,
};