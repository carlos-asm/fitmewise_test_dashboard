import { Suspense } from "react";
import { LoginFormContainer } from "@/contexts/Identity/ui/containers/LoginFormContainer";

export default function Page() {
    return (
    <Suspense fallback={<div>Cargando...</div>}>
      <LoginFormContainer />
    </Suspense>
  );
}
