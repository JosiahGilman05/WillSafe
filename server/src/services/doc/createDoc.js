const Doc = require("../../models/Doc");

const flattenValues = require("../../utils/flattenValues");

const createDoc = async (holderId, properties) => {
    try {
        const doc = await Doc.create({
            properties,
            holderId: holderId,
            searchText: flattenValues(properties),
        });

        return doc;
    } catch (error) {
        console.log(error);
    }
}

module.exports = createDoc;