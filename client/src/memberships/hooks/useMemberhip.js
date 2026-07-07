import { useEffect, useState } from "react";

import useMembershipServices from "./useMembershipServices";

const useMembership = () => {
    // array of pending requests/invites to join atty/firm
    const [pending, setPending] = useState([]);
    // array of active memberships at firm
    const [active, setActive] = useState([]);
    // the firm associated with these memberships
    const [firm, setFirm] = useState(null);

    const membershipServices = useMembershipServices();

    // retrieve array of pending requests/invitations from server
    const loadPending = async () => {
        const data = await membershipServices.getPending();
        
        if (data) {
            setPending(data);
        }
    };

    // retrieve array of attorneys with access to firm's will safe
    const loadActive = async () => {
        const data = await membershipServices.getActiveAttys();

        if (data) {
            setActive(data);
        }
    };

    // retrieves the firm for form population
    const loadFirm = async () => {
        const data = membershipServices.getFirm();

        if (data) {
            setFirm(data);
        }
    };

    // load firm, active attorneys, and pending requests/invitations on mount
    useEffect(() => {
        loadFirm();
        loadPending();
        loadActive();
    }, []);

    // send a new request/invitation to join firm
    const send = async (email) => {
        const data = await membershipServices.createPending(
            email
        );
        
        if (data) {
            setPending(prev =>
                [data, ...prev]
            );
        }
    };

    // reject request and update "pending"
    const reject = async (pendingId) => {
        const data = await membershipServices.rejectPending(
            pendingId
        );

        if (data) {
            setPending(prev =>
                prev.filter(invite =>
                    invite._id !== data._id
                )
            );
        }
    };

    // cancel invitation and update "pending"
    const cancel = async (pendingId) => {
        const data = await membershipServices.cancelPending(
            pendingId
        );

        if (data) {
            setPending(prev =>
                prev.filter(invite =>
                    invite._id !== data._id
                )
            );
        }
    };

    // approve request/accept invitation to join firm and update active
    const activate = async (pendingId) => {
        const data = await membershipServices.activate(
            pendingId
        );

        if (data) {
            setPending(prev =>
                prev.filter(invite =>
                    invite._id !== data._id
                )
            );
            
            setActive(prev =>
                [data, ...prev]
            );
        }
    };

    // deactivate active attorney's membership with firm
    const deactivate = async (membershipId) => {
        const data = await membershipServices.deactivate(
            membershipId
        );

        if (data) {
            setActive(prev =>
                prev.filter(membership =>
                    membership._id !== data._id
                )
            );
        }
    };

    return {
        pending,
        active,
        firm,
        send,
        reject,
        cancel,
        activate,
        deactivate
    };
};

export default useMembership;