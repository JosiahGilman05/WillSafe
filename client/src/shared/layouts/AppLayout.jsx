import { Outlet, Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const AppLayout = () => {
    const { user } = useAuth();

    return (
        <div>
            <nav>
                <Link to="dashboard">
                    Dashboard
                </Link>

                {" | "}

                <Link to="will-safe?page=1&limit=5">
                    Will Safe
                </Link>

                

                {user.type === "firm" && 
                    <Link to="personnel">
                        {" | Personnel"}
                    </Link>
                }
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;