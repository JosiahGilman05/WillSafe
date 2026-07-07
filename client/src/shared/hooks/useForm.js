import { useState } from "react";
import { produce } from "immer";
// a hook for dynamic form manipulation for will safe and search
const useForm = (initialData) => {
    const [data, setData] = useState(initialData);

    const updateField = (path, e) => {
        try {
            setData(prev =>
                produce(prev, draft => {
                    let current = draft;

                    for (let i=0; i < path.length - 1; i++) {
                        if (current[path[i]] === undefined) {
                            current[path[i]] =
                            typeof path[i+1] === "number" ? [] : {};
                        }

                        current = current[path[i]];
                    }
                    if (!e.target.value) {
                        delete current[path[path.length-1]];
                    } else {
                        current[path[path.length - 1]] = e.target.value;
                    }
                })
            );
        } catch (error) {
            console.log(error);
        }
    };

    const arrayAdd = (path, value) => {
        try {
            setData(prev => 
                produce(prev, draft => {
                    let current = draft;

                    for (let i=0; i < path.length; i++) {
                        if (current[path[i]] === undefined) {
                            current[path[i]] =
                            (
                                typeof path[i+1] === "number" ||
                                i === path.length - 1
                            )
                                ? []
                                : {};
                        }
                        current = current[path[i]];
                    }

                    current.push(value);
                })
            );
        } catch (error) {
            console.log(error);
        }
    };

    const arrayRemove = (path) => {
        try {
            setData(prev => 
                produce(prev, draft => {
                    let current = draft;

                    for (let i=0; i < path.length-1; i++) {
                        current = current[path[i]];
                    }

                    current.splice(path[path.length-1], 1);
                })
            );
        } catch (error) {
            console.log(error);
        }
    };
    return {
        data,
        updateField,
        arrayAdd,
        arrayRemove
    };
};

export default useForm;