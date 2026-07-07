const { z } = require("zod");

const {
    nameSchema
} = require("../shared/schemas/name.schema");

const { 
    objectId,
    email,
    phNo,
} = require("../shared/validation/common");

const codes = z.enum([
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
    "search.failed"
]);

const codesSchema = z.object({
    codes: z.preprocess(
        (val) => {
            if (!val) {
                return null;
            }

            return Array.isArray(val) ? val : [val];
        },
        z.array(codes).nullable()
    )
});

// ensures PATCH /api/notification/:id requests pass valid id
const idSchema = z.object({
    id: objectId
});

const identifyingInfo = z.object({
    displayName: z.string(),
    structuredName: nameSchema.optional(),
    email: email.optional(),
    phNo: phNo.optional(),
});

const notifSchema = z.object({
    _id: objectId,
    actor: identifyingInfo,
    resourceType: z.enum([
        "Membership",
        "Candidate",
        "Search",
        "none"
    ]),
    resource: z.object({
        _id: objectId,
    }).nullable().optional(),
    code: codes,
}).optional();

module.exports = {
    codesSchema,
    idSchema,
    notifSchema
};