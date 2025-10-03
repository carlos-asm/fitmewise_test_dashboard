"use client";

import { useTransition, useState } from "react";
import { loginAction } from "@/app/(identity)/actions";

export function useLogin() {
    const [error, setError] = useState<string | null>(null);
    const [pending, start] = useTransition();

    function login(email: string, password: string, onSuccess?: () => void) {
        setError(null);
        start(async () => {
            try { await loginAction({ email, password }); onSuccess?.(); }
            catch (e) { setError((e as Error).message ?? "Error"); }
        });
    }
    return { login, pending, error };
}
