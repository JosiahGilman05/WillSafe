import useAuth from "../../../shared/hooks/useAuth";

const PendingCard = ({
    pending,
    onCancel
}) => {
    const { user } = useAuth();
    
    if (user.type === "attorney") {
        return (
            <div>
                <p>*pending</p>

                <p>
                    You requested to join {pending.firm.displayName}.
                </p>

                <button
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        );
    } else if (user.type === "firm") {
        return (
            <div>
                <p>*pending</p>

                <p>
                    You invited {pending.atty.displayName} to join your firm.
                </p>

                <button
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        );
    }
};

export default PendingCard;