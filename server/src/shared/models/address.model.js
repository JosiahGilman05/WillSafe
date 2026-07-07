const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
    {
        street: {
            type: String,
            required: false,
        },
        city: {
            type: String,
            required: false,
        },
        state: {
            type: String,
            required: false,
        },
        zip: {
            type: mongoose.Schema.Types.Int32,
            validate: {
                validator: (v) => {
                    return String(v).length === 5;
                },
                message: "Failed to parse zip code",
            },
            required: false,
        },
    },
    { _id: false },
);

module.exports = addressSchema;