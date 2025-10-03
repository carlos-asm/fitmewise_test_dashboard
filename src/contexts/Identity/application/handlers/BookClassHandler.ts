import { BookClassCommand } from "../commands/BookingClassCommand";
import { MockClassRepository } from "../../infrastructure/repositories/ClassRepository.mock";
import { MockBookingRepository } from "../../infrastructure/repositories/BookingRepository.mock";
import { Booking } from "../../domain/entities/Booking";

export class BookClassHandler {
    private classRepo = new MockClassRepository();
  async execute(command: BookClassCommand): Promise<Booking> {
    const cls = await this.classRepo.getById(command.classId);
    const existingBookings = await MockBookingRepository.getByUser(command.userId);

    if (existingBookings.some(b => b.createdAt.overlaps(cls.schedule))) {
      throw new Error("Ya tienes una reserva en ese horario");
    }

    if (!cls.isAvailable()) {
      throw new Error("Clase completa");
    }

    cls.book();
    await this.classRepo.update(cls);

    const booking = new Booking(
      crypto.randomUUID(),
      command.userId,
      command.classId,
      'Confirmed',
      cls.schedule
    );

    await MockBookingRepository.save(booking);
    return booking;
  }
}
