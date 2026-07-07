import { useEffect } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const RestrictedRoute = ({
    children,
    denyBy,
    allowedRoles,
}) => {
    const { user, refreshUser } = useAuth();

    useEffect(() => {
        refreshUser();
    }, []);
    
    if (!user) {
        return <Navigate to="/login" />;
    } 
    
    if (
        !allowedRoles.includes(user[denyBy])
    ) {
        return <Navigate to="/unauthorized" />;
    }

    return children;
};

export default RestrictedRoute;