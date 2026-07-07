const notifServices = require("./notification.services");

const {
    presentNotif
} = require("./notification.presenter");

const sendSuccess = require("../shared/utils/sendSuccess");

const getActive = async (req, res) => {
    const results = await notifServices.getActive(
        req.userId,
        req.validated.query?.codes
    );

    return sendSuccess(res, {
        data: presentNotif(results.data),
        meta: results.meta
    });
};

const resolveNotif = async (req, res) => {
    const results = await notifServices.resolveById(
        req.validated?.params.id,
        req.userId
    );

    return sendSuccess(res, {
        data: presentNotif(results.data),
        meta: results.meta
    });
};

module.exports = {
    getActive,
    resolveNotif
};