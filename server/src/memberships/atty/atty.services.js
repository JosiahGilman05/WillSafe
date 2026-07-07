const attyRepo = require("./atty.repository");
const firmRepo = require("../firm/firm.repository");
const userRepo = require("../../users/user.repository");

const notifServices = require(
    "../../notifications/notification.services"
);

const {
    AuthorizationError,
    ConflictError,
    NoRowsAffectedError,
    NotFoundError,
} = require("../../shared/errors");

// returns an array of the other attorneys in user's firm
const findAttys = async (firmId) => {
    const active = await firmRepo.findActive(
        firmId
    );

    return {
        data: active,
        meta: {
            message: "Found attorneys associated with firm",
            total: active.length,
        },
    };
};

// returns an array of pending requests/invitations
const findPending = async (attyId) => {
    const pending = await attyRepo.findPending(
        attyId
    );

    return {
        data: pending,
        meta: {
            message: "Found pending requests and invitations",
            total: pending.length,
        }
    };
};

// creates a new request to join a firm
const requestFirm = async (
    firmEmail,
    attyId,
    currentFirm
) => {
    if (currentFirm) {
        throw new ConflictError(
            "User must leave current firm",
            "IN_FIRM"
        );
    }

    const firm = await userRepo.findFirmByEmail(
        firmEmail
    );
    
    if (!firm) {
        throw new NotFoundError(
            "Firm"
        );
    }

    const existing = await attyRepo.findOnePending(
        attyId,
        firm._id,
    );

    if (existing) {
        throw new ConflictError(
            "Attorney already has pending request or invitation with this firm",
            "PENDING_EXISTS"
        );
    }

    const pending = await attyRepo.createPending(
        attyId,
        firm._id
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to create request"
        );
    }

    await notifServices.createFromProps(firm._id, {
        actor: pending.atty,
        resourceType: "Membership",
        resource: pending._id,
        code: "membership.requested"
    });

    return {
        data: pending,
        meta: {
            message: "Created request to join firm",
        },
    };
};

// cancels a request to join a firm
const cancelPending = async (inviteId, attyId) => {
    const pending = await attyRepo.deletePending(
        inviteId,
        attyId
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to remove pending request or invitation"
        );
    }

    await notifServices.deleteByResource(
        pending.firm._id,
        pending._id,
        "membership.requested"
    );

    return {
        data: pending,
        meta: {
            message: "Canceled request to join firm",
        },
    };
};

// rejects an invitation to join a firm
const rejectPending = async (inviteId, attyId) => {
    const pending = await attyRepo.deletePending(
        inviteId,
        attyId
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to remove pending request or invitation"
        );
    }

    await notifServices.resolveByResource(
        attyId,
        pending._id,
        "membership.invited"
    );

    await notifServices.createFromProps(pending.firm._id, {
        actor: pending.atty,
        resourceType: "Membership",
        // add resource: pending._id, if service updates instead of deletes
        code: "membership.declined"
    });

    return {
        data: pending,
        meta: {
            message: "Rejected invitation",
        },
    };
};

// activates membership and updates attorney in user database
const acceptFirm = async (
    inviteId, 
    attyId, 
    currentFirm
) => {
    if (currentFirm) {
        throw new ConflictError(
            "User must leave current firm"
        );
    }

    const active = await attyRepo.activate(
        inviteId,
        attyId
    );

    if (!active) {
        throw new NoRowsAffectedError(
            "Failed to activate membership"
        );
    }

    await notifServices.resolveByResource(
        attyId,
        active._id,
        "membership.invited"
    );

    await notifServices.createFromProps(active.firm._id, {
        actor: active.atty,
        resourceType: "Membership",
        resource: active._id,
        code: "membership.accepted"
    });

    const atty = await userRepo.updateAttyFirm(
        attyId,
        active.firm._id
    );

    if (!atty) {
        throw new NoRowsAffectedError(
            "Failed to update attorney's status"
        );
    }

    return {
        data: active,
        meta: {
            message: "Activated membership and updated attorney",
        },
    };
};

// deactivates membership and updates attorney in user database
const leaveFirm = async (attyId, currentFirm) => {
    if (!currentFirm) {
        throw new AuthorizationError(
            "Attorney is not in a firm"
        );
    }

    const deactivated = await attyRepo.deactivate(
        attyId,
        currentFirm,
    );

    if (!deactivated) {
        throw new NoRowsAffectedError(
            "Failed to deactivate membership"
        );
    }

    const atty = await userRepo.updateAttyFirm(
        attyId,
        null,
    );

    if (!atty) {
        throw new NoRowsAffectedError(
            "Failed to update attorney's status"
        );
    }

    await notifServices.createFromProps(deactivated.firm._id, {
        actor: deactivated.atty,
        resourceType: "Membership",
        resource: deactivated._id,
        code: "membership.left"
    });

    return {
        data: deactivated,
        meta: {
            message: "Deactivated membership and updated attorney",
        },
    };
};

module.exports = {
    findAttys,
    findPending,
    requestFirm,
    cancelPending,
    rejectPending,
    acceptFirm,
    leaveFirm,
};