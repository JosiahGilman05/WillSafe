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
            type: String,
            required: false,
        },
    }
);

const docSchema = new mongoose.Schema(
    {
        docType: {
            type: String,
            required: false,
        },
        holderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        testatorFirst: {
            type: String,
            required: false,
        },
        testatorLast: {
            type: String,
            required: false,
        },
        dob: {
            type: String,
            required: false,
        },
        location: {
            type: addressSchema,
            required: false,
        },
        addresses: {
            type: [addressSchema],
            required: false,
        },
        testatorEmails: {
            type: Array,
            required: false,
        },
        testatorPhNo: {
            type: Array,
            required: false,
        },
        firm: {
            type: String,
            required: false,
        },
        attorneys: {
            type: Array,
            required: false,
        },
        attorneyEmails: {
            type: Array,
            required: false,
        },
        searchText: {
            type: String,
            required: false,
        },
    },
    {
        timestamps: true,
    }
);

docSchema.index({ownerId: 1});

module.exports = mongoose.model("Doc", docSchema);