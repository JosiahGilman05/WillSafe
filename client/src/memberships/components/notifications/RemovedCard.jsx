import { useState } from "react";

const RemovedCard = ({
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
            <p>You have been removed from {notification.actor.displayName}.</p>

            <button
                onClick={handleResolve}
            >
                Okay
            </button>

            {error &&
                <p>Error deleting notificaiton</p>
            }
        </div>
    );
};

export default RemovedCard;