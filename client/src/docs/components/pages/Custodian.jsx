import AddressCard from "../cards/AddressCard";

const Custodian = ({
    form,
    onUpdate
}) => {
    return (
        <div>
            <h2>Custodian information</h2>

            <label htmlFor="custodian-name">Custodian name</label>
            <input
                id="custodian-name"
                value={form.custodian?.name || ""}
                onChange={(e) => onUpdate(["custodian", "name"], e)}
            />

            <label htmlFor="custodian-email">Custodian email</label>
            <input
                id="custodian-email"
                value={form.custodian?.email || ""}
                onChange={(e) => onUpdate(["custodian", "email"], e)}
                type="email"
            />

            <label htmlFor="custodian-phNo">Custodian phone number</label>
            <input
                id="custodian-phNo"
                value={form.custodian?.phNo || ""}
                onChange={(e) => onUpdate(["custodian", "phNo"], e)}
                type="tel"
                maxLength={12}
                pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
            />

            <label htmlFor="custodian-address">Custodian address</label>
            <AddressCard
                id="custodian-address"
                address={form.custodian?.address || {}}
                path={["custodian", "address"]}
                onUpdate={onUpdate}
            />
        </div>
    );
};

export default Custodian;