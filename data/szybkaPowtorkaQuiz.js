export const szybkaPowtorkaQuiz = {
  title: "Szybka powtórka o samorządach",
  description: "12 pytań: wielokrotnego wyboru oraz prawda/fałsz.",
  questions: [
    {
      id: "mc-1",
      type: "mcq",
      question: "Kadencja rady powiatu trwa:",
      options: ["4 lata", "5 lat", "6 lat", "Do czasu odwołania"],
      correctIndex: 1
    },
    {
      id: "mc-2",
      type: "mcq",
      question:
        "Ile radnych przypada w radzie powiatu na 20 000 mieszkańców ponad podstawowe 15 radnych?",
      options: ["1", "2", "3", "4"],
      correctIndex: 1
    },
    {
      id: "mc-3",
      type: "mcq",
      question: "Jaka jest maksymalna liczba radnych w radzie powiatu?",
      options: ["25", "29", "35", "40"],
      correctIndex: 1
    },
    {
      id: "mc-4",
      type: "mcq",
      question: "Kto powołuje skarbnika powiatu?",
      options: [
        "Starosta",
        "Rada powiatu na wniosek starosty",
        "Premier",
        "Przewodniczący rady powiatu"
      ],
      correctIndex: 1
    },
    {
      id: "mc-5",
      type: "mcq",
      question: "Organem ustawodawczym powiatu jest:",
      options: ["Zarząd powiatu", "Rada powiatu", "Starosta", "Komisja rewizyjna"],
      correctIndex: 1
    },
    {
      id: "mc-6",
      type: "mcq",
      question: "Organ wykonawczy powiatu to:",
      options: ["Rada powiatu", "Zarząd powiatu", "Przewodniczący rady powiatu", "Komisja rewizyjna"],
      correctIndex: 1
    },
    {
      id: "mc-7",
      type: "mcq",
      question: "Radny może kierować interpelacje do:",
      options: [
        "Wojewody",
        "Starosty (za pośrednictwem przewodniczącego rady powiatu)",
        "Komisji rewizyjnej",
        "Zarządu powiatu"
      ],
      correctIndex: 1
    },
    {
      id: "tf-1",
      type: "true_false",
      question: "Rada powiatu ustala wynagrodzenie starosty i członków zarządu.",
      options: ["Prawda", "Fałsz"],
      correctIndex: 0,
      explanation:
        "Prawda — Rada ustala zasady wynagradzania dla organów powiatu (zarówno starosty, jak i pozostałych)."
    },
    {
      id: "tf-2",
      type: "true_false",
      question: "Referendum jest jedynym sposobem na odwołanie całej rady powiatu.",
      options: ["Prawda", "Fałsz"],
      correctIndex: 0,
      explanation:
        "Prawda — Odwołanie rady powiatu następuje poprzez referendum."
    },
    {
      id: "tf-3",
      type: "true_false",
      question: "Rada musi mieć bezwzględną większość: 1/4 składu, by odwołać przewodniczącego.",
      options: ["Prawda", "Fałsz"],
      correctIndex: 0,
      explanation:
        "Prawda — odwołanie przewodniczącego wymaga bezwzględnej większości głosów (najczęściej oznacza 1/2 ustawowego składu), z dodatkowymi przesłankami proceduralnymi."
    },
    {
      id: "tf-4",
      type: "true_false",
      question: "Starosta jest wybierany w wyborach powszechnych.",
      options: ["Prawda", "Fałsz"],
      correctIndex: 1,
      explanation:
        "Fałsz — Starosta jest wybierany przez radę powiatu, a nie w wyborach powszechnych."
    },
    {
      id: "tf-5",
      type: "true_false",
      question: "Zarząd powiatu składa się maksymalnie z 5 osób.",
      options: ["Prawda", "Fałsz"],
      correctIndex: 0,
      explanation:
        "Prawda — Zarząd powiatu wybierany jest przez radę powiatu i może składać się maksymalnie z 5 osób (w tym starosta i wicestarosta)."
    }
  ]
};
