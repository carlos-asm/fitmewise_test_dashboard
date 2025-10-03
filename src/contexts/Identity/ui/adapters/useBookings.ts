"use client";
import { useState } from "react";
import { BookClassHandler } from "../../application/handlers/BookClassHandler";
import { CancelBookingHandler } from "../../application/handlers/CancelBookingHandler";
import { BookClassCommand } from "../../application/commands/BookingClassCommand";
import { CancelBookingCommand } from "../../application/commands/CancelBookingCommand";
import { Booking } from "../../domain/entities/Booking";

export function useBookings(userId: string) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function book(classId: string) {
    try {
      const handler = new BookClassHandler();
      const booking = await handler.execute(new BookClassCommand(userId, classId));
      setBookings([...bookings, booking]);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError(String(e));
      }
    }
  }

  async function cancel(bookingId: string) {
    try {
      const handler = new CancelBookingHandler();
      await handler.execute(new CancelBookingCommand(bookingId, userId));
      setBookings(
        bookings.map(b => {
            if (b.id === bookingId) {
            b.cancel(new Date());
            }
            return b;
        })
        );
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError(String(e));
      }
    }
  }

  return { bookings, book, cancel, error };
}
