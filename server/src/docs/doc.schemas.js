const { z } = require("zod");

const { addressSchema } = require(
    "../shared/schemas/address.schema"
);

const { nameSchema } = require(
    "../shared/schemas/name.schema"
);

const { objectId, email, phNo } = require(
    "../shared/validation/common"
); 

// ensures GET, POST, and PATCH /api/doc/:id requests pass valid id
const paramsIdSchema = z.object({
    id: objectId
});

// validates pagination for GET "/api/doc"
const paginationSchema = z.object({
    page: z.coerce.number().int().default(1),
    limit: z.coerce.number().int().max(10).default(10),
    search: z.string().optional().nullable(),
});

// reusable object for testatorInfo, atty, and custodian
const identifyingInfo = z.object({
    displayName: z.string(),
    structuredName: nameSchema,
    email: email,
    phNo: phNo,
    address: addressSchema,
}).partial();

// ensures req.body matches doc.model
const docSchema = z.object({
    _id: objectId,
    docType: z.enum([
        "will",
        "other"
    ]),
    executedOn: z.string(),
    location: z.enum([
        "firm",
        "testator",
        "custodian",
        "other"
    ]),
    // TESTATOR INFORMATION
    testator: identifyingInfo,
    dob: z.string(),
    // ATTORNEY AND FIRM INFORMATION
    firm: identifyingInfo,
    attorneys: identifyingInfo.array(),
    // ALTERNATIVE CUSTODAIN IF APPLICABLE
    custodian: identifyingInfo,
}).partial();

module.exports = {
    identifyingInfo,
    paramsIdSchema,
    paginationSchema,
    docSchema,
};