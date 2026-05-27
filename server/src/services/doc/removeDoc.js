const Doc = require("../../models/Doc");

const resolveHolderIds = require("../../services/auth/resolveHolderIds");

const removeDoc = async (docId, user) => {
    try {
        const holderIds = await resolveHolderIds(user);

        const doc = await Doc.findOneAndDelete({
            _id: docId,
            holderId: { $in: holderIds },
        });

        return doc;
    } catch (error) {
        console.log(error);
    }
}

module.exports = removeDoc;