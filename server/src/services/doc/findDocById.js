const Doc = require("../../models/Doc");

const resolveHolderIds = require("../../services/auth/resolveHolderIds");

const findDocById = async (docId, user) => {
    try {
        const holderIds = await resolveHolderIds(user);

        const doc = await Doc.findOne({
            _id: docId,
            holderId: { $in: holderIds },
        });

        return doc;
    } catch (error) {
        console.log(error);
    }
}

module.exports = findDocById;