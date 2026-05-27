import API from "./api";

export const getDocs = async ({
    page = 1,
    limit = 5,
    search
}) => {
    const response = await API.get(
        `/doc?page=${page}&limit=${limit}&search=${search}`
    );
    
    return response.data;
};

export const createDoc = async (doc) => {
    const response = await API.post(
        "/doc",
        doc
    );

    return response.data;
}

export const updateDoc = async (
    id,
    updates
) => {
    const response = await API.patch(
        `/doc/${id}`,
        updates
    );

    return response.data;
}

export const deleteDoc = async (id) => {
    const response = await API.delete(
        `/doc/${id}`
    );

    return response.data;
}