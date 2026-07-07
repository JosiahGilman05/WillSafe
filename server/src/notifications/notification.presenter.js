const {
    notifSchema
} = require("./notification.schemas");

const parseData = require(
    "../shared/utils/parseData"
);

const presentNotif = (notif) => {
    if (Array.isArray(notif)) {
        return parseData(
            notif,
            notifSchema.array()
        );
    }

    return parseData(
        notif,
        notifSchema
    );
};

module.exports = {
    presentNotif,
};