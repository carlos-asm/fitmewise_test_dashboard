import { Booking } from "../../domain/entities/Booking";

let bookings: Booking[] = [];

export const MockBookingRepository = {
  async getByUser(userId: string): Promise<Booking[]> {
    return bookings.filter(b => b.userId === userId && b.status === "Confirmed");
  },

  async getByClass(classId: string): Promise<Booking[]> {
    return bookings.filter(b => b.classId === classId);
  },

  async save(booking: Booking): Promise<void> {
    bookings.push(booking);
  },

  async update(booking: Booking): Promise<void> {
    bookings = bookings.map(b => (b.id === booking.id ? booking : b));
  },

  async clear(): Promise<void> {
    bookings = [];
  }
};
