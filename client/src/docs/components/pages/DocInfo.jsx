const DocInfo = ({
    doc,
    form,
    onUpdate
}) => {
    return (
        <div>
            <h2>Information about your document</h2>

            <label htmlFor="doc-Type">What kind of document is this?</label>
            <select 
                id="doc-Type"
                value={form.docType || "select"}
                onChange={(e) => onUpdate(["docType"], e)}
            >
                <option value={null}>select</option>
                <option value="will">will</option>
                <option value="other">other</option>
            </select>

            <label htmlFor="executed-on">Date of document's execution</label>
            <input
                id="executed-on"
                value={form.executedOn || ""}
                onChange={(e) => onUpdate(["executedOn"], e)}
                type="date"
            />

            <label htmlFor="location">Who will be in possession of this document?</label>
            <select 
                id="location"
                value={form.location || "select"}
                onChange={(e) => onUpdate(["location"], e)}
            >
                <option value={null}>select</option>
                <option value="testator">testator</option>
                <option value="custodian">custodian</option>
                <option value="other">other</option>
            </select>
        </div>
    );
};

export default DocInfo;