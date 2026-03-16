export const samorzadyMaterial = {
  title: "Konkurs samorządy terytorialne",
  description: "Zestaw szybkich materiałów powtórzeniowych.",
  pitCit: [
    { jednostka: "Gminy", pit: "7,0%", cit: "1,6%" },
    { jednostka: "Miasta na prawach powiatu", pit: "8,6%", cit: "2,2%" },
    { jednostka: "Powiaty", pit: "2,0%", cit: "1,7%" },
    { jednostka: "Województwa", pit: "0,35%", cit: "2,3%" }
  ],
  nazwiska: {
    powiat: [
      { rola: "Starosta", osoba: "Piotr Szwedowski" },
      { rola: "Wicestarosta", osoba: "Dariusz Rowiński" }
    ],
    zarzadPowiatu: [
      "Marek Rukat - członek zarządu",
      "Sławomir Zirra - członek zarządu",
      "Krzysztof Osijewski - członek zarządu"
    ],
    gminy: [
      "Malbork (gmina miejska - miasto): Burmistrz Marek Charzewski (reelekcja w wyborach 2024)",
      "Gmina Malbork: Wójt Wojciech Łukasiewicz",
      "Nowy Staw: Burmistrz Jerzy Szałach",
      "Gmina Lichnowy: Wójt Jan Wojciech Michalski",
      "Gmina Miłoradz: Wójt Arkadiusz Skorek",
      "Gmina Stare Pole: Wójt Jarosław Szturmowski"
    ],
    wojewodztwo: [
      "Beata Rutkiewicz - wojewoda pomorski",
      "Jan Kleinszmidt - Przewodniczący Sejmiku Województwa Pomorskiego"
    ]
  },
  mapa: {
    gminyPowiatuMalborskiego: ["Malbork", "Nowy Staw", "Stare Pole", "Miłoradz", "Lichnowy"],
    sasiednieWojewodztwaPomorskiego: [
      "Zachodniopomorskie",
      "Wielkopolskie",
      "Kujawsko-pomorskie",
      "Warmińsko-mazurskie"
    ],
    sasiedniePowiatyMalborskiego: ["tczewski", "gdański", "nowodworski", "sztumski", "elbląski"]
  },
  notatka: {
    title: "Samorząd terytorialny - notatka",
    sections: [
      {
        heading: "1. Podstawy samorządu terytorialnego",
        points: [
          "W Polsce funkcjonują trzy szczeble samorządu: gmina, powiat, województwo.",
          "Każdy szczebel ma własne organy, zadania i osobowość prawną.",
          "Organ stanowiący (uchwałodawczy) tworzy prawo lokalne, a organ wykonawczy realizuje uchwały."
        ]
      },
      {
        heading: "2. Gmina",
        points: [
          "Organ stanowiący: rada gminy.",
          "Kadencja rady gminy trwa 5 lat (np. 2024-2029).",
          "Liczba radnych: do 20 tys. - 15, do 50 tys. - 21, do 100 tys. - 23, do 200 tys. - 25, powyżej 200 tys. +3 na każde kolejne 100 tys., maksymalnie 45.",
          "Organ wykonawczy: wójt, w mieście burmistrz, a w dużym mieście prezydent miasta."
        ]
      },
      {
        heading: "3. Rada gminy",
        points: [
          "Sesje odbywają się nie rzadziej niż raz na kwartał i zwołuje je przewodniczący rady.",
          "Pierwszą sesję zwołuje komisarz wyborczy w ciągu 7 dni po upływie kadencji; prowadzi ją najstarszy radny.",
          "Uchwały zapadają zwykłą większością w obecności co najmniej połowy ustawowego składu rady (quorum), głosowanie jest jawne.",
          "Głosy wstrzymujące się nie liczą się przy zwykłej większości.",
          "Przy równej liczbie głosów za i przeciw uchwała nie przechodzi.",
          "Rodzaje większości: zwykła, bezwzględna (więcej niż połowa wszystkich oddanych głosów), kwalifikowana (np. 3/5)."
        ]
      },
      {
        heading: "4. Kompetencje rady gminy",
        points: [
          "Rada gminy m.in. uchwala budżet, ustala wynagrodzenie wójta, powołuje i odwołuje skarbnika, kontroluje działalność wójta.",
          "Tworzy jednostki organizacyjne i nadaje statuty jednostkom pomocniczym.",
          "Przykładowe komisje: rewizyjna, skarg, regulaminowa, edukacji, budżetu, bezpieczeństwa."
        ]
      },
      {
        heading: "5. Komisja rewizyjna",
        points: [
          "Kontroluje działalność wójta.",
          "Opiniuje wykonanie budżetu.",
          "Składa wniosek o udzielenie absolutorium.",
          "Wniosek jest opiniowany przez regionalną izbę obrachunkową."
        ]
      },
      {
        heading: "6. Wójt",
        points: [
          "Wójt wykonuje uchwały rady gminy, przygotowuje projekty uchwał, wykonuje budżet i zarządza majątkiem gminy.",
          "Zatrudnia kierowników jednostek organizacyjnych i reprezentuje gminę na zewnątrz.",
          "Wydaje zarządzenia.",
          "Maksymalna liczba zastępców: do 20 tys. mieszkańców - 1, do 100 tys. - 2, do 200 tys. - 3, powyżej - 4."
        ]
      },
      {
        heading: "7. Absolutorium i wotum zaufania",
        points: [
          "Absolutorium to zgoda rady na wykonanie budżetu przez wójta.",
          "Uchwała absolutoryjna jest podejmowana bezwzględną większością.",
          "Brak absolutorium może rozpocząć procedurę referendum odwoławczego.",
          "Wotum zaufania następuje po debacie nad raportem o stanie gminy.",
          "Raport o stanie gminy przedstawia się do 31 maja.",
          "Brak wotum zaufania dwa lata z rzędu umożliwia radzie rozpoczęcie referendum odwoławczego."
        ]
      },
      {
        heading: "8. Radni",
        points: [
          "Radny działa dla dobra wspólnoty samorządowej, utrzymuje kontakt z mieszkańcami i może składać interpelacje oraz zapytania.",
          "Termin odpowiedzi na interpelację lub zapytanie: 14 dni.",
          "Prawa radnego: dostęp do informacji i dokumentów urzędu, wstęp do pomieszczeń i kontrola działalności gminy.",
          "Radny nie może pracować w urzędzie gminy ani być kierownikiem jednostki organizacyjnej gminy.",
          "Mandatu nie łączy się z funkcją posła, senatora, wojewody ani członka organu innej JST.",
          "Radny nie może otrzymywać darowizn ani prowadzić działalności z wykorzystaniem majątku gminy."
        ]
      },
      {
        heading: "9. Oświadczenia majątkowe",
        points: [
          "Radny składa oświadczenie w ciągu 30 dni od objęcia mandatu, a następnie co roku do 30 kwietnia.",
          "Radny składa oświadczenie przewodniczącemu rady.",
          "Wójt i przewodniczący składają oświadczenie wojewodzie.",
          "Dokumenty przechowuje się 6 lat.",
          "W przypadku podejrzenia nieprawdy możliwa jest kontrola CBA."
        ]
      },
      {
        heading: "10. Jednostki pomocnicze gminy",
        points: [
          "Jednostki pomocnicze: sołectwa, dzielnice, osiedla, kolonie.",
          "Jednostki pomocnicze nie mają osobowości prawnej.",
          "W sołectwie organ uchwałodawczy to zebranie wiejskie, wykonawczy to sołtys, a wspiera go rada sołecka."
        ]
      },
      {
        heading: "11. Jednostki organizacyjne gminy",
        points: [
          "Przykłady: szkoły, przedszkola, domy kultury, zakłady pracy.",
          "Posiadają osobowość prawną.",
          "Tworzy i likwiduje je rada gminy."
        ]
      },
      {
        heading: "12. Monitoring w gminie",
        points: [
          "Monitoring może być stosowany dla bezpieczeństwa, ochrony przeciwpożarowej i przeciwpowodziowej.",
          "Nagrania przechowuje się maksymalnie 3 miesiące.",
          "Nie można nagrywać szatni, toalet, stołówek i pomieszczeń socjalnych."
        ]
      },
      {
        heading: "13. Akty prawa miejscowego",
        points: [
          "Gmina może wydawać akty prawa miejscowego dotyczące ustroju gminy, organizacji urzędów, zarządzania majątkiem i korzystania z obiektów publicznych.",
          "Można wydawać przepisy porządkowe dla ochrony życia, bezpieczeństwa i porządku publicznego."
        ]
      },
      {
        heading: "14. Powiat",
        points: [
          "Organy powiatu: rada powiatu (stanowiący) i zarząd powiatu (wykonawczy).",
          "Na czele zarządu stoi starosta.",
          "Kadencja rady powiatu trwa 5 lat.",
          "Liczba radnych: do 40 tys. mieszkańców - 15, za kolejne 20 tys. +2, maksymalnie 29."
        ]
      },
      {
        heading: "15. Zarząd powiatu",
        points: [
          "Zarząd powiatu składa się z 5 osób.",
          "W składzie: starosta, wicestarosta i członkowie zarządu."
        ]
      },
      {
        heading: "16. Młodzieżowa rada powiatu",
        points: [
          "Tworzy ją rada powiatu.",
          "Ma charakter konsultacyjny, doradczy i inicjatywny.",
          "Może zgłaszać inicjatywy uchwałodawcze oraz kierować zapytania do starosty.",
          "Starosta odpowiada w terminie 30 dni."
        ]
      },
      {
        heading: "17. Rada seniorów",
        points: [
          "Może powstać na wniosek 150 osób 60+ (powiat do 100 tys.) albo 250 osób 60+ (powiat powyżej 100 tys.)."
        ]
      },
      {
        heading: "18. Referendum",
        points: ["Jedyny sposób na odwołanie rady powiatu."]
      },
      {
        heading: "19. Nadzór nad samorządem",
        points: [
          "Organy nadzoru: wojewoda, regionalna izba obrachunkowa, Prezes Rady Ministrów.",
          "Rozwiązanie rady gminy może nastąpić przy naruszeniu Konstytucji lub ustaw.",
          "Rozwiązania dokonuje Sejm na wniosek premiera."
        ]
      },
      {
        heading: "20. Finanse samorządów",
        points: [
          "Udział w PIT: gminy 7%, miasta na prawach powiatu 8,6%, powiaty 2%, województwa 0,35%.",
          "Udział w CIT: gminy 1,6%, miasta na prawach powiatu 2,2%, powiaty 1,7%, województwa 2,3%."
        ]
      }
    ]
  }
};
