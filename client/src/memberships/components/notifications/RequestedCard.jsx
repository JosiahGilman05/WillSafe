import { useState } from "react";

const RequestedCard = ({
    notification,
    onApprove,
    onReject,
    onRemove
}) => {
    const [error, setError] = useState(null);

    const handleApprove = async () => {
        try {
            if (error) {
                setError(null);
            }

            await onApprove(notification.resource._id);
            onRemove(notification._id);
        } catch (err) {
            setError(err.code);
        }
    };

    const handleReject = async () => {
        try {
            if (error) {
                setError(null);
            }
            await onReject(notification.resource._id);
            onRemove(notification._id);
        } catch (err) {
            setError(err.code);
        }
    };

    return (
        <div>
            <p>
                {notification.actor.displayName} has requested to join your firm.
            </p>

            <button
                onClick={handleApprove}
            >
                Approve
            </button>
        
            <button
                onClick={handleReject}
            >
                Reject
            </button>

            {error && 
                <p>An error occurred. Request was likely canceled.</p>
            }
        </div>
    );
};

export default RequestedCard;