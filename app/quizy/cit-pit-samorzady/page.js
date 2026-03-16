"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Nav from "../../../components/Nav";
import { citPitQuiz } from "../../../data/citPitQuiz";

function normalizeRate(value) {
  return value.replace("%", "").trim().replace(",", ".");
}

function areRatesEqual(userValue, expectedValue) {
  const user = Number(normalizeRate(userValue));
  const expected = Number(normalizeRate(expectedValue));
  if (Number.isNaN(user) || Number.isNaN(expected)) {
    return false;
  }
  return Math.abs(user - expected) < 0.0001;
}

export default function CitPitSamorzadyPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = citPitQuiz.questions.length;
  const answeredCount = citPitQuiz.questions.filter((question) => {
    const row = answers[question.id] || {};
    return (row.pit || "").trim() && (row.cit || "").trim();
  }).length;

  const score = useMemo(() => {
    return citPitQuiz.questions.reduce((acc, question) => {
      const row = answers[question.id] || {};
      const pitCorrect = areRatesEqual(row.pit || "", question.pit);
      const citCorrect = areRatesEqual(row.cit || "", question.cit);
      return pitCorrect && citCorrect ? acc + 1 : acc;
    }, 0);
  }, [answers]);

  function updateAnswer(questionId, field, value) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { ...(prev[questionId] || {}), [field]: value }
    }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="page">
      <div className="container">
        <Nav />

        <h1 className="title">{citPitQuiz.title}</h1>
        <p className="subtitle">{citPitQuiz.description}</p>

        <p className="quiz-progress">
          Odpowiedziano: {answeredCount}/{totalQuestions}
        </p>

        <section className="quiz-list">
          {citPitQuiz.questions.map((question, index) => {
            const row = answers[question.id] || {};
            const pitCorrect = areRatesEqual(row.pit || "", question.pit);
            const citCorrect = areRatesEqual(row.cit || "", question.cit);
            const rowCorrect = pitCorrect && citCorrect;

            return (
              <article
                key={question.id}
                className={`quiz-card${submitted ? (rowCorrect ? " open-correct" : " open-wrong") : ""}`}
              >
                <h2>
                  {index + 1}. {question.jednostka}
                </h2>

                <div className="tax-input-grid">
                  <label className="tax-input-row">
                    <span>PIT</span>
                    <input
                      type="text"
                      className="open-answer-input"
                      placeholder="np. 1,0%"
                      value={row.pit || ""}
                      onChange={(event) => updateAnswer(question.id, "pit", event.target.value)}
                    />
                  </label>

                  <label className="tax-input-row">
                    <span>CIT</span>
                    <input
                      type="text"
                      className="open-answer-input"
                      placeholder="np. 1,0%"
                      value={row.cit || ""}
                      onChange={(event) => updateAnswer(question.id, "cit", event.target.value)}
                    />
                  </label>
                </div>

                {submitted && !rowCorrect ? (
                  <p className="quiz-explanation">
                    Poprawne wartości: PIT {question.pit}, CIT {question.cit}
                  </p>
                ) : null}
              </article>
            );
          })}
        </section>

        <div className="quiz-actions">
          <button type="button" className="quiz-button" onClick={() => setSubmitted(true)}>
            Sprawdź wynik
          </button>
          <button type="button" className="quiz-button" onClick={resetQuiz}>
            Wyczyść odpowiedzi
          </button>
        </div>

        {submitted ? (
          <p className="quiz-score">
            Wynik: {score}/{totalQuestions}
          </p>
        ) : null}

        <Link href="/quizy" className="back">
          Powrót do quizów
        </Link>
      </div>
    </main>
  );
}
