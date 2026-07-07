const { z } = require("zod");

const addressSchema = z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zip: z.coerce.string().length(5).pipe(
        z.coerce.number().int()
    ),
}).partial();

module.exports = {
    addressSchema,
};