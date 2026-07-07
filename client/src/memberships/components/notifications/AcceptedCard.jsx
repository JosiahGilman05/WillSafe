import { useState } from "react";

const AcceptedCard = ({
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
            <p>{notification.actor.displayName} accepted your invitation to join your firm.</p>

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

export default AcceptedCard;