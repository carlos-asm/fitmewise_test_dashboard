"use client";

import { useEffect, useState } from "react";
import { Class } from "../../domain/entities/Class";
import { ClassRepository } from "../../domain/repositories/ClassRepository";
import { MockClassRepository } from "../../infrastructure/repositories/ClassRepository.mock";

// Podrías inyectar otro repo aquí más adelante (ej: API real)
const repo: ClassRepository = new MockClassRepository();

export function useClasses() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchClasses() {
      try {
        const result = await repo.getAll();
        setClasses(result);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchClasses();
  }, []);

  return { classes, loading, error };
}
