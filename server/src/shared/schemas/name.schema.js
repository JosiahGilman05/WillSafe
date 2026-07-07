const { z } = require("zod");

const nameSchema = z.object({
    first: z.string(),
    middle: z.string(),
    last: z.string(),
}).partial();

module.exports = {
    nameSchema
};