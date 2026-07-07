const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema(
    {
        firm: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        atty: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        status: {
            type: String,
            enum: ["invited", "requested", "active", "deactivated"],
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

membershipSchema.index(
    { firm: 1, atty: 1 },
    { unique: false }
);

membershipSchema.index(
    { atty: 1, status: 1 },
    { unique: false }
);

membershipSchema.index(
    { firm: 1, status: 1 },
    { unique: false }
);

module.exports = mongoose.model("Membership", membershipSchema);