const { z } = require("zod");

const {
    nameSchema
} = require("../shared/schemas/name.schema");

const { 
    objectId,
    email,
    phNo,
} = require("../shared/validation/common");

const paramsIdSchema = z.object({
    id: objectId
});

const bodyEmailSchema = z.object({
    email: email,
});

const identifyingInfo = z.object({
    displayName: z.string(),
    structuredName: nameSchema.optional(),
    email: email.optional(),
    phNo: phNo.optional(),
});

const activeSchema = z.object({
    _id: objectId,
    firm: identifyingInfo,
    atty: identifyingInfo,
    status: z.literal("active"),
    updatedAt: z.coerce.string(),
});

const pendingSchema = z.object({
    _id: objectId,
    firm: z.object({
        displayName: z.string(),
    }),
    atty: z.object({
        displayName: z.string(),
    }),
    status: z.enum([
        "requested",
        "invited"
    ]),
    createdAt: z.coerce.string(),
});

const deactivatedSchema = z.object({
    _id: objectId,
    firm: z.object({
        displayName: z.string(),
    }),
    atty: z.object({
        displayName: z.string(),
    }),
    status: z.literal("deactivated"),
    updatedAt: z.coerce.string(),
});

module.exports = {
    paramsIdSchema,
    bodyEmailSchema,
    activeSchema,
    pendingSchema,
    deactivatedSchema
};