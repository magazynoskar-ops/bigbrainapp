import Link from "next/link";
import Nav from "../../../components/Nav";
import VocabularyLanguageQuizClient from "../../../components/VocabularyLanguageQuizClient";
import { vocabularyByLanguage } from "../../../data/vocabularySets";

export default async function LanguageVocabularyPage({ params }) {
  const { language } = await params;
  const languageData = vocabularyByLanguage[language];

  if (!languageData) {
    return (
      <main className="page">
        <div className="container">
          <Nav />
          <h1 className="title">Nie znaleziono języka</h1>
          <Link href="/nauka-slowek" className="back">
            Powrót do wyboru języka
          </Link>
        </div>
      </main>
    );
  }

  if (languageData.words.length === 0) {
    return (
      <main className="page">
        <div className="container">
          <Nav />
          <h1 className="title">
            {languageData.name} {languageData.flag}
          </h1>
          <p className="subtitle">{languageData.unitName} - lista słówek jest w przygotowaniu.</p>
          <Link href="/nauka-slowek" className="back">
            Powrót do wyboru języka
          </Link>
        </div>
      </main>
    );
  }

  return <VocabularyLanguageQuizClient languageData={languageData} />;
}
