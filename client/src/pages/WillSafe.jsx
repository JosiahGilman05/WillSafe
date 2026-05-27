import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    getDocs,
    createDoc,
    updateDoc,
    deleteDoc,
} from "../api/docs";

import useDebounce from "../hooks/useDebounce";

import DocCard from "../components/DocCard";
import EditModal from "../components/EditModal";
import DeleteModal from "../components/DeleteModal";

import "./WillSafe.css";

const WillSafe = () => {
    const [docs, setDocs] = useState([]); // an array of document objects in the user's safe
    const [editing, setEditing] = useState(null); // document object being edited

    const [deleting, setDeleting] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 5;
    const [searchInput, setSearchInput] = useState("");

    const debouncedSearch = useDebounce(searchInput, 500);

    const [totalPages, setTotalPages] = useState(1);

    const hasPrev = page > 1;
    const hasNext = page < totalPages;

    const loadDocs = async () => {
        try {
            const data = await getDocs({
                page,
                limit,
                search: debouncedSearch,
            });

            setDocs(data.documents);

            setTotalPages(data.meta.totalPages);
        } catch (error) {
            console.error(error);

            alert("Failed to load documents");
        }
    }

    useEffect(() => {
        loadDocs();
    }, [page, limit, debouncedSearch]);

    useEffect(() => {
        setSearchParams({
            page: 1,
            limit,
            search: debouncedSearch,
        });
    }, [debouncedSearch]);

    const handleNew = async () => {
        setEditing({})
    }

    const handleUpdate = async (form) => {
        try {
            // NEW DOC
            if (form._id === undefined) {
                const data = await createDoc(form);

                setDocs(prev =>
                    [data.document, ...prev]
                );
            // UPDATE EXISTING DOC
            } else {
                const data = await updateDoc(form._id, form);
                
                setDocs(prev =>
                    prev.map(doc =>
                        doc._id === form._id
                        ? data.document
                        : doc
                    )
                );
            }

            setEditing(null);
        } catch (error) {
            console.error(error);

            alert("Failed to update document");
        }
    };

    const handleDelete = async () => {
        try {
            await deleteDoc(deleting._id);

            setDocs(prev =>
                prev.filter(doc =>
                    doc._id !== deleting._id
                )
            );

            setDeleting(null);
        } catch (error) {
            console.error(error);

            alert("Failed to remove document");
        }
    };

    return (
        <div className="safe-page">
            <div className="safe-content">
                <h1>will safe</h1>
                <input
                    placeholder="Search..."
                    value={searchInput || ""}
                    onChange={(e) => {
                        setSearchInput(e.target.value);
                    }}
                />
                <button onClick={handleNew}>New</button>
                {docs.map((doc) => (
                    <DocCard
                        key={doc._id}
                        doc={doc}
                        onDelete={() => setDeleting(doc)}
                        onEdit={() => setEditing(doc)}
                    />
                ))}
                <button 
                    disabled={!hasPrev}
                    onClick={() => {
                        setSearchParams({
                            page: page - 1,
                            limit,
                            search,
                        });
                    }}
                    >
                        Previous
                    </button>
                <button 
                    disabled={!hasNext}
                    onClick={() => {
                        setSearchParams({
                            page: page + 1,
                            limit,
                            search,
                        });
                    }}
                    >
                        Next
                </button>
            </div>
            
            {editing && (
                <div className="safe-modal-backdrop">
                    <EditModal
                        doc={editing}
                        onSave={handleUpdate}
                        onClose={()=>setEditing(null)}
                    />
                </div>
            )}

            {deleting && (
                <div className="safe-modal-backdrop">
                    <DeleteModal
                        doc={deleting}
                        onConfirm={handleDelete}
                        onClose={()=>setDeleting(null)}
                    />
                </div>
            )}
        </div>
    );
};

export default WillSafe;