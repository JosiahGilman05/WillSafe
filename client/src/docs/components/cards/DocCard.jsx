const DocCard = ({
    doc,
    onDelete,
    onEdit
}) => {
    return (
        <div className="card">
            <h3>{doc.testator.displayName}'s {doc.docType}</h3>
            <p>_id: {doc._id}</p>
            <p>Executed on: {doc.executedOn}</p>
            <button onClick={onEdit}>Edit</button>
            <button onClick={onDelete}>Remove</button>
        </div>
    );
};

export default DocCard;