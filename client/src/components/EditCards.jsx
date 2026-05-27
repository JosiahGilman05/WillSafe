import "./EditCards.css";

export const StringMap = ({arr, path, onUpdate, onAdd, onRemove, ...props}) => {
    const type = props.type || "string";
    return (
        <div>
            {arr.map((item, index) => (
                <div key={index}>
                    <input
                        value={item}
                        onChange={(e) => onUpdate([path, index], e)}
                        {...props}
                    />
                    <button onClick={() => onRemove(path, index)}>X</button>
                </div>
            ))}
            <button onClick={() => onAdd(path, type)}>+</button>
        </div>
    );
};

export const AddressCard = ({address, path, onUpdate}) => {
    return (
        <div>
            <input
                name="street"
                value={address.street || ""}
                onChange={(e) => onUpdate([path, "street"], e)}
            />
            <input
                name="city"
                value={address.city || ""}
                onChange={(e) => onUpdate([path, "city"], e)}
            />
            <input
                name="state"
                value={address.state || ""}
                onChange={(e) => onUpdate([path, "state"], e)}
            />
            <input
                name="zip"
                value={address.zip || ""}
                onChange={(e) => onUpdate([path, "zip"], e)}
            />
        </div>
    );
};

export const AddressMap = ({arr, path, onUpdate, onAdd, onRemove}) => {
    return (
        <div>
            <button onClick={() => onAdd(path, "address")}>+</button>
            {arr.map((address, index) => (
                <div>
                    <AddressCard
                        address={address}
                        path={[path, index]}
                        onUpdate={onUpdate}
                    />
                    <button onClick={onRemove}>X</button>
                </div>
            ))}
        </div>
    );
};