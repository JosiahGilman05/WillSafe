const Doc = require("../../models/Doc");

const resolveHolderIds = require("../../services/auth/resolveHolderIds");

const flattenValues = require("../../utils/flattenValues");

const updateDoc = async (docId, user, properties) => {
    try {
        const holderIds = await resolveHolderIds(user);

        const doc = await Doc.findOneAndUpdate(
            {
                _id: docId,
                holderId: { $in: holderIds },
            },
            {
                $set: properties,
                searchText: flattenValues(properties),
            },
            { returnDocument: "after"}
        );

        return doc;
    } catch (error) {
        console.log(error);
    }
}

module.exports = updateDoc;