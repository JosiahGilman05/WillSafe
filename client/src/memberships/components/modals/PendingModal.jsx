import { useState, useRef } from "react";

import useClickOutside from "../../../shared/hooks/useOutsideClick";
import useAuth from "../../../shared/hooks/useAuth";

import "./PendingModal.css"

const PendingModal = ({
    onSend,
    onClose
}) => {
    const { user } = useAuth();

    const [email, setEmail] = useState("");

    const [error, setError] = useState(null);
    
    const modalRef = useRef();

    useClickOutside(modalRef, onClose);

    const handleUpdate = (e) => {
        setEmail(e.target.value);
    };

    const handleSubmit = async () => {
        try {
            setError(null);

            await onSend(email);

            onClose();
        } catch (err) {
            setError(err.code);
        }
    };

    const Text = () => {
        if (user?.type === "attorney") {
            return (
                <div>
                    <h2>You're about to send a request to join a firm.</h2>
                    <p>Firm's email:</p>
                </div>
            );
        }

        return (
            <div>
                <h2>You're about to invite an attorney to join your firm.</h2>
                <p>Attorney's email:</p>
            </div>
        );
    };

    const ExistsError = () => {
        if (user.type === "firm") {
            return (
                <p>
                    There is already a pending request from or invitation to this attorney.
                </p>
            );
        }
        return (
            <p>
                There is already a pending request for or invitation from this firm.
            </p>
        );
    };

    const NoUserError = () => {
        if (user.type === "firm") {
            return (
                <p>
                    This email does not belong to an attorney.
                </p>
            );
        }
        return (
            <p>
                This email does not belong to a firm.
            </p>
        );
    };

    return (
        <div className="modal-backdrop">
            <div
                className="pending-modal"
                ref={modalRef}
            >
                <button onClick={onClose}>X</button>

                <Text />

                <input
                    name="email"
                    value={email}
                    onChange={handleUpdate}
                />

                {error === "PENDING_EXISTS" &&
                    <ExistsError />
                }

                {error === "NOT_FOUND" &&
                    <NoUserError />
                }

                <button
                    onClick={handleSubmit}
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default PendingModal;