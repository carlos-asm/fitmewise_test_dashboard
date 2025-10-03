import type { UseFormRegister, FormState } from "react-hook-form";
import type { LoginInputVM } from "@/contexts/Identity/application/contracts/auth.schemas";

export type LoginVM = {
    pending: boolean;
    error: string | null;
    formState: FormState<LoginInputVM>;
};

export type LoginActions = {
    submit: (e?: React.BaseSyntheticEvent) => void;
    register: UseFormRegister<LoginInputVM>;
};

export type LoginProps = { vm: LoginVM; actions: LoginActions };
