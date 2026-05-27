const Membership = require("../../models/Membership");

const resolveHolderIds = async (user) => {
    const memberships = await Membership.find({
        memberId: user._id,
        status: "active",
    });

    const groupIds = memberships.map(
        membership => membership.groupId
    );

    return [...groupIds, user._id];
};

module.exports = resolveHolderIds;