const AddressCard = ({
    address,
    path,
    onUpdate
}) => {

    return (
        <div>
            <label>
                Street
                <input
                name="street"
                value={address.street || ""}
                onChange={(e) => onUpdate([...path, "street"], e)}
            />
            </label>

            <label>
                City
                <input
                    name="city"
                    value={address.city || ""}
                    onChange={(e) => onUpdate([...path, "city"], e)}
                />
            </label>
            
            <label>
                State
                <input
                    name="state"
                    value={address.state || ""}
                    onChange={(e) => onUpdate([...path, "state"], e)}
                />
            </label>
            
            <label>
                Zip
                <input
                    name="zip"
                    value={address.zip || ""}
                    onChange={(e) => onUpdate([...path, "zip"], e)}
                />
            </label>
        </div>
    );
};

export default AddressCard;