import { useEffect, useState } from "react";

import useMembership from "../hooks/useMemberhip";

import * as notifServices from
    "../../notifications/notification.client";

import NotificationCard from
    "../../notifications/NotificationCard";
import PendingModal
    from "../components/modals/PendingModal";
import RemoveModal
    from "../components/modals/RemoveModal";
import PendingCard
    from "../components/cards/PendingCard";
import ActiveAttyCard
    from "../components/cards/ActiveAttyCard";

const Personnel = () => {
    const [notifs, setNotifs] = useState([]);
    // boolean for conditionally rendering PendingModal
    const [inviting, setInviting] = useState(false);
    // boolean for conditionally rendering RemoveModal
    const [deactivating, setDeactivating] = useState(null);
    // a hook for accessing a user's local membership state
    const memberships = useMembership();

    const loadNotifs = async () => {
        const notifData = await notifServices.getActive([
            "membership.accepted",
            "membership.declined",
            "membership.left",
            "membership.requested",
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
                    <h3>Membership notifications:</h3>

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
                    <h3>Invitations to join your firm:</h3>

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

            {memberships.active.length > 0 &&
                <div>
                    <h3>Active memberships with this firm:</h3>

                    {memberships.active.map(membership => (
                        <ActiveAttyCard
                            key={membership._id}
                            membership={membership}
                            onRemove={() => 
                                setDeactivating(
                                    membership
                                )
                            }
                        />
                    ))}
                </div>
            }

            <button
                onClick={() => setInviting(true)}
            >
                Invite attorney
            </button>

            {inviting &&
                <PendingModal
                    onSend={memberships.send}
                    onClose={() => setInviting(false)}
                />
            }
            
            {deactivating && 
                <RemoveModal
                    membership={deactivating}
                    onConfirm={() =>
                        memberships.deactivate(
                            deactivating._id
                        )
                    }
                    onClose={() => setDeactivating(null)}
                />
            }
        </div>
    );  
};

export default Personnel;