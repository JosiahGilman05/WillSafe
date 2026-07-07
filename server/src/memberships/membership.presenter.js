const {
    activeSchema,
    pendingSchema,
    deactivatedSchema
} = require("./membership.schemas");

const parseData = require(
    "../shared/utils/parseData"
);

const presentActive = (
    active
) => {
    if (Array.isArray(active)) {
        return parseData(
            active,
            activeSchema.array()
        );
    }
    return parseData(
        active,
        activeSchema
    );
};

const presentPending = (
    pending
) => {
    if (Array.isArray(pending)) {
        return parseData(
            pending,
            pendingSchema.array()
        );
    }

    return parseData(
        pending,
        pendingSchema
    );
};

const presentDeactivated = (
    deactivated
) => {
    if (Array.isArray(deactivated)) {
        return parseData(
            deactivated,
            deactivatedSchema
        );
    }

    return parseData(
        deactivated,
        deactivatedSchema
    );
};

module.exports = {
    presentActive,
    presentPending,
    presentDeactivated,
};