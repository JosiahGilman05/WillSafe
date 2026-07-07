import { useEffect } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "../shared/hooks/useAuth";

const DocRoute = ({
  children,
}) => {
    const { user, refreshUser } = useAuth();
    
    useEffect(() => {
        refreshUser();
    }, []);

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (
        user.type === "attorney" &&
        !user.firm
    ) {
        return <Navigate to="../find-firm" />;
    }

    return children;
};

export default DocRoute;