import { TimeRange } from "../value-objects/TimeRange";

export type BookingStatus = "Confirmed" | "Cancelled";

export class Booking {
  constructor(
    public id: string,
    public userId: string,
    public classId: string,
    public status: BookingStatus = "Confirmed",
    public createdAt: TimeRange
  ) {}

  cancel(currentDate: Date): void {
    const twoHoursBefore = new Date(this.createdAt.start.getTime() - 2 * 60 * 60 * 1000);
    console.log(twoHoursBefore, currentDate);
    if (currentDate > twoHoursBefore) throw new Error("No se puede cancelar con menos de 2 horas de anticipación");
    this.status = "Cancelled";
  }
}
