import { CancelBookingCommand } from "../commands/CancelBookingCommand";
import { MockBookingRepository } from "../../infrastructure/repositories/BookingRepository.mock";
import { MockClassRepository } from "../../infrastructure/repositories/ClassRepository.mock";

export class CancelBookingHandler {
  private classRepo = new MockClassRepository();
  async execute(command: CancelBookingCommand): Promise<void> {
    const bookings = await MockBookingRepository.getByUser(command.userId);
    const booking = bookings.find(b => b.id === command.bookingId);

    if (!booking) throw new Error("Reserva no encontrada");

    booking.cancel(new Date());
    await MockBookingRepository.update(booking);

    const cls = await this.classRepo.getById(booking.classId);
    cls.cancel();
    await this.classRepo.update(cls);
  }
}
