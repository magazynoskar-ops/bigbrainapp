"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Nav from "../../../components/Nav";
import { imionaNazwiskaQuiz } from "../../../data/imionaNazwiskaQuiz";

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isOpenAnswerCorrect(userAnswer, expectedAnswer) {
  const userWords = normalizeText(userAnswer).split(" ").filter(Boolean);
  const expectedWords = normalizeText(expectedAnswer).split(" ").filter(Boolean);

  if (userWords.length === 0) {
    return false;
  }

  return expectedWords.every((word) => userWords.includes(word));
}

export default function ImionaNazwiskaSamorzadyPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = imionaNazwiskaQuiz.questions.length;
  const answeredCount = Object.values(answers).filter((value) => value && value.trim()).length;

  const score = useMemo(() => {
    return imionaNazwiskaQuiz.questions.reduce((acc, question) => {
      const userAnswer = answers[question.id] || "";
      return isOpenAnswerCorrect(userAnswer, question.answer) ? acc + 1 : acc;
    }, 0);
  }, [answers]);

  function updateAnswer(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="page">
      <div className="container">
        <Nav />

        <h1 className="title">{imionaNazwiskaQuiz.title}</h1>
        <p className="subtitle">{imionaNazwiskaQuiz.description}</p>

        <p className="quiz-progress">
          Odpowiedziano: {answeredCount}/{totalQuestions}
        </p>

        <section className="quiz-list">
          {imionaNazwiskaQuiz.questions.map((question, index) => {
            const userAnswer = answers[question.id] || "";
            const correct = isOpenAnswerCorrect(userAnswer, question.answer);

            return (
              <article
                key={question.id}
                className={`quiz-card${submitted ? (correct ? " open-correct" : " open-wrong") : ""}`}
              >
                <h2>
                  {index + 1}. {question.prompt}
                </h2>

                <input
                  type="text"
                  className="open-answer-input"
                  placeholder="Wpisz imię i nazwisko"
                  value={userAnswer}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                />

                {submitted && !correct ? (
                  <p className="quiz-explanation">Poprawna odpowiedź: {question.answer}</p>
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
