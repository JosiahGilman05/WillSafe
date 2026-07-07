import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import * as notifServices from
    "../notifications/notification.client";

import useAuth from "../shared/hooks/useAuth";

import NotificationCard from 
    "../notifications/NotificationCard";

const Dashboard = () => {
    const navigate = useNavigate();
    // a hook for accessing the user's auth state
    const { user, logout } = useAuth();
    // an object containing the user's 
    const [notifs, setNotifs] = useState({});

    const loadNotifs = async () => {
        const notifData = await notifServices.getActive();

        if (notifData) {
            setNotifs(
                notifData.reduce((accumulator, notif) => { 
                    (accumulator[notif.code.split(".")[0]] ??= []).push(notif);
                    return accumulator;
                }, {})
            );
        }
    };

    useEffect(() => loadNotifs, []);

    const handleRemove = (notifId) => {
        setNotifs(prev =>
            Object.entries(prev).reduce((next, [key, domain]) => {
                next[key] = domain.filter(notif =>
                    notif._id !== notifId
                )
                return next;
            }, {})
        );
    };

    const handleLogout = () => {
        try {
            logout();

            navigate("/");
        } catch (error) {
            console.log(error);

            alert("Logout failed");
        }
    };

    return (
        <div>
            <h1>Dashboard</h1>

            <p>
                Welcome, {user.displayName}
            </p>

            {notifs.membership &&
                <div>
                    <h3>Membership notifications:</h3>

                    {notifs.membership.map((notif) => (
                        <NotificationCard
                            key={notif._id}
                            notification={notif}
                            onRemove={handleRemove}
                        />
                    ))}
                </div>
            }

            <button
                onClick={handleLogout}
            >
                Logout
            </button>
        </div>
    );
};

export default Dashboard;