const firmRepo = require("./firm.repository");
const userRepo = require("../../users/user.repository");

const notifServices = require(
    "../../notifications/notification.services"
);

const {
    ConflictError,
    NoRowsAffectedError,
    NotFoundError,
} = require("../../shared/errors");

// returns an array of active memberships associated with firm
const findActive = async (firmId) => {
    const active = await firmRepo.findActive(
        firmId
    );

    return {
        data: active,
        meta: {
            message: "Found active memberships",
            total: active.length,
        },
    };
};

// returns an array of pending requests/invitations
const findPending = async (firmId) => {
    const pending = await firmRepo.findPending(
        firmId
    );

    return {
        data: pending,
        meta: {
            message: "Found requests and invitations to join firm",
            total: pending.length,
        },
    };
};

// creates a new invitation for attorney to join firm
const inviteAtty = async (attyEmail, firmId) => {
    const atty = await userRepo.findAttyByEmail(
        attyEmail
    );

    if (!atty) {
        throw new NotFoundError("Attorney");
    }

    const existing = await firmRepo.findOnePending(
        atty._id,
        firmId,
    );

    if (existing) {
        throw new ConflictError(
            "Firm already has pending request or invitation with this attorney",
            "PENDING_EXISTS"
        );
    }
    
    const pending = await firmRepo.createPending(
        atty._id,
        firmId
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to invite attorney to join firm"
        );
    }

    await notifServices.createFromProps(atty._id, {
        actor: pending.firm,
        resourceType: "Membership",
        resource: pending._id,
        code: "membership.invited"
    });
    

    return {
        data: pending,
        meta: {
            message: "Created invitation to join firm",
        },
    };
};

// cancels an invitation to join firm
const cancelPending = async (requestId, firmId) => {
    const pending = await firmRepo.deletePending(
        requestId,
        firmId
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to find pending request/invitation"
        );
    }

    await notifServices.deleteByResource(
        pending.atty._id,
        pending._id,
        "membership.invited"
    );

    return {
        data: pending,
        meta: {
            message: "Canceled invitation",
        },
    };
};

// rejects a request to join firm
const rejectPending = async (requestId, firmId) => {
    const pending = await firmRepo.deletePending(
        requestId,
        firmId
    );

    if (!pending) {
        throw new NoRowsAffectedError(
            "Failed to find pending request/invitation"
        );
    }

    await notifServices.resolveByResource(
        firmId,
        pending._id,
        "membership.requested"
    );

    await notifServices.createFromProps(pending.atty._id, {
        actor: pending.firm,
        resourceType: "Membership",
        // add resource: pending._id, if service updates instead of deletes
        code: "membership.rejected"
    });

    return {
        data: pending,
        meta: {
            message: "Rejected request to join firm",
        },
    };
};

// activates membership and updates attorney in user database
const approveAtty = async (requestId, firmId) => {
    const active = await firmRepo.activate(
        requestId,
        firmId
    );

    if (!active) {
        throw new NoRowsAffectedError(
            "Failed to find request to approve"
        );
    }

    await notifServices.resolveByResource(
        firmId,
        active._id,
        "membership.requested"
    );

    await notifServices.createFromProps(active.atty._id, {
        actor: active.firm,
        resourceType: "Membership",
        resource: active._id,
        code: "membership.approved"
    });

    const atty = await userRepo.updateAttyFirm(
        active.atty._id,
        firmId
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
const removeAtty = async (activeId, firmId) => {
    const deactivated = await firmRepo.deactivate(
        activeId,
        firmId
    );

    console.log(deactivated);

    if (!deactivated) {
        throw new NoRowsAffectedError(
            "Could not find attorney to remove"
        );
    }

    const atty = await userRepo.updateAttyFirm(
        deactivated.atty._id,
        null
    );
    
    if (!atty) {
        throw new NoRowsAffectedError(
            "Failed to update attorney's status"
        );
    }

    await notifServices.createFromProps(atty._id, {
        actor: deactivated.firm,
        resourceType: "Membership",
        resource: deactivated._id,
        code: "membership.removed"
    });

    return {
        data: deactivated,
        meta: {
            message: "Deactivated membership and updated attorney"
        },
    };
};

module.exports = {
    findActive,
    findPending,
    inviteAtty,
    cancelPending,
    rejectPending,
    approveAtty,
    removeAtty,
};