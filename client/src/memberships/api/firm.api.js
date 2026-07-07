import API from "../../shared/api/api";

export const getPending = async () => {
    const res = await API.get(
        "/membership/firm/pending"
    );

    return res;
};

export const createPending = async (email) => {
    const res = await API.post(
        "/membership/firm",
        { email }
    );

    return res;
};

export const cancelPending = async (pendingId) => {
    const res = await API.delete(
        `/membership/firm/${pendingId}/cancel`,
    );

    return res;
};

export const rejectPending = async (pendingId) => {
    const res = await API.delete(
        `/membership/firm/${pendingId}`,
    );

    return res;
};

export const updatePending = async (reqId) => {
    const res = await API.patch(
        `/membership/firm/${reqId}/activate`
    );

    return res;
};

export const getActive = async () => {
    const res = await API.get(
        "/membership/firm/active"
    );

    return res;
};

export const updateActive = async (membershipId) => {
    const res = await API.patch(
        `/membership/firm/${membershipId}/deactivate`
    );

    return res;
};