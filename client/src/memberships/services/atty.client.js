import useAuth from "../../shared/hooks/useAuth";

import * as attyApi from "../api/atty.api";

// get attorney's requests and invitations to join firms
export const getPending = async () => {
    const result = await attyApi.getPending();

    return result.data;
};

// send request to join a firm
export const createPending = async (email) => {
    const result = await attyApi.createPending(
        email
    );
    
    return result.data;
};

// cancel a request to join a firm
export const cancelPending = async (pendingId) => {
    const result = await attyApi.cancelPending(
        pendingId
    );
    
    return result.data;
};

// reject an invitation to join a firm
export const rejectPending = async (pendingId) => {
    const result = await attyApi.rejectPending(
        pendingId
    );
    
    return result.data;
};

// accept an invitation to join a firm
export const activate = async (inviteId) => {
    const result = await attyApi.updatePending(
        inviteId
    );
    
    return result.data;
};

// find other attorney's at user's firm for form population
export const getActiveAttys = async () => {
    const result = await attyApi.getActive();

    return result.data;
};

// update membership to "deactivated" when attorney leaves their firm
export const deactivate = async (membershipId) => {
    const result = await attyApi.updateActive();
    
    return result.data;
};

// for automatic form population purposes, not restricting access
export const getFirm = () => {
    return localStorage.user.firm;
};