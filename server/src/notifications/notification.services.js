const notifRepo = require("./notification.repository");

const {
    NotFoundError,
    NoRowsAffectedError,
    ValidationError,
} = require("../shared/errors");

const getActive = async (targetId, codes) => {
    const notifs = await notifRepo.findActive(
        targetId,
        codes
    );

    return {
        data: notifs,
        meta: {
            message: notifs.length === 0
                ? "No notifications match criteria"
                : "Found notifications",
            total: notifs.length
        }
    };
};

const createFromProps = async (
    targetId,
    props
) => {
    const notif = await notifRepo.createFromProps(
        targetId,
        {
            status: "active",
            ...props
        }
    );

    if (!notif) {
        throw NoRowsAffectedError(
            "Failed to create notification"
        );
    }

    return {
        data: notif,
        meta: {
            message: "Created notification"
        }
    };
};

const resolveById = async (
    notifId,
    targetId
) => {
    // delete during prototyping but resolve for release
    const notif = await notifRepo.deleteById(
        notifId,
        targetId
    );
    /*const notif = await notifRepo.resolveById(
        notifId,
        targetId
    );*/

    if (!notif) {
        throw new NoRowsAffectedError(
            "Failed to resolve notification"
        );
    }

    return notif;
};

const resolveByResource = async (
    targetId,
    resourceId,
    code
) => {
    // delete for prototyping but resolve for release
    const notif = await notifRepo.deleteByResource(
        targetId,
        resourceId,
        code
    );

    /*const notif = await notifRepo.resolveById(
        targetId,
        resourceId,
        code
    );*/

    if (!notif) {
        throw new NoRowsAffectedError(
            "Failed to resolve notification"
        );
    }

    return notif;
};

const deleteById = async (
    notifId,
    targetId
) => {
    const notif = await notifRepo.deleteById(
        notifId,
        targetId
    );

    if (!notif) {
        throw new NoRowsAffectedError(
            "Failed to delete notification"
        );
    }

    return notif;
};

const deleteByResource = async (
    targetId,
    resourceId,
    code
) => {
    const notif = await notifRepo.deleteByResource(
        targetId,
        resourceId,
        code
    );

    if (!notif) {
        throw new NoRowsAffectedError(
            "Failed to delete notification"
        );
    }

    return notif;
};

module.exports = {
    getActive,
    createFromProps,
    resolveById,
    resolveByResource,
    deleteById,
    deleteByResource,
};