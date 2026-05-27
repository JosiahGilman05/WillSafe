const Doc = require("../../models/Doc");

const resolveHolderIds = require("../../services/auth/resolveHolderIds");

const findDocsByUser = async (
    user,
    page,
    limit,
    search
) => {
    try {
        const holderIds = await resolveHolderIds(user);

        const query = {
            holderId: { $in: holderIds },
        };

        if (search) {
            query.searchText = {
                $regex: search,
                $options: "i",
            };
        }

        const total = await Doc.countDocuments(query);

        const docs = await Doc.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 })
            .lean();

        return { total, docs };
    } catch (error) {
        console.log(error);
    }
}

module.exports = findDocsByUser;