export class TimeRange {
  readonly start: Date;
  readonly end: Date;

  constructor(start: Date | string, end: Date | string) {
    const startDate = typeof start === "string" ? new Date(start) : start;
    const endDate = typeof end === "string" ? new Date(end) : end;

    if (endDate <= startDate) {
      throw new Error("El rango de tiempo no es válido: end debe ser mayor que start.");
    }

    this.start = startDate;
    this.end = endDate;
  }

  overlaps(other: TimeRange): boolean {
    return this.start < other.end && other.start < this.end;
  }

  durationInMinutes(): number {
    return (this.end.getTime() - this.start.getTime()) / (1000 * 60);
  }

  isBefore(hours: number, reference: Date): boolean {
    const diff = (this.start.getTime() - reference.getTime()) / (1000 * 60 * 60);
    return diff >= hours;
  }
}
