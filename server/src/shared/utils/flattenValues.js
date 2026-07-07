const flattenValues = (obj) => {
  let values = [];

  const recurse = (current) => {
    if (!current) return;

    if (
      typeof current === "string" ||
      typeof current === "number" ||
      typeof current === "boolean"
    ) {
      values.push(String(current));
    }

    else if (Array.isArray(current)) {
      current.forEach(recurse);
    }

    else if (typeof current === "object") {
      Object.entries(current).forEach(
        ([key, value]) => {
            if (
            key !== "_id" &&
            key !== "holder" &&
            key !== "searchText"
          ) {
            recurse(value);
          }
        }
      );
    }
  };

  recurse(obj);

  return values.join(" ");
};

module.exports = flattenValues;