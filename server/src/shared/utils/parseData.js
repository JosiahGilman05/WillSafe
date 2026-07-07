const { SerializationError } = require("../errors");

const parseData = (data, schema) => {
    const result = schema.safeParse(data);

    if (!result.success) {
        console.log(result.error.flatten());
        throw new SerializationError(
            "Data cannot be parsed to schema",
            result.error.flatten()
        );
    }

    return result.data;
};

module.exports = parseData;