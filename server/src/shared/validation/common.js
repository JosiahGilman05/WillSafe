const { z } = require("zod");
const mongoose = require("mongoose");

const objectId = z.refine(
    mongoose.Types.ObjectId.isValid,
    "Invaild ObjectId"
);

const email = z.email();

const phNo = z.coerce.string().length(10).pipe(
    z.coerce.number().int()
);

module.exports = {
    objectId,
    email,
    phNo,
};