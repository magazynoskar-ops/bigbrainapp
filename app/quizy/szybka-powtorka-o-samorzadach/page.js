"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Nav from "../../../components/Nav";
import { szybkaPowtorkaQuiz } from "../../../data/szybkaPowtorkaQuiz";
import { buildLearningLink } from "../../../lib/learningTopics";

const RANDOM_QUESTIONS_LIMIT = 10;

export default function SzybkaPowtorkaSamorzadyPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [learningMode, setLearningMode] = useState(false);
  const [randomMode, setRandomMode] = useState(false);
  const [randomQuestionIds, setRandomQuestionIds] = useState([]);

  const wrongQuestions = useMemo(
    () =>
      szybkaPowtorkaQuiz.questions.filter(
        (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
      ),
    [answers]
  );

  const randomQuestions = useMemo(() => {
    const idSet = new Set(randomQuestionIds);
    return szybkaPowtorkaQuiz.questions.filter((q) => idSet.has(q.id));
  }, [randomQuestionIds]);

  const activeQuestions = learningMode
    ? wrongQuestions
    : randomMode
      ? randomQuestions
      : szybkaPowtorkaQuiz.questions;

  const totalQuestions = activeQuestions.length;
  const answeredCount = activeQuestions.filter((q) => answers[q.id] !== undefined).length;

  const score = useMemo(() => {
    return activeQuestions.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [activeQuestions, answers]);

  const learningLink = useMemo(
    () => buildLearningLink(szybkaPowtorkaQuiz.questions, answers),
    [answers]
  );

  function setAnswer(questionId, optionIndex) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
    setLearningMode(false);
    setRandomMode(false);
    setRandomQuestionIds([]);
  }

  function startLearningMode() {
    if (wrongQuestions.length === 0) {
      return;
    }

    setLearningMode(true);
    setRandomMode(false);
    setSubmitted(false);
  }

  function startRandomMode() {
    const count = Math.min(RANDOM_QUESTIONS_LIMIT, szybkaPowtorkaQuiz.questions.length);
    const shuffled = [...szybkaPowtorkaQuiz.questions].sort(() => Math.random() - 0.5);
    const pickedIds = shuffled.slice(0, count).map((q) => q.id);

    setRandomQuestionIds(pickedIds);
    setRandomMode(true);
    setLearningMode(false);
    setSubmitted(false);
  }

  function showFullTest() {
    setLearningMode(false);
    setRandomMode(false);
    setSubmitted(false);
  }

  return (
    <main className="page">
      <div className="container">
        <Nav />

        <h1 className="title">{szybkaPowtorkaQuiz.title}</h1>
        <p className="subtitle">{szybkaPowtorkaQuiz.description}</p>

        {learningMode ? (
          <p className="quiz-mode-note">Tryb nauki: odpowiadasz tylko na wcześniej błędne pytania.</p>
        ) : null}

        {randomMode ? (
          <p className="quiz-mode-note">Tryb losowy: odpowiadasz na losowo wybrane pytania.</p>
        ) : null}

        <p className="quiz-progress">
          Odpowiedziano: {answeredCount}/{totalQuestions}
        </p>

        <section className="quiz-list">
          {activeQuestions.map((question, index) => {
            const selected = answers[question.id];
            const isCorrect = selected === question.correctIndex;

            return (
              <article key={question.id} className="quiz-card">
                <h2>
                  {index + 1}. {question.question}
                </h2>

                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => {
                    const checked = selected === optionIndex;
                    const showCorrect = submitted && optionIndex === question.correctIndex;
                    const showWrong = submitted && checked && !isCorrect;

                    return (
                      <label
                        key={`${question.id}-${optionIndex}`}
                        className={`quiz-option${showCorrect ? " is-correct" : ""}${showWrong ? " is-wrong" : ""}`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          checked={checked}
                          onChange={() => setAnswer(question.id, optionIndex)}
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>

                {submitted && question.explanation ? (
                  <p className="quiz-explanation">{question.explanation}</p>
                ) : null}
              </article>
            );
          })}
        </section>

        <div className="quiz-actions">
          <button
            type="button"
            className="quiz-button"
            onClick={() => setSubmitted(true)}
            disabled={totalQuestions === 0}
          >
            Sprawdź wynik
          </button>
          <button type="button" className="quiz-button" onClick={resetQuiz}>
            Wyczyść odpowiedzi
          </button>

          <button type="button" className="quiz-button" onClick={startRandomMode}>
            Losuj {Math.min(RANDOM_QUESTIONS_LIMIT, szybkaPowtorkaQuiz.questions.length)} pytań
          </button>

          {submitted && !learningMode && wrongQuestions.length > 0 ? (
            <button type="button" className="quiz-button" onClick={startLearningMode}>
              Kontynuuj naukę
            </button>
          ) : null}

          {(learningMode || randomMode) ? (
            <button type="button" className="quiz-button" onClick={showFullTest}>
              Pokaż cały test
            </button>
          ) : null}

          {submitted && learningLink ? (
            <Link href={learningLink} className="quiz-button">
              Materiał do błędów
            </Link>
          ) : null}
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
