const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema(
    {
        groupId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        memberId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        status: {
            type: String,
            enum: ["active", "invited", "requested"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

membershipSchema.index(
  { groupId: 1, memberId: 1 },
  { unique: true }
);

membershipSchema.index({ memberId: 1 });

membershipSchema.index({ groupId: 1, status: 1 });

module.exports = mongoose.model("Membership", membershipSchema);