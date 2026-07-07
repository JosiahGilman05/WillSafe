import useAuth from "../../shared/hooks/useAuth";

import * as firmApi from "../api/firm.api";

// get invitations and requests to join this firm
export const getPending = async () => {
    const result = await firmApi.getPending();

    return result.data;
};

// send an invitation to an attorney to join this firm
export const createPending = async (email) => {
    const result = await firmApi.createPending(
        email
    );
    
    return result.data;
};

// cancel invitation to join this firm
export const cancelPending = async (pendingId) => {
    const result = await firmApi.cancelPending(
        pendingId
    );
    
    return result.data;
};

// reject request to join this firm
export const rejectPending = async (pendingId) => {
    const result = await firmApi.rejectPending(
        pendingId
    );
    
    return result.data;
};

// approve an attorney's request to join this firm
export const activate = async (inviteId) => {
    const result = await firmApi.updatePending(
        inviteId
    );
    
    return result.data;
};

// find attorneys at this firm for form population
export const getActiveAttys = async () => {
    const result = await firmApi.getActive();

    return result.data;
};

// remove attorney from this firm
export const deactivate = async (membershipId) => {
    const result = await firmApi.updateActive(
        membershipId
    );
    
    return result.data;
};

// return this firm for form population, not auth
export const getFirm = async () => {
    return localStorage.user;
};