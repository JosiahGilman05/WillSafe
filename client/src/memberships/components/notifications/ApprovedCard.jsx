import { useState } from "react";

const ApprovedCard = ({
    notification,
    onResolve,
    onRemove
}) => {
    const [error, setError] = useState(null);

    const handleResolve = async () => {
        try {
            if (error) {
                setError(null);
            }

            await onResolve(notification._id);
            onRemove(notification._id);
        } catch (err) {
            setError(err.code)
        }
    };

    return (
        <div>
            <p>Your request to join {notification.actor.displayName} was approved.</p>

            <button
                onClick={handleResolve}
            >
                Okay
            </button>
        {error &&
            <p>Error deleting notification</p>
        }
        </div>
    );
};

export default ApprovedCard;