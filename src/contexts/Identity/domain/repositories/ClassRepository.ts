import { Class } from "../entities/Class";

export interface ClassRepository {
  getAll(): Promise<Class[]>;
  getById(id: string): Promise<Class>;
  update(cls: Class): Promise<void>;
}
