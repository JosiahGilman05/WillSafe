import { useEffect, useState } from "react";

import useMembership from
    "../../../memberships/hooks/useMemberhip";

import AddressCard from "../cards/AddressCard";
import AttyCard from "../cards/AttyCard";

const Firm = ({
    form,
    onUpdate,
    onAdd,
    onRemove
}) => {
    const memberships = useMembership();
    // a boolean for rendering the quick add box
    const [quickAdding, setQuickAdding] = useState(false);
    // an array of attorneys at the firm but not in the doc
    const [quickAdds, setQuickAdds] = useState([]);

    useEffect(() => {
        if (!form.attorneys) {
            setQuickAdds(memberships.active);
        } else {
            setQuickAdds(
                memberships.active.filter(membership =>
                    !form.attorneys.some(atty => 
                        atty.email === membership.atty.email
                    )
                )
            );
        }
    }, [form.attorneys, memberships.active]);

    return (
        <div>
            <h2>Firm information</h2>
            
            <label htmlFor="firm-name">Firm name</label>
            <input
                id="firm-name"
                value={form.firm?.displayName || ""}
                onChange={(e) => onUpdate(["firm", "displayName"], e)}
            />

            <label htmlFor="firm-email">Firm email</label>
            <input
                id="firm-email"
                value={form.firm?.email || ""}
                onChange={(e) => onUpdate(["firm", "email"], e)}
                type="email"
            />

            <label htmlFor="firm-phNo">Firm phone number</label>
            <input
                id="firm-phNo"
                value={form.firm?.phNo || ""}
                onChange={(e) => onUpdate(["firm", "phNo"], e)}
                type="tel"
                maxLength={12}
                pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
            />

            <label htmlFor="firm-address">Firm address</label>
            <AddressCard
                id="firm-address"
                address={form.firm?.address || {}}
                path={["firm", "address"]}
                onUpdate={onUpdate}
            />

            <h3>Attorneys</h3>

            {form.attorneys && form.attorneys.map((atty, index) => (
                <AttyCard
                    key={atty.email || `new_atty_${index}`}
                    atty={atty}
                    path={["attorneys", index]}
                    onUpdate={onUpdate}
                    onRemove={onRemove}
                />
            ))}

            {quickAdding &&
                <div>
                    <p>Quick add menu</p>
                    
                    {quickAdds.map((membership, index) => (
                        <div
                            key={membership._id}
                        >
                            <button
                                onClick={() =>
                                    onAdd(["attorneys"], membership.atty)
                                }
                            >+</button>
                            <p>{membership.atty.displayName}</p>
                            <p>{membership.atty.email}</p>
                        </div>
                    ))}

                    <button
                        onClick={() => setQuickAdding(false)}
                    >
                        Close
                    </button>
                </div>
            }

            {(quickAdds?.length > 0 && !quickAdding) &&
                <button
                    onClick={() => setQuickAdding(true)}
                >
                    Quick add
                </button>
            }

            <button
                onClick={() => onAdd(["attorneys"], {})}
            >Add blank</button>
        </div>
    );
};

export default Firm;