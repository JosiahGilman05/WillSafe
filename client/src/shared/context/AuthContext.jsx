import {
    createContext,
    useEffect,
    useState,
} from "react";

import { getUser } from "../../auth/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const [token, setToken] = useState(null);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedUser =
            localStorage.getItem("user");

        const storedToken =
            localStorage.getItem("token");

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        if (storedToken) {
            setToken(storedToken);
        }

        setIsLoading(false);
    }, []);

    const login = (userData, jwtToken) => {
        localStorage.setItem(
            "token",
            jwtToken
        );

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setUser(userData);

        setToken(jwtToken)
    };

    const logout = () => {
        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setUser(null);

        setToken(null);
    };

    const refreshUser = async () => {
        const res = await getUser();

        if (res.data) {
            localStorage.setItem(
                "user",
                JSON.stringify(res.data)
            );

            setUser(res.data);
        }
    };

    if (isLoading) {
        return <p>Loading...</p>
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                refreshUser,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};