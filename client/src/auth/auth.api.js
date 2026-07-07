import API from "../shared/api/api";

export const getUser = async () => {
    const res = await API.get(
        "/auth/me"
    );

    return res;
};

export const loginUser = async (
    credentials
) => {
    const res = await API.post(
        "/auth/login",
        credentials
    );

    return res;
};

export const registerUser = async (
    userData
) => {
    const res = await API.post(
        "/auth/register",
        userData
    );

    return res;
};