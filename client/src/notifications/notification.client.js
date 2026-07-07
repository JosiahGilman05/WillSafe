import * as notifApi from "./notification.api";

export const getActive = async (codes) => {
    const codesString = 
        (Array.isArray(codes))
        ? codes.join("&codes=")
        : codes
        
    const result = await notifApi.getActive(
        codesString
    );

    return result.data;
};

export const resolve = async (notifId) => {
    const result = await notifApi.resolve(
        notifId
    );

    return result.data;
};