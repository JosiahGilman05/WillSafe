const AttyActiveCard = ({
    membership,
    onRemove
}) => {
    return (
        <div>
            <p>*active</p>
            <h3>{membership.atty.displayName}</h3>
            <p>Added on {membership.updatedAt}</p>
            <button onClick={onRemove}>
                Remove attorney
            </button>
        </div>
    );
};

export default AttyActiveCard;