const mongoose = require("mongoose");
const Address = require("../shared/models/address.model");
const Name = require("../shared/models/name.model");

// an object for representing firms, attorneys, and custodians
const identifyingInfo = new mongoose.Schema(
    {
        displayName: {
            type: String,
            required: false,
        },
        structuredName: {
            type: Name,
            required: false,
        },
        email: {
            type: String,
            required: false,
        },
        phNo: {
            type: mongoose.Schema.Types.Int32,
            validate: {
                validator: (v) => {
                    return String(v).length === 10;
                },
                message: "Failed to parse phone number",
            },
            required: false,
        },
        address: {
            type: Address,
            required: false,
        },
    },
    { _id: false }
);

const docSchema = new mongoose.Schema(
    {
        docType: {
            type: String,
            enum: ["will", "other"],
            required: false,
        },
        executedOn: {
            type: String,
            required: false,
        },
        location: {
            type: String,
            enum: ["firm", "testator", "custodian", "other"],
            required: false,
        },
        // THE USER WHO UPLOADED RECORDS OF THE DOC
        holder: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            select: false,
            required: true,
        },
        // TESTATOR INFORMATION
        testator: {
            type: identifyingInfo,
            required: false,
        },
        dob: {
            type: String,
            required: false,
        },
        // ATTORNEY AND FIRM INFORMATION
        firm: {
            type: identifyingInfo,
            required: false,
        },
        attorneys: {
            type: [identifyingInfo],
            required: false,
        },
        // ALTERNATIVE CUSTODAIN IF APPLICABLE
        custodian: {
            type: identifyingInfo,
            required: false,
        },
        // FLATTENED VERSION OF A DOC FOR SEARCHES
        searchText: {
            type: String,
            select: false,
            required: false,
        },
    },
    {
        timestamps: true,
    }
);

docSchema.index({holder: 1});

module.exports = mongoose.model("Doc", docSchema);