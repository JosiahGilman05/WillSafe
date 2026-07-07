const mongoose = require("mongoose");

const nameSchema = new mongoose.Schema(
    {
        first: {
            type: String,
            required: false,
        },
        middle: {
            type: String,
            required: false,
        },
        last: {
            type: String,
            required: false,
        },
    },
    { _id: false }
);

module.exports = nameSchema;