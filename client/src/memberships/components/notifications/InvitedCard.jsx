import { useState } from "react";
import useAuth from "../../../shared/hooks/useAuth";

const InvitedCard = ({
    notification,
    onAccept,
    onDecline,
    onRemove
}) => {
    const user = useAuth();
    
    const [error, setError] = useState(null);

    const handleAccept = async () => {
        try {
            if (error) {
                setError(null);
            }

            await onAccept(notification.resource._id);
            onRemove(notification._id);
        } catch (err) {
            setError(err.code);
        }
    };

    const handleDecline = async () => {
        try {
            if (error) {
                setError(null);
            }

            await onDecline(notification.resource._id);
            onRemove(notification._id);
        } catch (err) {
            setError(err.code);
        }
    };

    return (
        <div>
            <p>
                {notification.actor.displayName} invited you to join their firm.
            </p>
            
            <button
                onClick={handleAccept}
                disabled={user.firm}
            >
                Accept
            </button>
            
            <button
                onClick={handleDecline}
            >
                Decline
            </button>

            { user.firm &&
                <p>*You must leave {user.firm.displayName} to accept an invite.</p>
            }

            {error &&
                <p>An error occurred. Invitation was likely canceled.</p>
            }
        </div>
    );
};

export default InvitedCard;