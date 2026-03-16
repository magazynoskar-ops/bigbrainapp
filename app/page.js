import Tile from "../components/Tile";
import Nav from "../components/Nav";

export default function HomePage() {
  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">Strona główna</h1>
        <p className="subtitle">Wybierz sekcję:</p>
        <section className="grid">
          <Tile href="/quizy" title="Quizy" description="Przejdź do testów." />
          <Tile
            href="/materialy-powtorzeniowe"
            title="Materiały powtórzeniowe"
            description="Powtórka przed konkursem i testami."
          />
          <Tile
            href="/nauka-slowek"
            title="Nauka słówek"
            description="Ćwicz pojęcia i definicje w zestawach."
          />
        </section>
      </div>
    </main>
  );
}
