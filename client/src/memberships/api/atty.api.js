import API from "../../shared/api/api";

export const getPending = async () => {
    const res = await API.get(
        "/membership/attorney/pending"
    );

    return res;
};

export const createPending = async (email) => {
    const res = await API.post(
        "/membership/attorney",
        { email }
    );

    return res;
};

export const cancelPending = async (pendingId) => {
    const res = await API.delete(
        `/membership/attorney/${pendingId}/cancel`,
    );

    return res;
};

export const rejectPending = async (pendingId) => {
    const res = await API.delete(
        `/membership/attorney/${pendingId}`,
    );

    return res;
};

export const updatePending = async (inviteId) => {
    const res = await API.patch(
        `/membership/attorney/${inviteId}`
    );

    return res;
};

export const getActive = async () => {
    const res = await API.get(
        "/membership/attorney/active"
    );

    return res;
};

export const updateActive = async () => {
    const res = await API.patch(
        "/membership/attorney"
    );

    return res;
};