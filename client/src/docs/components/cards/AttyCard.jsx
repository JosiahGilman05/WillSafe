const AttyCard = ({
    atty,
    path,
    onUpdate,
    onRemove
}) => {

    return (
        <div>
            <label>
                Name
                <input
                    id="atty-first"
                    placeholder="First"
                    value={atty.structuredName?.first || ""}
                    onChange={(e) => 
                        onUpdate([...path, "structuredName", "first"], e)
                    }
                />
                <input
                    id="atty-last"
                    placeholder="Last"
                    value={atty.structuredName?.last || ""}
                    onChange={(e) => 
                        onUpdate([...path, "structuredName", "last"], e)
                    }
                />
            </label>

            <label>
                Email
                <input
                    id="atty-email"
                    value={atty.email || ""}
                    onChange={(e) => onUpdate([...path, "email"], e)}
                    type="email"
                />
            </label>
            
            <label>
                Phone number
                <input
                    id="atty-phNo"
                    value={atty.phNo || ""}
                    onChange={(e) => onUpdate([...path, "phNo"], e)}
                    type="tel"
                    maxLength={12}
                    pattern={"[0-9]{3}-[0-9]{3}-[0-9]{4}"}
                />    
            </label>
            <button onClick={() => onRemove(path)}>X</button>
        </div>
    );
};

export default AttyCard;