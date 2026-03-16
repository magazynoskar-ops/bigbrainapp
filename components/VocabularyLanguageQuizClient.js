"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Nav from "./Nav";

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,!?;:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isWordCorrect(userValue, expectedList) {
  const normalizedUser = normalizeText(userValue);
  if (!normalizedUser) {
    return false;
  }

  return expectedList.some((expected) => normalizeText(expected) === normalizedUser);
}

export default function VocabularyLanguageQuizClient({ languageData }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = languageData.words.length;
  const answeredCount = languageData.words.filter((word) => (answers[word.id] || "").trim()).length;

  const score = useMemo(() => {
    return languageData.words.reduce((acc, word) => {
      return isWordCorrect(answers[word.id] || "", word.answers) ? acc + 1 : acc;
    }, 0);
  }, [answers, languageData.words]);

  function updateAnswer(wordId, value) {
    setAnswers((prev) => ({ ...prev, [wordId]: value }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">
          {languageData.name} {languageData.flag}
        </h1>
        <p className="subtitle">{languageData.unitName} - wpisz tłumaczenie słowa na polski.</p>

        <p className="quiz-progress">
          Odpowiedziano: {answeredCount}/{totalQuestions}
        </p>

        <section className="quiz-list">
          {languageData.words.map((word, index) => {
            const currentAnswer = answers[word.id] || "";
            const correct = isWordCorrect(currentAnswer, word.answers);

            return (
              <article
                key={word.id}
                className={`quiz-card${submitted ? (correct ? " open-correct" : " open-wrong") : ""}`}
              >
                <h2>
                  {index + 1}. {word.prompt}
                </h2>

                <input
                  type="text"
                  className="open-answer-input"
                  placeholder="Wpisz tłumaczenie po polsku"
                  value={currentAnswer}
                  onChange={(event) => updateAnswer(word.id, event.target.value)}
                />

                {submitted && !correct ? (
                  <p className="quiz-explanation">Poprawna odpowiedź: {word.answers[0]}</p>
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

        <Link href="/nauka-slowek" className="back">
          Powrót do wyboru języka
        </Link>
      </div>
    </main>
  );
}
