import Link from "next/link";
import Nav from "../../components/Nav";
import Tile from "../../components/Tile";

export default function QuizyPage() {
  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">Quizy</h1>
        <section className="grid">
          <Tile href="/quizy/test-2014" title="Test 2014" />
          <Tile
            href="/quizy/szybka-powtorka-o-samorzadach"
            title="Szybka powtórka o samorządach"
          />
          <Tile
            href="/quizy/wielki-test-powtorzeniowy-samorzad-terytorialny"
            title="WIELKI TEST POWTÓRZENIOWY – SAMORZĄD TERYTORIALNY"
          />
          <Tile
            href="/quizy/imiona-i-nazwiska-samorzady"
            title="Imiona i nazwiska - samorządy"
          />
          <Tile href="/quizy/cit-pit-samorzady" title="CIT / PIT - samorządy" />
        </section>
        <Link href="/" className="back">
          Powrót do strony głównej
        </Link>
      </div>
    </main>
  );
}
