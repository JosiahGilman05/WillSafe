import * as authApi from "./auth.api";

import ApiError from "../shared/api/ApiError";

export const getUser = async () => {
    const result = await authApi.getUser();
    
    return result.data;
};

export const loginUser = async (
    credentials
) => {
    const result = await authApi.loginUser(
        credentials
    );
    
    if (!result.data) {
        throw new ApiError(
            500,
            "NO_USER"
        );
    }

    if (!result.data.token) {
        throw new ApiError(
            500,
            "NO_TOKEN"
        );
    }

    return {
        user: result.data.user,
        token: result.data.token,
    };
};

export const registerUser = async (
    userData
) => {
    const result = await authApi.registerUser(
        userData
    );

    if (!result.data) {
        throw new ApiError(
            500,
            "NO_USER"
        );
    }

    return result.data;
};