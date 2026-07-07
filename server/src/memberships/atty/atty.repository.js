const Membership = require("../membership.model");

const findPending = async (attyId) => {
    const pending = await Membership.find({
        atty: attyId,
        status: "requested"
    }).populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return pending;
};

const findOnePending = async (attyId, firmId) => {
    const pending = await Membership.findOne({
        atty: attyId,
        firm: firmId,
        status: {
            $in: ["requested", "invited"]
        },
    });

    return pending;
};

const createPending = async (attyId, firmId) => {
    const pending = await Membership.create({
        firm: firmId,
        atty: attyId,
        status: "requested",
    });

    const populated = await pending.populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return populated;
};

const deletePending = async (inviteId, attyId) => {
    const pending = await Membership.findOneAndDelete({
        _id: inviteId,
        atty: attyId,
        status: {
            $in: ["invited", "requested"]
        },
    }).populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return pending;
};

const activate = async (inviteId, attyId) => {
    const membership = await Membership
    .findOneAndUpdate(
        {
            _id: inviteId,
            atty: attyId,
            status: "invited",
        },
        {
            $set: {
                status: "active"
            }
        },
        { returnDocument: "after" },
    ).populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return membership;
};

const deactivate = async (attyId, firmId) => {
    const membership = await Membership.findOneAndUpdate(
        {
            firm: firmId,
            atty: attyId,
            status: "active",
        },
        {
            $set: {
                status: "deactivated"
            }
        },
        { returnDocument: "after" }
    ).populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return membership;
};

module.exports = {
    findPending,
    findOnePending,
    deletePending,
    createPending,
    activate,
    deactivate,
};