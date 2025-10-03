import { TimeRange } from "../value-objects/TimeRange";

export class Class {
  constructor(
    public id: string,
    public name: string,
    public schedule: TimeRange,
    public capacity: number,
    public bookedCount: number = 0
  ) {}

  isAvailable(): boolean {
    return this.bookedCount < this.capacity;
  }

  book(): void {
    if (!this.isAvailable()) throw new Error("Clase completa");
    this.bookedCount += 1;
  }

  cancel(): void {
    if (this.bookedCount > 0) this.bookedCount -= 1;
  }
}
