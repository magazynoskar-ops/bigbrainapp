import Link from "next/link";
import Nav from "../../../components/Nav";
import { samorzadyMaterial } from "../../../data/samorzady";
import { learningTopicDefinitions } from "../../../lib/learningTopics";

const noteTopicMap = {
  1: ["podstawy_jst"],
  2: ["gmina_organy"],
  3: ["rada_gminy"],
  4: ["rada_gminy"],
  5: ["komisja_rewizyjna"],
  6: ["wojt"],
  7: ["wojt", "rada_gminy"],
  8: ["radni"],
  9: ["oswiadczenia_majatkowe"],
  10: ["jednostki_pomocnicze"],
  11: ["jednostki_pomocnicze"],
  12: ["monitoring_i_akty"],
  13: ["monitoring_i_akty"],
  14: ["powiat_organy"],
  15: ["powiat_zarzad"],
  16: ["mlodziez_i_seniorzy"],
  17: ["mlodziez_i_seniorzy"],
  18: ["referendum_i_nadzor"],
  19: ["referendum_i_nadzor"],
  20: ["finanse"]
};

export default async function SamorzadyMaterialPage({ searchParams }) {
  const params = await searchParams;
  const selectedTopicIds = new Set((params?.topics || "").split(",").filter(Boolean));

  const recommendedTopics = Array.from(selectedTopicIds)
    .map((id) => ({ id, ...learningTopicDefinitions[id] }))
    .filter((item) => item.label && item.anchor);

  const isRecommended = (ids) => ids.some((id) => selectedTopicIds.has(id));

  return (
    <main className="page">
      <div className="container">
        <Nav />
        <h1 className="title">{samorzadyMaterial.title}</h1>
        <p className="subtitle">{samorzadyMaterial.description}</p>

        {recommendedTopics.length > 0 ? (
          <section className="learning-box">
            <h2>Dalsza nauka po teście</h2>
            <p>Powtórz najpierw te obszary, w których pojawiły się błędy:</p>
            <ul className="material-list">
              {recommendedTopics.map((topic) => (
                <li key={topic.id}>
                  <a href={`#${topic.anchor}`}>{topic.label}</a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="content-grid">
          <article
            id="finanse"
            className={`content-card${isRecommended(["finanse"]) ? " is-recommended" : ""}`}
          >
            <h2>1. Wartości PIT / CIT</h2>
            <table className="material-table">
              <thead>
                <tr>
                  <th>Jednostka</th>
                  <th>PIT</th>
                  <th>CIT</th>
                </tr>
              </thead>
              <tbody>
                {samorzadyMaterial.pitCit.map((row) => (
                  <tr key={row.jednostka}>
                    <td>{row.jednostka}</td>
                    <td>{row.pit}</td>
                    <td>{row.cit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article
            id="lokalne-osoby"
            className={`content-card${isRecommended(["lokalne_osoby"]) ? " is-recommended" : ""}`}
          >
            <h2>2. Imiona i nazwiska</h2>
            <h3>Powiat malborski</h3>
            <ul className="material-list">
              {samorzadyMaterial.nazwiska.powiat.map((item) => (
                <li key={item.rola}>
                  {item.rola}: {item.osoba}
                </li>
              ))}
            </ul>

            <h3>Dodatkowo w Zarządzie Powiatu</h3>
            <ul className="material-list">
              {samorzadyMaterial.nazwiska.zarzadPowiatu.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Gminy w powiecie malborskim</h3>
            <ul className="material-list">
              {samorzadyMaterial.nazwiska.gminy.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Województwo pomorskie</h3>
            <ul className="material-list">
              {samorzadyMaterial.nazwiska.wojewodztwo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article
            id="lokalna-mapa"
            className={`content-card${isRecommended(["lokalna_mapa"]) ? " is-recommended" : ""}`}
          >
            <h2>3. Mapa</h2>

            <div className="territorial-map">
              <div className="map-node map-node-main">Województwo pomorskie</div>

              <div className="map-band">
                <h3>Sąsiadujące województwa</h3>
                <div className="map-tags">
                  {samorzadyMaterial.mapa.sasiednieWojewodztwaPomorskiego.map((item) => (
                    <span key={item} className="map-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="map-node map-node-core">Powiat malborski</div>

              <div className="map-columns">
                <div className="map-column">
                  <h3>Gminy w powiecie malborskim</h3>
                  <div className="map-tags">
                    {samorzadyMaterial.mapa.gminyPowiatuMalborskiego.map((item) => (
                      <span key={item} className="map-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="map-column">
                  <h3>Sąsiadujące powiaty</h3>
                  <div className="map-tags">
                    {samorzadyMaterial.mapa.sasiedniePowiatyMalborskiego.map((item) => (
                      <span key={item} className="map-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <h3>Gminy w powiecie malborskim</h3>
            <ul className="material-list">
              {samorzadyMaterial.mapa.gminyPowiatuMalborskiego.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Sąsiadujące województwa z woj. pomorskim</h3>
            <ul className="material-list">
              {samorzadyMaterial.mapa.sasiednieWojewodztwaPomorskiego.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Sąsiadujące powiaty z powiatem malborskim</h3>
            <ul className="material-list">
              {samorzadyMaterial.mapa.sasiedniePowiatyMalborskiego.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="content-grid note-grid">
          <article className="content-card">
            <h2>{samorzadyMaterial.notatka.title}</h2>
            <div className="note-sections">
              {samorzadyMaterial.notatka.sections.map((section, index) => {
                const sectionIndex = index + 1;
                const sectionTopics = noteTopicMap[sectionIndex] || [];

                return (
                  <section
                    key={section.heading}
                    id={`note-${sectionIndex}`}
                    className={`note-section${isRecommended(sectionTopics) ? " is-recommended" : ""}`}
                  >
                    <h3>{section.heading}</h3>
                    <ul className="material-list">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </article>
        </section>

        <Link href="/materialy-powtorzeniowe" className="back">
          Powrót do materiałów
        </Link>
      </div>
    </main>
  );
}
