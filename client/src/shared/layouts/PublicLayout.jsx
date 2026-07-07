import { Outlet, Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const PublicLayout = () => {
    return (
        <div>
            <nav>
                <Link>
                    Eng
                </Link>
                
                {" | "}

                <Link>
                    Support
                </Link>

                {" | "}

                <Link to="login">
                    Login
                </Link>

                {" | "}

                <Link to="register">
                    Register
                </Link>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default PublicLayout;