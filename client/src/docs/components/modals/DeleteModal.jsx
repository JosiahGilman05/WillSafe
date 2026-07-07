import { useRef } from "react";

import useClickOutside from "../../../shared/hooks/useOutsideClick";

import "./DeleteModal.css";

const deleteModal = ({
    doc,
    onConfirm,
    onClose,
}) => {
    const modalRef = useRef();

    useClickOutside(modalRef, onClose);

    return (
        <div className="modal-backdrop">
            <div
                className="delete-modal"
                ref={modalRef}
            >
                <h2>Delete Document?</h2>
                <p>{doc.testator.displayName}'s {doc.docType}</p>
                <button onClick={onConfirm}> Delete</button>
            </div>
        </div>
    );
};

export default deleteModal;