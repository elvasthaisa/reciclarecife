'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { quizQuestions, type QuizDifficulty } from "@/data/quiz";

const BEST_SCORE_KEY = "reciclarecife:quiz-best-score";

const difficultyLabels: Record<QuizDifficulty, string> = {
  easy: "Fácil",
  medium: "Médio",
  hard: "Difícil",
};

const difficultyStyles: Record<QuizDifficulty, string> = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  hard: "bg-red-100 text-red-700",
};

function getResultMessage(score: number, total: number): string {
  const ratio = score / total;
  if (ratio === 1) return "Perfeito! Você é um mestre da reciclagem! 🏆";
  if (ratio >= 0.7) return "Muito bem! Você entende bem do assunto. 🌱";
  if (ratio >= 0.4) return "Você está no caminho certo, mas ainda pode aprender mais. 📚";
  return "Vale a pena revisar as dicas do ReciclaRecife e tentar de novo. 💪";
}

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  const total = quizQuestions.length;
  const question = quizQuestions[currentIndex];
  const isLast = currentIndex === total - 1;
  const isCorrect = selectedOption !== null && selectedOption === question.correctIndex;

  useEffect(() => {
    const stored = window.localStorage.getItem(BEST_SCORE_KEY);
    if (stored) setBestScore(parseInt(stored, 10));
  }, []);

  const handleSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (isLast) {
      const previousBest = bestScore ?? 0;
      if (score > previousBest) {
        window.localStorage.setItem(BEST_SCORE_KEY, String(score));
        setBestScore(score);
      }
      setFinished(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setFinished(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2F2F2] via-white to-[#E8F5E9]">
      {/* Header */}
      <header className="px-6 py-6 md:px-8">
        <div className="flex items-center justify-between">
          <BrandLogo />

          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm transition-all hover:shadow-md cursor-pointer"
          >
            <svg className="h-5 w-5 text-[#4F4F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium text-[#4F4F4F]">Voltar</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 md:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Page Title */}
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-4xl font-bold text-[#1a1a1a]">Quiz da Reciclagem</h2>
            <p className="text-lg text-[#4F4F4F]">
              Teste seus conhecimentos sobre descarte consciente
            </p>
            {bestScore !== null && (
              <p className="mt-2 text-sm text-[#6FCF97]">
                🏅 Sua melhor pontuação: {bestScore}/{total}
              </p>
            )}
          </div>

          {!finished ? (
            <div className="rounded-3xl bg-white p-6 shadow-md md:p-8">
              {/* Progress */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-sm text-[#4F4F4F]">
                  <span>
                    Pergunta {currentIndex + 1} de {total}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyStyles[question.difficulty]}`}>
                    {difficultyLabels[question.difficulty]}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#F2F2F2]">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-[#2ECC71] to-[#6FCF97] transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h3 className="mb-6 text-xl font-semibold text-[#1a1a1a]">{question.question}</h3>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedOption === index;
                  const isCorrectOption = index === question.correctIndex;

                  let optionStyle = "border-[#E5E7EB] bg-white hover:border-[#6FCF97] hover:bg-[#E8F5E9]";
                  if (selectedOption !== null) {
                    if (isCorrectOption) {
                      optionStyle = "border-[#2ECC71] bg-[#E8F5E9] text-[#1a1a1a]";
                    } else if (isSelected) {
                      optionStyle = "border-red-400 bg-red-50 text-[#1a1a1a]";
                    } else {
                      optionStyle = "border-[#E5E7EB] bg-white opacity-60";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleSelect(index)}
                      disabled={selectedOption !== null}
                      className={`w-full rounded-2xl border-2 px-5 py-3 text-left text-[#1a1a1a] transition-all duration-200 ${optionStyle} ${
                        selectedOption === null ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Feedback */}
              {selectedOption !== null && (
                <div
                  className={`mt-6 rounded-2xl p-4 ${
                    isCorrect ? "bg-[#E8F5E9] text-[#1a1a1a]" : "bg-red-50 text-[#1a1a1a]"
                  }`}
                >
                  <p className="mb-1 font-semibold">
                    {isCorrect ? "✅ Resposta correta!" : "❌ Não foi essa."}
                  </p>
                  <p className="text-sm text-[#4F4F4F]">{question.explanation}</p>
                </div>
              )}

              {/* Next button */}
              {selectedOption !== null && (
                <button
                  onClick={handleNext}
                  className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#2ECC71] to-[#6FCF97] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                >
                  {isLast ? "Ver resultado" : "Próxima pergunta"}
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-8 text-center shadow-md">
              <div className="mb-4 text-5xl">🎉</div>
              <h3 className="mb-2 text-2xl font-bold text-[#1a1a1a]">
                Você acertou {score} de {total}!
              </h3>
              <p className="mb-6 text-lg text-[#4F4F4F]">{getResultMessage(score, total)}</p>

              {bestScore !== null && (
                <p className="mb-6 text-sm text-[#6FCF97]">
                  🏅 Melhor pontuação registrada: {bestScore}/{total}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  onClick={restart}
                  className="rounded-full bg-linear-to-r from-[#2ECC71] to-[#6FCF97] px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  Refazer o quiz
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="rounded-full bg-white px-8 py-3 font-semibold text-[#4F4F4F] shadow-sm transition-all duration-300 hover:shadow-md"
                >
                  Voltar ao início
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
