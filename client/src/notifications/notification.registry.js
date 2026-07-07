import * as notifServices from "../notifications/notification.client";
import * as attyServices from "../memberships/services/atty.client";
import * as firmServices from "../memberships/services/firm.client";

import * as MembershipCards from
    "../memberships/components/notifications";

export const notificationRegistry = {
    "membership.accepted": {
        Card: MembershipCards.AcceptedCard,
        services: {
            onResolve: notifServices.resolve
        }
    },
    "membership.approved": {
        Card: MembershipCards.ApprovedCard,
        services: {
            onResolve: notifServices.resolve 
        }
    },
    "membership.declined": {
        Card: MembershipCards.DeclinedCard,
        services: {
            onResolve: notifServices.resolve
        }
    },
    "membership.invited": {
        Card: MembershipCards.InvitedCard,
        services: {
            onAccept: attyServices.activate,
            onDecline: attyServices.rejectPending
        }
    },
    "membership.left": {
        Card: MembershipCards.LeftCard,
        services: {
            onResolve: notifServices.resolve
        }
    },
    "membership.rejected": {
        Card: MembershipCards.RejectedCard,
        services: {
            onResolve: notifServices.resolve
        }
    },
    "membership.removed": {
        Card: MembershipCards.RemovedCard,
        services: {
            onResolve: notifServices.resolve
        }
    },
    "membership.requested": {
        Card: MembershipCards.RequestedCard,
        services: {
            onApprove: firmServices.activate,
            onReject: firmServices.rejectPending
        }
    }
};