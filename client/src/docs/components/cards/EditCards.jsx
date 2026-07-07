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