// Checklist data structure for SEAT Tarraco inspection
// Based on comprehensive VAG vehicle inspection guidelines

export const checklistData = [
  {
    id: 0,
    title: "Před prohlídkou",
    icon: "📋",
    subsections: [
      {
        title: "Dokumenty a historie",
        items: [
          "VIN prověřené v Cebia / Autotracer",
          "Fotky servisní knížky / výpis ze servisu",
          "Zjištěn počet majitelů a případné škody",
          "Zkontrolován původ vozu (import vs. ČR)",
          "Ověřena platnost STK a emisí"
        ]
      }
    ]
  },
  {
    id: 1,
    title: "Studený motor",
    icon: "❄️",
    subsections: [
      {
        title: "Vizuální kontrola",
        items: [
          "Motor čistý, bez úkapu oleje",
          "Žádné stopy po únicích chladicí kapaliny",
          "Hadice a spoje bez prasklin",
          "Baterie v dobrém stavu",
          "Vzduchový filtr čistý"
        ]
      },
      {
        title: "Kontrola hladin",
        items: [
          "Hladina motorového oleje v normě",
          "Olej na měrce bez emulze (pěny)",
          "Hladina chladicí kapaliny v normě",
          "Brzdová kapalina v normě",
          "Kapalina posilovače v normě",
          "Kapalina ostřikovačů doplněna"
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Start a volnoběh",
    icon: "🔑",
    subsections: [
      {
        title: "Startování",
        items: [
          "Motor startuje na první pokus",
          "Žádné neobvyklé zvuky při startu",
          "Startér pracuje plynule",
          "Žádný kouř z výfuku při startu"
        ]
      },
      {
        title: "Volnoběh",
        items: [
          "Motor běží rovnoměrně",
          "Žádné vibrace na volantu",
          "Otáčky stabilní (cca 800 RPM)",
          "Žádné neobvyklé zvuky z motoru",
          "Kontrolky na palubní desce zhasly"
        ]
      },
      {
        title: "Kontrolky a chyby",
        items: [
          "Check engine nesvítí",
          "Kontrolka airbagu nesvítí",
          "ABS/ESP kontrolky nesvítí",
          "Kontrolka oleje nesvítí",
          "DPF kontrolka nesvítí",
          "AdBlue kontrolka nesvítí (pokud má)"
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Exteriér",
    icon: "🚗",
    subsections: [
      {
        title: "Karoserie",
        items: [
          "Lak bez výrazných škrábanců",
          "Bez stop po přelakování (různé odstíny)",
          "Mezery mezi díly rovnoměrné",
          "Bez viditelných promáčklin",
          "Prahy bez koroze",
          "Podběhy čisté, bez koroze"
        ]
      },
      {
        title: "Skla",
        items: [
          "Čelní sklo bez prasklin a odštěpků",
          "Boční skla nepoškozená",
          "Zadní sklo s funkčním vyhříváním",
          "Stěrače funkční, bez skřípání"
        ]
      },
      {
        title: "Osvětlení",
        items: [
          "Přední světla funkční (všechny režimy)",
          "LED denní svícení funkční",
          "Zadní světla funkční",
          "Brzdová světla funkční",
          "Blinkry funkční (všechny)",
          "Mlhovky funkční (pokud jsou)",
          "Couvací světla funkční"
        ]
      },
      {
        title: "Pneumatiky a kola",
        items: [
          "Dezén min. 4mm na všech kolech",
          "Rovnoměrné opotřebení",
          "Bez poškození bočnic",
          "Disky bez poškození",
          "Všechny matice dotažené",
          "Rezerva / opravná sada přítomna"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Interiér",
    icon: "🪑",
    subsections: [
      {
        title: "Sedadla",
        items: [
          "Potahy bez poškození",
          "Elektrické nastavení funkční",
          "Vyhřívání sedadel funkční",
          "Sedadla se posouvají plynule"
        ]
      },
      {
        title: "Palubní deska",
        items: [
          "Bez prasklin a poškození",
          "Všechny ovládací prvky funkční",
          "Infotainment reaguje správně",
          "Navigace funkční (pokud je)",
          "Virtual Cockpit funkční (pokud je)"
        ]
      },
      {
        title: "Klimatizace",
        items: [
          "Klimatizace chladí dostatečně",
          "Topení funguje",
          "Ventilátor na všech rychlostech",
          "Bez zápachu z ventilace",
          "Výdechy nepoškozené"
        ]
      },
      {
        title: "Zavazadlový prostor",
        items: [
          "Elektrické víko funkční (pokud je)",
          "Roleta/plato přítomno",
          "Podlaha bez poškození",
          "Uchycení zavazadel funkční"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Jízda",
    icon: "🛣️",
    subsections: [
      {
        title: "Spojka a převodovka (DSG)",
        items: [
          "Spojka nezáběrá na konci",
          "Řazení plynulé bez cukání",
          "Žádné vibrace při rozjezdu",
          "Bez škubání při nízkých otáčkách",
          "Couvání bez problémů",
          "DSG reaguje pohotově"
        ]
      },
      {
        title: "Motor za jízdy",
        items: [
          "Dostatečný výkon",
          "Turbo nabíhá plynule",
          "Bez váhání při akceleraci",
          "Motor netáhne do strany"
        ]
      },
      {
        title: "Brzdy",
        items: [
          "Brzdy účinné, bez táhnutí",
          "Bez vibrací při brzdění",
          "Ruční brzda drží",
          "Autohold funkční"
        ]
      },
      {
        title: "Řízení a podvozek",
        items: [
          "Řízení přesné, bez vůle",
          "Auto drží stopu",
          "Bez klepání přes nerovnosti",
          "Tlumiče netlumí",
          "4x4 funkční (pokud je)"
        ]
      },
      {
        title: "Asistenti",
        items: [
          "Tempomat / ACC funkční",
          "Lane Assist funkční",
          "Parkovací senzory funkční",
          "Kamera funkční",
          "Park Assist funkční (pokud je)"
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Po jízdě",
    icon: "🔍",
    subsections: [
      {
        title: "Kontrola po zahřátí",
        items: [
          "Motor běží klidně po zahřátí",
          "Teplota motoru stabilní",
          "Žádné úniky pod autem",
          "Výfuk bez nadměrného kouře",
          "Brzdy nepáchnou"
        ]
      },
      {
        title: "Diagnostika OBD",
        items: [
          "Připojení OBD čtečky",
          "Žádné uložené chybové kódy",
          "Žádné pending kódy",
          "Kontrola adaptací DSG",
          "Kontrola hodnot DPF"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Dokumenty a předání",
    icon: "📝",
    subsections: [
      {
        title: "Finální kontrola",
        items: [
          "Dva klíče k dispozici",
          "Velký a malý technický průkaz",
          "Servisní knížka",
          "Návod k obsluze",
          "Kód k rádiu / PIN karta",
          "Doklad o původu (pokud import)"
        ]
      }
    ]
  }
];

// Calculate total number of items
export function getTotalItems() {
  let total = 0;
  checklistData.forEach(section => {
    section.subsections.forEach(sub => {
      total += sub.items.length;
    });
  });
  return total;
}
