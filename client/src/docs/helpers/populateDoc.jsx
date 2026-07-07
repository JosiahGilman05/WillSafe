const populateDoc = (user) => {
    const form = {};

    if (user.type === "attorney") {
        form.firm = user.firm;
        form.attorneys = [user];
    } else if (user.type === "firm") {
        form.firm = user;
    }

    return form;
};

export default populateDoc;