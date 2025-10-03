import React from "react";
import { Class } from "../../domain/entities/Class";
import { Booking } from "../../domain/entities/Booking";

interface Props {
  cls: Class;
  userId: string;
  booking?: Booking;
  onBook: (classId: string) => void;
  onCancel: (bookingId: string) => void;
}

export const ClassCardView: React.FC<Props> = ({ cls, userId, booking, onBook, onCancel }) => {
  const status = booking
    ? booking.status === "Confirmed"
      ? "Tu reserva confirmada"
      : "Cancelada"
    : cls.isAvailable()
    ? "Disponible"
    : "Completa";

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "0.5rem" }}>
      <h3>{cls.name}</h3>
      <p>
        {cls.schedule.start.toLocaleDateString()} {cls.schedule.start.toLocaleTimeString()} -
         {cls.schedule.end.toLocaleTimeString()}
      </p>
      <p>Estado: {status}</p>
      <p>Capacidad: {cls.bookedCount}/{cls.capacity}</p>

      {!booking && cls.isAvailable() && (
        <button onClick={() => onBook(cls.id)}>Reservar</button>
      )}

      {booking && booking.status === "Confirmed" && (
        <button onClick={() => onCancel(booking.id)}>Cancelar</button>
      )}
    </div>
  );
};
