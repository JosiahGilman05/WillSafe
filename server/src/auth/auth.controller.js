const authServices = require("./auth.services");

const {
    presentUser,
    presentUserToken,
} = require("./auth.presenter");

const sendSuccess = require(
    "../shared/utils/sendSuccess"
);

// GET USER
const getUser = async (req, res) => {
    const result = await authServices.userById(
        req.userId
    );

    return sendSuccess(res, {
        data: presentUser(result.data),
        meta: result.meta,
    });
};

// REGISTER
const register = async (req, res) => {
    const result = await authServices.createUser(
        req.validated.body
    );
    
    return sendSuccess(res, {
        data: presentUser(result.data),
        meta: result.meta,
    });
};

// LOGIN
const login = async (req, res) => {
    // compares password and returns token, user if it matches
    const result = await authServices.verifyPassword(
        req.validated.body
    );

    return sendSuccess(res, {
        data: presentUserToken(result.data),
        meta: result.meta,
    });
};

module.exports = {
    getUser,
    register,
    login,
};