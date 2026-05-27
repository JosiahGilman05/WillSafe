const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const verifyPassword = async (password, user) => {
    try {
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return
        }

        const token = JsonWebTokenError.sign(
            {
                _id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return token;
    } catch (error) {
        console.log(error);
    }
};

module.exports = verifyPassword;