import useAuth from "../../shared/hooks/useAuth";

import * as attyServices from 
    "../../memberships/services/atty.client";
import * as firmServices from 
    "../../memberships/services/firm.client";

const useMembershipServices = () => {
    const { user } = useAuth();

    switch (user.type) {
        case "attorney": 
            return attyServices;
        case "firm":
            return firmServices;
    }
};

export default useMembershipServices;