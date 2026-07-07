import * as docApi from "./docs.api";

export const getDocs = async (
    page = 1,
    limit = 5,
    search
) => {
    const result = await docApi.getDocs(
        page,
        limit,
        search
    );

    return {
        docArray: result.data,
        totalPages: result.meta.totalPages,
    };
};

export const createDoc = async (form) => {
    const result = await docApi.createDoc(
        form
    );

    return result.data;
};

export const updateDoc = async (
    id,
    updates
) => {
    const result = await docApi.updateDoc(
        id,
        updates
    );

    return result.data;
};

export const deleteDoc = async (id) => {
    const result = await docApi.deleteDoc(
        id
    );

    return result.data;
};