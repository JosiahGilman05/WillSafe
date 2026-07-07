import { useEffect, useState } from "react";

import useForm from "../../../shared/hooks/useForm";

import Testator from "../pages/Testator";
import DocInfo from "../pages/DocInfo";
import Firm from "../pages/Firm";
import Custodian from "../pages/Custodian";

import "./EditModal.css";

const EditModal = ({
    doc,
    onSave,
    onClose
}) => {
    const form = useForm(doc);

    const [page, setPage] = useState("testator");

    const handleSubmit = () => {
        onSave(form.data);
    };

    return (
        <div className="modal-backdrop">
            <div>
                <button
                    onClick={() => setPage("testator")}
                >Testator</button>

                <button
                    onClick={() => setPage("document")}
                >Document</button>
                
                <button
                    onClick={() => setPage("firm")}
                >Firm</button>
                
                {form.data.location === "custodian" &&
                    <button
                        onClick={() => setPage("custodian")}
                    >Custodian</button>
                }
                
                <button
                    className="edit-close"
                    onClick={onClose}
                >X</button>
                <div className="edit-modal">
                    {page === "testator" && 
                        <Testator
                            form={form.data}
                            onUpdate={form.updateField}
                        />
                    }

                    {page === "document" &&
                        <DocInfo
                            doc={doc}
                            form={form.data}
                            onUpdate={form.updateField}
                        />
                    }

                    {page === "firm" &&
                        <Firm
                            form={form.data}
                            onUpdate={form.updateField}
                            onAdd={form.arrayAdd}
                            onRemove={form.arrayRemove}
                        />
                    }
                    
                    {page === "custodian" &&
                        <Custodian
                            form={form.data}
                            onUpdate={form.updateField}
                        />
                    }
                    <button onClick={handleSubmit}>Save</button>
                </div>
            </div>
        </div>
    );
};

export default EditModal;