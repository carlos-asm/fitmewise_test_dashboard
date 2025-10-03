"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, type LoginInputVM } from "@/contexts/Identity/application/contracts/auth.schemas";
import { useLogin } from "../adapters/useLogin";

export function useLoginController(onSuccess?: () => void) {
    const form = useForm<LoginInputVM>({
        resolver: zodResolver(LoginSchema),
        defaultValues: { email: "user@example.com", password: "Passw0rd!" },
        mode: "onSubmit",
    });

    const { login } = useLogin();
    const [error, setError] = useState<string | null>(null);
    const [pending, start] = useTransition();

    const submit = form.handleSubmit(({ email, password }) => {
        setError(null);
        start(async () => {
            try { await login(email, password, onSuccess); }
            catch (e) { setError((e as Error).message ?? "Error"); }
        });
    });

    const vm = { pending, error, formState: form.formState }; // lo mínimo que la vista podría querer
    const actions = { submit, register: form.register };

    return { vm, actions };
}
