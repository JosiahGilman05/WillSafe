import { useRef } from "react";

import useClickOutside from 
    "../../../shared/hooks/useOutsideClick";

import "./RemoveModal.css";

const RemoveModal = ({
    membership,
    onConfirm,
    onClose,
}) => {
    const handleConfirm = () => {
        onConfirm();
        onClose();
    };

    const modalRef = useRef();

    useClickOutside(modalRef, onClose);

    return (
        <div className="modal-backdrop">
            <div
                className="remove-modal"
                ref={modalRef}
            >
                <h2>Are you sure you want to remove {membership.atty.displayName}?</h2>
                <button onClick={handleConfirm}>Remove</button>
            </div>
        </div>
    );
};

export default RemoveModal;