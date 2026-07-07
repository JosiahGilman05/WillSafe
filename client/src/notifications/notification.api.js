import API from "../shared/api/api";

export const getActive = async (codes) => {
    const res = await API.get(
        `/notification?codes=${codes || ""}`
    );

    return res;
};

export const resolve = async (
    notifId
) => {
    const res = await API.patch(
        `/notification/${notifId}`
    );
    
    return res;
};