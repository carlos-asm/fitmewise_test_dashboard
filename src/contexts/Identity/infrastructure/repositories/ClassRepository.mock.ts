import { Class } from "../../domain/entities/Class";
import { TimeRange } from "../../domain/value-objects/TimeRange";

const classes: Class[] = [
  new Class("1", "Yoga", new TimeRange("2025-10-04T20:00:00", "2025-10-04T21:00:00"), 10),
  new Class("2", "Pilates", new TimeRange("2025-10-04T20:00:00", "2025-10-04T21:00:00"), 10),
  new Class("3", "Funcional", new TimeRange("2025-10-05T08:00:00", "2025-10-05T09:00:00"), 12),
  new Class("4", "Spinning", new TimeRange("2025-10-05T18:00:00", "2025-10-05T19:00:00"), 15),
  new Class("5", "Crossfit", new TimeRange("2025-10-06T07:00:00", "2025-10-06T08:00:00"), 8),
  new Class("6", "Zumba", new TimeRange("2025-10-0619:00:00", "2025-10-06T20:00:00"), 20),
  new Class("7", "Boxeo", new TimeRange("2025-10-07T17:00:00", "2025-10-0718:00:00"), 10),
  new Class("8", "HIIT", new TimeRange("2025-10-07T20:00:00", "2025-10-07T21:00:00"), 10)
];

export class MockClassRepository {
  async getAll(): Promise<Class[]> {
    return classes;
  }

  async getById(id: string): Promise<Class> {
    const cls = classes.find(c => c.id === id);
    if (!cls) throw new Error("Clase no encontrada");
    return cls;
  }

  async update(cls: Class): Promise<void> {
    const index = classes.findIndex(c => c.id === cls.id);
    classes[index] = cls;
  }
}
