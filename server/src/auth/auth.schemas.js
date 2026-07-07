const { z } = require("zod");

const {
    nameSchema
} = require("../shared/schemas/name.schema");
const {
    addressSchema
} = require("../shared/schemas/address.schema");
const {
    email,
    phNo,
} = require("../shared/validation/common");

// REQUEST
const loginSchema = z.object({
    email: email,
    password: z.string(),
});

const registerSchema = z.object({
    email: email,
    displayName: z.string().optional(),
    structuredName: nameSchema.optional(),
    phNo: phNo.optional(),
    address: addressSchema.optional(),
    password: z.string(),
    type: z.enum([
        "attorney",
        "firm",
        "other"
    ]),
}).refine((data) => {
    const hasString = data.displayName &&
        data.displayName.trim().length > 0;
    const hasObject = data.structuredName?.first &&
        data.structuredName.first.trim().length > 0;
    return hasString || hasObject;
}, {
    message: "You must provide a name",
});

// RESPONSE
const userSchema = z.object({
    email: email,
    displayName: z.string(),
    phNo: phNo.optional(),
    address: addressSchema.optional(),
    type: z.enum([
        "attorney",
        "firm",
        "other"
    ]),
    firm: z.object({
        displayName: z.string(),
        email: email,
        phNo: phNo.optional(),
    }).nullable().optional(),
});

const userTokenSchema = z.object({
    user: userSchema,
    token: z.jwt(),
});

module.exports = {
    loginSchema,
    registerSchema,
    userSchema,
    userTokenSchema,
};