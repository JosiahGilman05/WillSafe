import AddressCard from "../cards/AddressCard";

const Testator = ({
    form,
    onUpdate
}) => {
    return(
        <div>
            <h2>Testator's Information</h2>

            <label htmlFor="first">First name</label>
            <input
                id="first"
                value={form.testator?.structuredName?.first || ""}
                onChange={(e) => onUpdate(["testator", "structuredName", "first"], e)}
            />

            <label htmlFor="middle">Middle name</label>
            <input
                id="middle"
                value={form.testator?.structuredName?.middle || ""}
                onChange={(e) => onUpdate(["testator", "structuredName", "middle"], e)}
            />

            <label htmlFor="last">Last name</label>
            <input
                id="last"
                value={form.testator?.structuredName?.last || ""}
                onChange={(e) => onUpdate(["testator", "structuredName", "last"], e)}
            />

            <label htmlFor="dob">Testator's date of birth</label>
            <input
                id="dob"
                value={form.dob || ""}
                onChange={(e) => onUpdate(["dob"], e)}
                type="date"
            />

            <label htmlFor="testator-email">Testator's email</label>
            <input
                id="testator-email"
                value={form.testator?.email || ""}
                onChange={(e) => onUpdate(["testator", "email"], e)}
                type="email"
            />

            <label htmlFor="testator-phNo">Testator's phone number</label>
            <input
                id="testator-phNo"
                value={form.testator?.phNo || ""}
                onChange={(e)=>onUpdate(["testator", "phNo"], e)}
                type="tel"
                maxLength={12}
                pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
            />

            <label htmlFor="testator-address">Testator's address</label>
            <AddressCard
                id="testator-address"
                address={form.testator?.address || {}}
                path={["testator", "address"]}
                onUpdate={onUpdate}
            />
        </div>
    );
};

export default Testator;