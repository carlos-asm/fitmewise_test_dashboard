"use client";

import { useClasses } from "@/contexts/Identity/ui/adapters/useClasses";
import { useBookings } from "@/contexts/Identity/ui/adapters/useBookings";
import { ClassCardView } from "@/contexts/Identity/ui/components/ClassCardView";
import { useCurrentUser } from "@/contexts/Identity/ui/adapters/useCurrentUser";
import { useRouter } from "next/navigation";

export default function ClassesPage() {
  const { data, pending, error: userError } = useCurrentUser();
  const router = useRouter();
  const { classes, loading } = useClasses();
  const { bookings, book, cancel, error } = useBookings(data?.id ?? "");

  if (pending || loading) return <main style={{ padding: "2rem" }}>Cargando clases...</main>;

  if (userError === "Unauthenticated" || !data) {
    if (typeof window !== "undefined") router.replace("/login");
    return <main style={{ padding: "2rem" }}>No autorizado. Redirigiendo...</main>;
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Gestión de Clases</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {classes.map((cls) => {
        const booking = bookings.find(b => b.classId === cls.id && b.status === "Confirmed");
        return (
          <ClassCardView
            key={cls.id}
            cls={cls}
            userId={data.id}
            booking={booking}
            onBook={book}
            onCancel={cancel}
          />
        );
      })}
    </main>
  );
}
