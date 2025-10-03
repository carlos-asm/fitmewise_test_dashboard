"use client";

import { useRouter } from "next/navigation";
import type { ProfileProps } from "../types/profile-view";

export function ProfileView({ vm, actions }: ProfileProps) {
    const router = useRouter();
    if (vm.pending) return <div>Loading...</div>;
    if (vm.error) return <div style={{ color: "crimson" }}>{vm.error}</div>;

    return (
        <div style={{ display: "grid", gap: 12 }}>
            <h1>Perfil</h1>
            <pre>{JSON.stringify(vm.user, null, 2)}</pre>
            <button onClick={() => router.push("/classes")} disabled={vm.logoutPending}>
                Class
            </button>
            <button onClick={actions.logout} disabled={vm.logoutPending}>
                Salir
            </button>
            {vm.logoutError && <div style={{ color: "crimson" }}>{vm.logoutError}</div>}
        </div>
    );
}
