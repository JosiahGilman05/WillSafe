import axios from "axios";

import ApiError from "./ApiError";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

// interceptor for attaching user's token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization =
            `Bearer ${token}`;
    }

    return config;
});

// interceptor for throwing errors
API.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response) {
            const {
                status,
                data
            } = error.response;
            
            throw new ApiError(
                status,
                data.code,
                data.message,
                data.details
            );
        }

        throw error;
    }
);

export default API;