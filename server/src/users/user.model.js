const mongoose = require("mongoose");
const Address = require("../shared/models/address.model");
const Name = require("../shared/models/name.model");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },

    displayName: {
      type: String,
      required: true,
    },

    structuredName: {
      type: Name,
      required: false,
    },

    phNo: {
      type: String,
      required: false,
    },

    address: {
      type: Address,
      required: false,
    },

    password: {
      type: String,
      select: false,
      required: true,
    },

    type: {
      type: String,
      enum: ["firm", "attorney", "other"],
      required: true,
    },

    firm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ type: 1 });

userSchema.index(
  { firmId: 1 },
  {
    partialFilterExpression: {
      firmId: { $exists: true }
    }
  }
);

module.exports = mongoose.model("User", userSchema);