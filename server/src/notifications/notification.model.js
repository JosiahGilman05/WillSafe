const mongoose = require("mongoose");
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
    },
    { _id: false }
);

const notificationSchema = new mongoose.Schema(
    {
        target: {
            type: mongoose.Schema.ObjectId,
            required: true,
        },
        actor: {
            type: identifyingInfo,
            required: false,
        },
        resourceType: {
            type: String,
            enum: [
                "Membership",
                "Candidate",
                "Search",
                "none"
            ],
            required: true,
        },
        resource: {
            type: mongoose.Schema.Types.ObjectId,
            refPath: "resourceType",
            required: false,
        },
        code: {
            type: String,
            enum: [
                "membership.invited",
                "membership.requested",
                "membership.accepted",
                "membership.approved",
                "membership.rejected",
                "membership.declined",
                "membership.left",
                "membership.removed",
                "search.candidate",
                "search.success",
                "search.failed",
            ],
            required: true,
        },
        status: {
            type: String,
            enum: [
                "active", 
                "expired", 
                "resolved"
            ],
            required: true,
        },
        expiresAt: {
            type: mongoose.Schema.Types.Date,
            required: false,
        },
        readAt: {
            type: mongoose.Schema.Types.Date,
            requried: false,
        }
    },
    {
        timestamps: true,
    }
);

notificationSchema.index({target: 1});

module.exports = mongoose.model(
    "Notification", 
    notificationSchema
);