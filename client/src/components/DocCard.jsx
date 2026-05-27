const DocCard = ({
    doc,
    onDelete,
    onEdit
}) => {
    return (
        <div className="card">
            <h3>{doc.testatorFirst} {doc.testatorLast}'s {doc.docType}</h3>
            <p>_id: {doc._id}</p>
            <p>Holder: {doc.holderId}</p>
            <button onClick={onEdit}>Edit</button>
            <button onClick={onDelete}>Remove</button>
        </div>
    );
};

export default DocCard;