const User = require("./user.model");

// this does not hide the user or firm _id
const findById = async (userId) => {
    const user = await User
        .findById(userId)
        .populate({
            path: "firm",
            select: "displayName email phNo",
        });

    return user;
};

// this explicitly returns the user's password for auth routes
const findByEmail = async (email) => {
    const user = await User
        .findOne({
            email
        })
        .select("+password")

    return user;
};

// this includes the attorney's _id for membership purposes
const findAttyByEmail = async (email) => {
    const atty = await User
        .findOne({
            email: email,
            type: "attorney",
        })
        .populate({
            path: "firm",
            select: "-_id displayName email phNo",
        });

    return atty;
};

// this includes the firm's _id for membership purposes
const findFirmByEmail = async (email) => {
    const firm = await User
        .findOne({
            email: email,
            type: "firm",
        });

    return firm;
};

const createUser = async (data) => {
    const user = await User.create(data);

    return user;
};

const updateAttyFirm = async (attyId, firmId) => {
    const atty = await User
        .findByIdAndUpdate(
            attyId,
            {
                firm: firmId,
            },
            { returnDocument: "after" }
        )
        .populate({
            path: "firm",
            select: "-_id displayName email phNo",
        });

    return atty;
};

module.exports = {
    findById,
    findByEmail,
    findAttyByEmail,
    findFirmByEmail,
    createUser,
    updateAttyFirm,
};