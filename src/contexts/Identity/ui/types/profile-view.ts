import type { UserView } from "@/contexts/Identity/application/contracts/auth.view";

export type ProfileViewModel = {
    user: UserView | null;
    pending: boolean;
    error: string | null;
    logoutPending: boolean;
    logoutError: string | null;
};

export type ProfileActions = {
    logout: () => void;
};

export type ProfileProps = {
    vm: ProfileViewModel;
    actions: ProfileActions;
};
