const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRepo = require(
    "../users/user.repository"
);

const {
    AuthenticationError,
    ConflictError,
    NotFoundError,
} = require("../shared/errors");

// finds a user by their id
const userById = async (userId) => {
    const user = await userRepo.findById(userId);

    if (!user) {
        throw new NotFoundError("User");
    }

    return {
        data: user,
        meta: {
            message: "Found requested user",
        },
    };
};

// creates a new user from RegisterSchema data
const createUser = async (data) => {
    const existingUser = await userRepo.findByEmail(
        data.email
    );

    if (existingUser) {
        throw new ConflictError(
            "Email is already registered",
            "EMAIL_TAKEN"
        );
    }

    const hashedPassword = await bcrypt.hash(
        data.password,
        10
    );

    const name = data.structuredName;

    if (name) {
        data.displayName = 
            `${name.first} ${name.last}`;
    }

    const user = await userRepo.createUser({
        displayName: data.displayName,
        structuredName: data.structuredName,
        email: data.email,
        password: hashedPassword,
        type: data.type,
    });

    return {
        data: user,
        meta: {
            message: "Created new user",
        },
    };
};

// finds user and checks if password matches LoginSchema
const verifyPassword = async (data) => {
    const user = await userRepo.findByEmail(data.email);

    if (!user) {
        // could throw a NotFoundError but want to hide from user
        throw new AuthenticationError(
            "Invalid email or password",
            "INVALID_CREDENTIALS"
        );
    }

    const passwordMatch = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!passwordMatch) {
        throw new AuthenticationError(
            "Invalid email or password",
            "INVALID_CREDENTIALS"
        );
    }

    // create a token
    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );

    return {
        data: {
            user,
            token,
        },
        meta: {
            message: "Logged in user and generated token"
        },
    };
};

// verify token against JWT_SECRET
const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (!decoded) {
            throw new AuthenticationError(
                "Empty token payload"
            );
        }

        return {
            data: decoded,
            meta: {
                message: "Decoded token payload",
            },
        };
    } catch (err) {
        throw new AuthenticationError(
            err.message
        );
    }
};

module.exports = {
    userById,
    createUser,
    verifyPassword,
    verifyToken,
};