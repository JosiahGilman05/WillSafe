const Notification = require("./notification.model");

const findActive = async (
    targetId,
    codes
) => {
    const query = {
        target: targetId,
        status: "active"
    };

    if (codes) {
        query.code = {
            $in: codes
        };
    }

    const notifs = await Notification.find(
        query    
    ).populate({
        path: "resource",
        select: "_id"
    });

    return notifs;
};

const findExpired = async () => {
    const notifs = await Notification.find({
        status: "active",
        epxiresAt: {
            $lt: new Date()
        }
    });

    return notifs;
};

const createFromProps = async (
    targetId,
    props
) => {
    const notif = await Notification.create({
        target: targetId,
        status: "active",
        ...props
    });

    return notif;
};

const resolveById = async (
    notifId,
    targetId
) => {
    const notif = await Notification.findOneAndUpdate(
        {
            _id: notifId,
            target: targetId
        }, {
            $set: {
                status: "resolved"
            }
        }, { returnDocument: "after" }
    );

    return notif;
};

const resolveByResource = async (
    targetId,
    resourceId,
    code
) => {
    const notif = await Notification.findOneAndUpdate(
        {
            target: targetId,
            resource: resourceId,
            code: code,
            status: "active"
        }, {
            $set: {
                status: "resolved"
            }
        }, { returnDocument: "after" }
    );

    return notif;
};

const updateExpired = async (
    notifId
) => {
    const notif = await Notification.findByIdAndUpdate(
        notifId,
        {
            $set: {
                status: "expired"
            }
        },
        { returnDocument: "after" }
    );

    return notif;
};

const deleteById = async (
    notifId,
    targetId
) => {
    const notif = await Notification.findOneAndDelete({
        _id: notifId,
        target: targetId
    });

    return notif;
};

const deleteByResource = async (
    targetId,
    resourceId,
    code
) => {
    const notif = await Notification.findOneAndDelete({
        target: targetId,
        resource: resourceId,
        code: code,
        status: "active"
    });

    return notif;
};

module.exports = {
    findActive,
    findExpired,
    createFromProps,
    resolveById,
    resolveByResource,
    updateExpired,
    deleteById,
    deleteByResource,
};