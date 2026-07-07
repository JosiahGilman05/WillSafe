const express = require("express");

const router = express.Router();

const authMiddleware = require(
    "../shared/middleware/auth.middleware"
);

const validateMiddleware = require(
    "../shared/middleware/validate.middleware"
);

const {
    registerSchema,
    loginSchema,
} = require(
    "./auth.schemas"
);

const {
    getUser,
    register,
    login,
} = require("./auth.controller");

// get user
router.get(
    "/me",
    authMiddleware,
    getUser
);

// register
router.post(
    "/register",
    validateMiddleware({
        body: registerSchema,
    }),
    register
);

// login
router.post(
    "/login",
    validateMiddleware({
        body: loginSchema,
    }),
    login
);

module.exports = router;