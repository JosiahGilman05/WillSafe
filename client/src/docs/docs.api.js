import API from "../shared/api/api";

export const getDocs = async (
    page,
    limit,
    search
) => {
    const res = await API.get(
        `/doc?page=${page}&limit=${limit}&search=${search}`
    );
    
    return res;
};

export const createDoc = async (form) => {
    const res = await API.post(
        "/doc",
        form
    );

    return res;
};

export const updateDoc = async (
    id,
    updates
) => {
    const res = await API.patch(
        `/doc/${id}`,
        updates
    );

    return res;
};

export const deleteDoc = async (id) => {
    const res = await API.delete(
        `/doc/${id}`
    );

    return res;
};