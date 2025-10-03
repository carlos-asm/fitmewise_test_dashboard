"use client";

import type { LoginProps } from "../types/login-form";

export function LoginFormView({ vm, actions }: LoginProps) {
    const { register, submit } = actions;
    const { pending, error, formState } = vm;

    return (
        <form onSubmit={submit} style={{ display: "grid", gap: 12, maxWidth: 320 }}>
            <h1>Login</h1>

            <input placeholder="email" {...register("email")} />
            {formState.errors.email && <small style={{ color: "crimson" }}>
                {formState.errors.email.message}
            </small>}

            <input type="password" placeholder="password" {...register("password")} />
            {formState.errors.password && <small style={{ color: "crimson" }}>
                {formState.errors.password.message}
            </small>}

            <button type="submit" disabled={pending}>Entrar</button>
            {error && <div style={{ color: "crimson" }}>{error}</div>}
        </form>
    );
}
