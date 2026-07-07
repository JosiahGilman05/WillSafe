const {
    userSchema,
    userTokenSchema,
} = require("./auth.schemas");

const parseData = require("../shared/utils/parseData");

const presentUser = (user) => {
    return parseData(user, userSchema);
};

const presentUserToken = ({
    user,
    token
}) => {
    return parseData(
        {
            user,
            token
        }, 
        userTokenSchema
    );
};

module.exports = {
    presentUser,
    presentUserToken,
};