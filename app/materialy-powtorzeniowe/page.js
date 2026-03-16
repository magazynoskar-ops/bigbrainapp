import Link from "next/link";
import Nav from "../../components/Nav";
import Tile from "../../components/Tile";

export default function MaterialyPage() {
  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">Materiały powtórzeniowe</h1>
        <section className="grid">
          <Tile
            href="/materialy-powtorzeniowe/konkurs-samorzady-terytorialne"
            title="Konkurs samorządy terytorialne"
          />
        </section>
        <Link href="/" className="back">
          Powrót do strony głównej
        </Link>
      </div>
    </main>
  );
}
