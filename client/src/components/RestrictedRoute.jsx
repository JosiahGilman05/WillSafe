import { navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const RestrictedRoute = ({
    children,
    denyBy,
    allowedRoles,
}) => {
    const { user } = useAught();

    if (!user) {
        return <Navigate to="/" />;
    }

    if (
        !allowedRoles.includes(user[denyBy])
    ) {
        return <Navigate to="/unauthorized" />;
    }

    return children;
};

export default RestrictedRoute;