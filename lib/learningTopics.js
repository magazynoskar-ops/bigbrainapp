export const learningTopicDefinitions = {
  podstawy_jst: { label: "Podstawy samorządu terytorialnego", anchor: "note-1" },
  gmina_organy: { label: "Gmina i jej organy", anchor: "note-2" },
  rada_gminy: { label: "Rada gminy i głosowania", anchor: "note-3" },
  komisja_rewizyjna: { label: "Komisja rewizyjna", anchor: "note-5" },
  wojt: { label: "Zadania wójta", anchor: "note-6" },
  radni: { label: "Prawa i obowiązki radnych", anchor: "note-8" },
  oswiadczenia_majatkowe: { label: "Oświadczenia majątkowe", anchor: "note-9" },
  jednostki_pomocnicze: { label: "Jednostki pomocnicze i organizacyjne", anchor: "note-10" },
  monitoring_i_akty: { label: "Monitoring i akty prawa miejscowego", anchor: "note-12" },
  powiat_organy: { label: "Powiat i jego organy", anchor: "note-14" },
  powiat_zarzad: { label: "Zarząd powiatu", anchor: "note-15" },
  mlodziez_i_seniorzy: { label: "Młodzieżowa rada i rada seniorów", anchor: "note-16" },
  referendum_i_nadzor: { label: "Referendum i nadzór", anchor: "note-18" },
  finanse: { label: "Finanse samorządów (PIT/CIT)", anchor: "finanse" },
  lokalne_osoby: { label: "Imiona i nazwiska (powiat malborski)", anchor: "lokalne-osoby" },
  lokalna_mapa: { label: "Mapa powiatu i województwa", anchor: "lokalna-mapa" }
};

function normalize(text) {
  return text.toLowerCase();
}

export function inferLearningTopics(question) {
  const content = normalize(`${question.question} ${(question.options || []).join(" ")}`);
  const topics = new Set();

  if (content.includes("pit") || content.includes("cit") || content.includes("budż")) {
    topics.add("finanse");
  }

  if (
    content.includes("malborsk") ||
    content.includes("gminy w powiecie") ||
    content.includes("sąsiadujące")
  ) {
    topics.add("lokalna_mapa");
  }

  if (
    content.includes("starosta piotr") ||
    content.includes("mirosław czapla") ||
    content.includes("wicestarosta") ||
    content.includes("dariusz rowiński")
  ) {
    topics.add("lokalne_osoby");
  }

  if (
    content.includes("powiat") ||
    content.includes("starosta") ||
    content.includes("zarząd powiatu") ||
    content.includes("rada powiatu")
  ) {
    topics.add("powiat_organy");
  }

  if (content.includes("zarząd powiatu liczy") || content.includes("zarząd powiatu składa")) {
    topics.add("powiat_zarzad");
  }

  if (content.includes("młodzieżowa rada powiatu") || content.includes("rada seniorów")) {
    topics.add("mlodziez_i_seniorzy");
  }

  if (content.includes("referendum") || content.includes("nadzór") || content.includes("sejm")) {
    topics.add("referendum_i_nadzor");
  }

  if (
    content.includes("gmina") ||
    content.includes("wójt") ||
    content.includes("burmistrz") ||
    content.includes("prezydent miasta")
  ) {
    topics.add("gmina_organy");
  }

  if (
    content.includes("rada gminy") ||
    content.includes("quorum") ||
    content.includes("zwykłą większością") ||
    content.includes("komisarz wyborczy")
  ) {
    topics.add("rada_gminy");
  }

  if (content.includes("komisja rewizyjna")) {
    topics.add("komisja_rewizyjna");
  }

  if (content.includes("zadaniem wójta") || content.includes("wójt wydaje")) {
    topics.add("wojt");
  }

  if (
    content.includes("radny") ||
    content.includes("interpelac") ||
    content.includes("mandatu") ||
    content.includes("poseł")
  ) {
    topics.add("radni");
  }

  if (content.includes("oświadczenie majątkowe")) {
    topics.add("oswiadczenia_majatkowe");
  }

  if (
    content.includes("sołectw") ||
    content.includes("sołtys") ||
    content.includes("jednostkami organizacyjnymi")
  ) {
    topics.add("jednostki_pomocnicze");
  }

  if (content.includes("monitoring") || content.includes("akty prawa miejscowego")) {
    topics.add("monitoring_i_akty");
  }

  if (topics.size === 0) {
    topics.add("podstawy_jst");
  }

  return Array.from(topics);
}

export function buildLearningLink(questions, answers) {
  const wrongTopics = new Set();

  questions.forEach((question) => {
    if (answers[question.id] !== undefined && answers[question.id] !== question.correctIndex) {
      inferLearningTopics(question).forEach((topic) => wrongTopics.add(topic));
    }
  });

  const topics = Array.from(wrongTopics);
  if (topics.length === 0) {
    return null;
  }

  const params = new URLSearchParams({ topics: topics.join(",") });
  return `/materialy-powtorzeniowe/konkurs-samorzady-terytorialne?${params.toString()}`;
}
