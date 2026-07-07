const { docSchema } = require("./doc.schemas");

const parseData = require("../shared/utils/parseData");

const presentDoc = (doc) => {
    return parseData(doc, docSchema);
};

const presentDocs = (docs) => {
    return parseData(docs, docSchema.array());
};

module.exports = {
    presentDoc,
    presentDocs,
};