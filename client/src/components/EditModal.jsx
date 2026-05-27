import { useEffect, useState } from "react";
import { produce } from "immer";

import { StringMap, AddressCard, AddressMap } from "../components/EditCards";
import "./EditModal.css";

const EditModal = ({
    doc,
    onSave,
    onClose
}) => {
    const [form, setForm] = useState(doc);

    useEffect(() => {
        setForm(doc);
    }, [doc]);

    const handleSubmit = () => {
        onSave(form);
    };
    
    const handleChange = (path, e) => {
        let value = e.target.value;
        setForm(prev =>
            produce(prev, draft => {
                let current = draft;

                for (let i=0; i < path.length - 1; i++) {
                    if (current[path[i]] === undefined) {
                        current[path[i]] =
                        typeof path[i+1] === "number" ? [] : {};
                    }

                    current = current[path[i]];
                }
                current[path[path.length - 1]] = value;
            })
        );
    };

    const handleAdd = (path, type) => {
        try {
            setForm(prev => 
                produce(prev, draft => {
                    let current = draft;

                    for (let i=0; i < path.length; i++) {
                        if (current[path[i]] === undefined) {
                            current[path[i]] =
                            (
                                typeof path[i+1] === "number" ||
                                i === path.length - 1
                            )
                                ? []
                                : {};
                        }
                        current = current[path[i]];
                    }

                    if (type === "address") {
                        current.push({
                            "street": "",
                            "city": "",
                            "state": "",
                            "zip": "",
                        });
                    } else {
                        current.push("");
                    }
                })
            );
        } catch (error) {
            console.log(error);

            alert("Failed to add new field");
        }
    };

    const handleDeleteCard = (path, index) => {
        try {
            setForm(prev => 
                produce(prev, draft => {
                    let current = draft;

                    for (let i=0; i < path.length; i++) {
                        current = current[path[i]];
                    }

                    current.splice(index,1);
                })
            );
        } catch (error) {
            console.log(error);

            alert("Could not delete field");
        }
    }

    return (
        <div className="modal-backdrop">
            <div className="edit-modal">
                <button
                    className="edit-close"
                    onClick={onClose}
                >X</button>
                <label htmlFor="docType">What kind of document is this?</label>
                <select 
                    name="docType"
                    onChange={(e) => handleChange(["docType"], e)}
                >
                    <option value={doc.docType}>{doc.docType}</option>
                    <option value="will">will</option>
                    <option value="other">other</option>
                </select>
                <div>
                    <input
                        name="first"
                        value={form.testatorFirst || ""}
                        onChange={(e) => handleChange(["testatorFirst"], e)}
                    />
                    <label htmlFor="first">First</label>
                    <input
                        name="last"
                        value={form.testatorLast || ""}
                        onChange={(e) => handleChange(["testatorLast"], e)}
                    />
                    <label htmlFor="last">Last</label>
                </div>

                <label htmlFor="dob">Testator's date of birth</label>
                <input
                    name="dob"
                    value={form.dob || ""}
                    onChange={(e) => handleChange(["dob"], e)}
                />
                <div className="edit-testator-contact">
                <label>Testator's known emails</label>
                <StringMap
                    arr={form.testatorEmails || []}
                    path={["testatorEmails"]}
                    onUpdate={handleChange}
                    onAdd={handleAdd}
                    onRemove={handleDeleteCard}
                    type="email"
                />
                <label>Testator's known phone numbers</label>
                <StringMap
                    arr={form.testatorPhNo || []}
                    path={["testatorPhNo"]}
                    onUpdate={handleChange}
                    onAdd={handleAdd}
                    onRemove={handleDeleteCard}
                    type="tel"
                    maxLength={12}
                    pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
                />
                </div>
                <label>Current location of the document</label>
                <AddressCard
                    address={form.location || {}}
                    path={["location"]}
                    onUpdate={handleChange}
                />
                <button onClick={handleSubmit}>Save</button>
            </div>
        </div>
    );
};

export default EditModal;