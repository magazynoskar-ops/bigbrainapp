export const vocabularyLanguages = [
  { code: "angielski", name: "Język angielski", flag: "🇬🇧" },
  { code: "hiszpanski", name: "Język hiszpański", flag: "🇪🇸" },
  { code: "niemiecki", name: "Język niemiecki", flag: "🇩🇪" },
  { code: "rosyjski", name: "Język rosyjski", flag: "🇷🇺" }
];

export const vocabularyByLanguage = {
  angielski: {
    name: "Język angielski",
    flag: "🇬🇧",
    unitName: "Unit 0",
    words: [
      { id: "en-u0-1", prompt: "home", answers: ["dom"] },
      { id: "en-u0-2", prompt: "roof", answers: ["dach"] },
      { id: "en-u0-3", prompt: "chimney", answers: ["komin"] },
      { id: "en-u0-4", prompt: "frame", answers: ["ramka"] },
      { id: "en-u0-5", prompt: "wall", answers: ["ściana"] }
    ]
  },
  hiszpanski: {
    name: "Język hiszpański",
    flag: "🇪🇸",
    unitName: "Unit 0",
    words: []
  },
  niemiecki: {
    name: "Język niemiecki",
    flag: "🇩🇪",
    unitName: "Unit 0",
    words: []
  },
  rosyjski: {
    name: "Język rosyjski",
    flag: "🇷🇺",
    unitName: "Unit 0",
    words: []
  }
};
