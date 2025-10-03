"use client";

import { useRouter } from "next/navigation";
import { useCurrentUser } from "../adapters/useCurrentUser";
import { useLogout } from "../adapters/useLogout";
import { ProfileView } from "../components/ProfileView";

export function ProfileContainer() {
    const { data, pending, error } = useCurrentUser();
    const { logout, pending: logoutPending, error: logoutError } = useLogout();
    const router = useRouter();

    const vm = {
        user: data,
        pending,
        error,
        logoutPending,
        logoutError,
    };

    const actions = {
        logout: () => logout(() => router.replace("/login")),
    };

    return <ProfileView vm={vm} actions={actions} />;
}
