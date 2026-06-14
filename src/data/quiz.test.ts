import { describe, it, expect } from "@jest/globals";
import { quizQuestions } from "./quiz";

describe("quizQuestions", () => {
  it("possui 10 perguntas", () => {
    expect(quizQuestions).toHaveLength(10);
  });

  it("possui 4 fáceis, 4 médias e 2 difíceis", () => {
    const counts = quizQuestions.reduce(
      (acc, question) => {
        acc[question.difficulty] += 1;
        return acc;
      },
      { easy: 0, medium: 0, hard: 0 }
    );

    expect(counts).toEqual({ easy: 4, medium: 4, hard: 2 });
  });

  it("cada pergunta tem 4 opções e um índice correto válido", () => {
    quizQuestions.forEach((question) => {
      expect(question.options).toHaveLength(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
      expect(question.question.length).toBeGreaterThan(0);
      expect(question.explanation.length).toBeGreaterThan(0);
    });
  });
});
