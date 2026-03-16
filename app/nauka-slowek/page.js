import Link from "next/link";
import Nav from "../../components/Nav";
import Tile from "../../components/Tile";
import { vocabularyLanguages } from "../../data/vocabularySets";

export default function NaukaSlowekPage() {
  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">Nauka słówek</h1>
        <p className="subtitle">Wybierz język:</p>

        <section className="grid">
          {vocabularyLanguages.map((language) => (
            <Tile
              key={language.code}
              href={`/nauka-slowek/${language.code}`}
              title={`${language.name} ${language.flag}`}
              description="Zobacz dostępne zestawy."
            />
          ))}
        </section>

        <Link href="/" className="back">
          Powrót do strony głównej
        </Link>
      </div>
    </main>
  );
}
