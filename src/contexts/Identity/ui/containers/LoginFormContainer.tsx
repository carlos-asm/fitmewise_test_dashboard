"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLoginController } from "../controllers/useLoginController";
import { LoginFormView } from "../components/LoginFormView";

export function LoginFormContainer() {
    const router = useRouter();
    const sp = useSearchParams();
    const onSuccess = () => {
        const redirectTo = sp.get("redirectTo") ?? "/profile";
        router.replace(redirectTo);
    };

    const { vm, actions } = useLoginController(onSuccess);
    return <LoginFormView vm={vm} actions={actions} />;
}
