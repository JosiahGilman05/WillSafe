import {
    Routes,
    Route,
    Outlet
} from "react-router-dom";

import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./notifications/Dashboard";
import WillSafe from "./docs/WillSafe";
import FindFirm from "./memberships/pages/FindFirm";
import Personnel from "./memberships/pages/Personnel";

import PublicLayout from "./shared/layouts/PublicLayout";
import AppLayout from "./shared/layouts/AppLayout";

import ProtectedRoute from "./shared/routes/ProtectedRoute";
import RestrictedRoute from "./shared/routes/RestrictedRoute";
import DocRoute from "./docs/DocRoute";

function App() {
    return (
        <Routes>
            {/* PUBLIC ROUTES */}
            <Route
                path="/"
                element={<PublicLayout />}
            >
                <Route
                    index
                    element={<p>Sorry! Coming soon.</p>}
                />
                <Route
                    path="login"
                    element={<Login />}
                />
                <Route
                    path="register"
                    element={<Register />}
                />
            </Route>

            {/* PROTECTED ROUTES */}
            <Route
                path="/app/"
                element={
                    <ProtectedRoute>
                        <AppLayout />
                    </ProtectedRoute>
                }
            >
                <Route 
                    index
                    element={<p>Oops</p>}
                />
                <Route
                    path="dashboard"
                    element={<Dashboard />}
                />
                <Route
                    path="will-safe"
                    element={
                        <DocRoute>
                            <WillSafe />
                        </DocRoute>
                    }
                />
                <Route
                    path="find-firm"
                    element={
                        <RestrictedRoute
                            denyBy="type"
                            allowedRoles={["attorney"]}
                        >
                            <FindFirm />
                        </RestrictedRoute>
                    }
                />
                <Route
                    path="personnel"
                    element={
                        <RestrictedRoute
                            denyBy="type"
                            allowedRoles={["firm"]}
                        >
                            <Personnel />
                        </RestrictedRoute>
                    }
                />
            </Route>
        </Routes>
    );
}

export default App