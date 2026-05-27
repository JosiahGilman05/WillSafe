const User = require("../../models/User");

const findUserByEmail = async (email) => {
    try {
        const user = await User.findOne({ email });

        return user;
    } catch (error) {
        console.log(error);
    }
};

module.exports = findUserByEmail;