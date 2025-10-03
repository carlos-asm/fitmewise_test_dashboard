import { useState, useEffect } from "react";
import { MockClassRepository } from "../../infrastructure/repositories/ClassRepository.mock";
import { Class } from "../../domain/entities/Class";

export const useClassList = () => {
  const [classes, setClasses] = useState<Class[]>([]);
  const repo = new MockClassRepository();

  useEffect(() => {
    repo.getAll().then(setClasses);
  }, []);

  return { classes };
};
