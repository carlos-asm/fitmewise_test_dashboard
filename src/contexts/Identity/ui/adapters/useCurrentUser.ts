"use client";

import { useEffect, useState, useTransition } from "react";
import { getCurrentUserAction } from "@/app/(identity)/actions";
import type { UserView } from "@/contexts/Identity/application/contracts/auth.view";

export function useCurrentUser() {
    const [data, setData] = useState<UserView | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [pending, start] = useTransition();

    useEffect(() => {
        start(async () => {
            try {
                const u = await getCurrentUserAction();
                setData(u);
            } catch (e) {
                setError((e as Error).message ?? "Error");
            }
        });
    }, []);

    return { data, pending, error };
}
