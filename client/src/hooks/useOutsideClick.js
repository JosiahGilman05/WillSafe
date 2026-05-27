import { useEffect } from "react";

const useOutsideClick = (ref, callback) => {
    useEffect(() => {
        const handleClick = (event) => {
            // Ignore if clicking ref or its descendent
            if (
                ref.current &&
                !ref.current.contains(event.target)
            ) {
                callback()
            }
        };

        document.addEventListener(
            "mousedown",
            handleClick
        );
        document.addEventListener(
            "touchstart",
            handleClick
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClick
            );
            document.removeEventListener(
                "touchstart",
                handleClick
            );
        };
    }, [ref, callback]);
};

export default useOutsideClick;