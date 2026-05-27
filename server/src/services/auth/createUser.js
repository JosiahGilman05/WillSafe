const User = require("../../models/User");

const bcrypt = require("bcrypt");

const createUser = async (
    name,
    email,
    password,
    type
) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            type,
        });

        return user;
    } catch (error) {
        console.log(error);
    }
};

module.exports = createUser;