const Membership = require("../membership.model");

const findActive = async (firmId) => {
    const memberships = await Membership.find({
        firm: firmId,
        status: "active",
    }).populate({
        path: "firm atty",
        select: "displayName structuredName email phNo",
    });

    return memberships;
};

const findPending = async (firmId) => {
    const pending = await Membership.find({
        firm: firmId,
        status: "invited"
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
        status: "invited",
    });

    const populated = await pending.populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return populated;
};

const deletePending = async (requestId, firmId) => {
    const pending = await Membership.findOneAndDelete({
        _id: requestId,
        firm: firmId,
        status: {$in: 
            ["requested", "invited"]
        },
    }).populate({
        path: "firm atty",
        select: "displayName email phNo",
    });

    return pending;
};

const activate = async (requestId, firmId) => {
    const membership = await Membership.findOneAndUpdate(
        {
            _id: requestId,
            firm: firmId,
            status: "requested",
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

const deactivate = async (id, firmId) => {
    const membership = await Membership.findOneAndUpdate(
        {
            _id: id,
            firm: firmId,
            status: "active"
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
    findActive,
    findPending,
    findOnePending,
    createPending,
    deletePending,
    activate,
    deactivate,
};