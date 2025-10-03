"use client";

import { useState, useTransition } from "react";
import { logoutAction } from "@/app/(identity)/actions";

export function useLogout() {
    const [error, setError] = useState<string | null>(null);
    const [pending, start] = useTransition();

    function logout(onSuccess?: () => void) {
        setError(null);
        start(async () => {
            try {
                await logoutAction();
                onSuccess?.();
            } catch (e) {
                setError((e as Error).message ?? "Error");
            }
        });
    }

    return { logout, pending, error };
}
