import { Subject } from "../types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Fundamental concepts of computing, problem solving, algorithms, and programming using an imperative language.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description:
      "Techniques of integration, sequences and series, parametric equations, and polar coordinates with applications.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    code: "BIO150",
    name: "Principles of Biology",
    department: "Biology",
    description:
      "Overview of cellular biology, genetics, evolution, and ecology for students pursuing life sciences.",
    createdAt: new Date().toISOString(),
  },
];
