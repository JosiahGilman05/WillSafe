import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useAuth from "../shared/hooks/useAuth";
import useDebounce from "../shared/hooks/useDebounce";

import populateDoc from "./helpers/populateDoc";

import {
    getDocs,
    createDoc,
    updateDoc,
    deleteDoc,
} from "./doc.client";

import DocCard from "./components/cards/DocCard";
import EditModal from "./components/modals/EditModal";
import DeleteModal from "./components/modals/DeleteModal";

import "./WillSafe.css";

const WillSafe = () => {
    // an array of document objects in the user's safe
    const [docs, setDocs] = useState([]);
    // document object being edited
    const [editing, setEditing] = useState(null);
    // document object being deleted
    const [deleting, setDeleting] = useState(null);
    // current page and documents per page for pagination
    const [searchParams, setSearchParams] = useSearchParams();
    // current page from search parameters
    const page = Number(searchParams.get("page")) || 1;
    // number of documents displayed on a single page
    const limit = Number(searchParams.get("limit")) || 5;
    // user's query for searching documents in safe
    const [searchInput, setSearchInput] = useState("");
    // prevents updating query and loading docs on each keystroke
    const debouncedSearch = useDebounce(searchInput, 500);
    // total number of documents divided by documents per page
    const [totalPages, setTotalPages] = useState(1);
    // toggles deactivation for previous page button
    const hasPrev = page > 1;
    // toggles deactivation for next page button
    const hasNext = page < totalPages;

    const { user } = useAuth();

    // gets documents on current page for user's query
    const loadDocs = async () => {
        try {
            const {docArray, totalPages} = await getDocs(
                page,
                limit,
                debouncedSearch,
            );
            
            setDocs(docArray);

            setTotalPages(totalPages);
        } catch (error) {
            console.error(error);
        }
    };

    // reload docs when current page or search query change
    useEffect(() => {
        loadDocs();
    }, [page, limit, debouncedSearch]);

    // reset page to one when query changes to avoid empty pages
    useEffect(() => {
        setSearchParams({
            page: 1,
            limit,
            search: debouncedSearch,
        });
    }, [debouncedSearch]);

    // creates temporary empty document; populated in edit modal
    const handleNew = async () => {
        setEditing(populateDoc(user));
    };

    // prompts server to create/udpate doc with form from edit modal
    const handleUpdate = async (form) => {
        try {
            // NEW DOC
            if (form._id === undefined) {
                const newDoc = await createDoc(form);

                setDocs(prev =>
                    [newDoc, ...prev]
                );
            // UPDATE EXISTING DOC
            } else {
                const updatedDoc = await updateDoc(
                    form._id,
                    form
                );
                
                setDocs(prev =>
                    prev.map(doc =>
                        doc._id === form._id
                        ? updatedDoc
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

    // prompts user to delete doc stored in "deleting"
    const handleDelete = async () => {
        try {
            const deletedDoc = await deleteDoc(deleting._id);

            setDocs(prev =>
                prev.filter(doc =>
                    doc._id !== deletedDoc._id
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