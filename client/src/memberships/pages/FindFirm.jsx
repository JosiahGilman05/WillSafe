import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import useMembership from "../hooks/useMemberhip";

import * as notifServices from
    "../../notifications/notification.client";

import NotificationCard from
    "../../notifications/NotificationCard";
import PendingModal 
    from "../components/modals/PendingModal";
import PendingCard 
    from "../components/cards/PendingCard";

const FindFirm = () => {
    const navigate = useNavigate();
    // an object storing notifications in array props
    const [notifs, setNotifs] = useState([]);
    // boolean for conditionally rendering PendingModal
    const [requesting, setRequesting] = useState(false);
    // a hook for accessing a user's membership state
    const memberships = useMembership();

    const loadNotifs = async () => {
        const notifData = await notifServices.getActive([
            "membership.invited",
            "membership.rejected"
        ]);

        if (notifData) {
            setNotifs(notifData);
        }
    };

    useEffect(() => loadNotifs, []);

    const handleRemove = (notifId) => {
        setNotifs(prev =>
            prev.filter(notif =>
                notif._id !== notifId
            )
        );
    };

    return (
        <div>
            {notifs.length > 0 &&
                <div>
                    <h3>Notifications:</h3>

                    {notifs.map((notif) => (
                        <NotificationCard
                            key={notif._id}
                            notification={notif}
                            onRemove={handleRemove}
                        />
                    ))}
                </div>
            }

            {memberships.pending.length > 0 &&
                <div>
                    <h3>Pending requests to join firms:</h3>
                
                    {memberships.pending.map(invite => (
                        <PendingCard
                            key={invite._id}
                            pending={invite}
                            onCancel={() => 
                                memberships.cancel(
                                    invite._id
                                )
                            }
                        />
                    ))}
                </div>
            }

            <button
                onClick={() => setRequesting(true)}
            >
                Find a firm
            </button>

            {requesting &&
                <PendingModal
                    onSend={memberships.send}
                    onClose={() => setRequesting(false)}
                />
            }
        </div>
    );
};

export default FindFirm;