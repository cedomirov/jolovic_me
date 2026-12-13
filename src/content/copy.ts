/**
 * All page text, written once in Serbian Latin, exactly as approved on the
 * design canvas. The Cyrillic page is generated from it by `getCopy("cir")`.
 *
 * Voice: the center speaks as "mi" and addresses parents with "vi".
 * Terms: "tretman" (not terapija / čas), "onlajn" (not online).
 */
import { site } from "./site";
import { deepToCyrillic } from "@/lib/translit";

export type Script = "lat" | "cir";

const phone = site.phone.display;

const lat = {
  meta: {
    title: "Logoped i defektolog za decu u Beogradu | Centar Jolović",
    description:
      "Logopedsko-defektološki centar Jolović u Višnjičkoj Banji. Govor, izgovor glasova, pažnja, čitanje i pisanje. Prva konsultacija je besplatna.",
    ogTitle: "Pomažemo deci da progovore, uče i napreduju",
    ogDescription: "Logoped i defektolog za decu u Višnjičkoj Banji, Beograd. Prva konsultacija je besplatna.",
    ogAlt: "Centar Jolović: logoped i defektolog za decu u Beogradu",
  },

  skip: "Preskoči na sadržaj",

  // Kept here (not only in site.ts) so the Cyrillic page gets them in Cyrillic.
  place: {
    name: site.name,
    street: site.address.street,
    area: site.address.area,
    city: site.address.city,
    full: `${site.address.street}, ${site.address.area}, ${site.address.city}`,
  },

  header: {
    brand: "Jolović",
    taglineTop: "logopedsko-defektološki",
    taglineBottom: "centar",
    homeAria: "Centar Jolović, početna",
    callAria: `Pozovite ${phone}`,
  },

  nav: {
    label: "Glavni meni",
    services: "Usluge",
    consult: "Prva konsultacija",
    about: "O centru",
    contact: "Kontakt",
  },

  hero: {
    // Read as one line: "Logoped i defektolog za decu · Beograd"; phones drop "za decu".
    kicker: { start: "Logoped i defektolog", wide: " za decu", end: " · Beograd" },
    titleBefore: "Pomažemo deci da progovore, uče i ",
    titleMark: "napreduju",
    slogan: "Rast · Učenje · Razvoj kroz igru",
    lead:
      "Logopedsko-defektološki centar Jolović u Višnjičkoj Banji. Deci od najranijeg uzrasta do školskih dana pružamo logopedsku i defektološku podršku, kroz individualan pristup, igru i stručno osmišljene aktivnosti.",
    call: "Pozovite",
    whatsappText: "Zdravo, želim da zakažem besplatnu konsultaciju.",
    note: "Prva konsultacija je besplatna, traje 45 minuta i ni na šta vas ne obavezuje.",
    chips: ["Višnjička Banja", "Logopedija i defektologija", "Logoped i onlajn"],
    sticker: ["Prva", "konsultacija", "besplatna"],
    imageAlt: "Ilustracija: logoped i mama sede na šarenom tepihu sa devojčicom koja pokazuje sličicu jabuke",
    tiles: ["R", "Š", "L"],
  },

  concerns: {
    kicker: "Da li vas nešto brine?",
    titleBefore: "Prepoznajete li ",
    titleMark: "svoje dete",
    titleAfter: "?",
    lead: "Svako dete ima svoj tempo. Ipak, ako vas nešto brine, ne morate da čekate određeni uzrast ili da teškoća postane izraženija.",
    groups: [
      {
        title: "Do 3 godine",
        sub: "najraniji razvoj",
        items: [
          "Sa dve godine izgovara tek nekoliko reči",
          "Ne odaziva se na ime i retko pokazuje šta želi",
          "Slabo razume jednostavne zahteve, poput „donesi loptu“",
        ],
      },
      {
        title: "Predškolski uzrast",
        sub: "od 3 do 7 godina",
        items: [
          "Ne izgovara pravilno glasove poput R, L, Š ili Ž",
          "Teško se izražava, koristi malo reči ili kratke rečenice",
          "Teško zadržava pažnju i brzo odustaje od igre",
        ],
      },
      {
        title: "Školski uzrast",
        sub: "od 7 godina",
        items: [
          "Muči se sa čitanjem i pisanjem",
          "Teško razume pročitano ili pamti gradivo",
          "Teže se organizuje i ne uči samostalno",
        ],
      },
    ],
    help: {
      title: "Niste sigurni da li detetu treba logoped ili defektolog?",
      text: "Ne morate to sami da znate. Opišite nam šta primećujete, a kroz razgovor ćemo vas usmeriti ka odgovarajućoj podršci. Ako već imate nalaz, ponesite ga.",
      call: "Pozovite",
      viber: "Pišite na Viber",
    },
  },

  services: {
    kicker: "Usluge",
    titleBefore: "Logopedija i defektologija ",
    titleMark: "na jednom mestu",
    lead: "Govor, pažnja, mišljenje i učenje su povezani, zato ih kod nas posmatramo zajedno.",
    items: [
      {
        title: "Logopedija",
        sub: "Govor, jezik i komunikacija, od najranijeg uzrasta do škole",
        list: [
          "Rani govorno-jezički razvoj i kašnjenje u govoru",
          "Razumevanje govora, izražavanje i rečnik",
          "Korekcija izgovora glasova",
        ],
      },
      {
        title: "Defektologija",
        sub: "Sposobnosti i veštine važne za svakodnevicu, komunikaciju i učenje",
        list: [
          "Pažnja, koncentracija i pamćenje",
          "Mišljenje, zaključivanje i kognitivne sposobnosti",
          "Komunikacija, socijalne veštine i samostalnost",
          "Podrška deci iz spektra autizma i sa intelektualnim teškoćama",
        ],
      },
      {
        title: "Učenje i škola",
        sub: "Veštine za uspešnije učenje i školske obaveze",
        list: [
          "Predčitalačke veštine, čitanje i pisanje",
          "Razumevanje pročitanog i slušanog",
          "Tehnike učenja, organizacija i samostalan rad",
        ],
      },
    ],
    note: "Logopedski tretmani dostupni su uživo i onlajn, putem Zoom-a. Defektološki tretmani održavaju se uživo u centru.",
  },

  steps: {
    kicker: "Kako radimo",
    titleBefore: "Prvi korak je ",
    titleMark: "besplatan",
    freeLabel: "Besplatno · 45 minuta",
    items: [
      {
        title: "Prvi razgovor i upoznavanje",
        text: "Opišete nam šta vas brine i šta ste primetili, a mi kroz igru upoznajemo dete i procenjujemo šta mu je potrebno.",
      },
      {
        title: "Individualni plan rada",
        text: "Postavljamo ciljeve i aktivnosti prema uzrastu, mogućnostima i tempu deteta.",
      },
      {
        title: "Tretmani i saradnja sa roditeljima",
        text: "Redovni tretmani od 45 minuta, uz praćenje napretka. Dobijate smernice i aktivnosti za vežbu kod kuće, a kada je to primereno, možete i da prisustvujete tretmanu.",
      },
    ],
    card: {
      badge: "0 dinara",
      title: "Šta obuhvata besplatna konsultacija?",
      checks: [
        "Razgovor o tome šta primećujete i šta vas brine",
        "Pregled nalaza koje već imate",
        "Upoznavanje i procenu deteta kroz igru",
        "Preporuku: logoped, defektolog ili oba",
        "Predlog plana rada i odgovore na vaša pitanja",
      ],
      chip: "Bez obaveze da nastavite",
      cta: "Zakažite:",
    },
  },

  about: {
    kicker: "O centru",
    titleBefore: "Mesto gde deca ",
    titleMark: "rado dolaze",
    lead:
      "Iza našeg tima stoje stručnjaci koji veruju da svako dete ima svoj tempo, potencijale i način na koji uči. Zato za svako dete biramo aktivnosti prema njegovom razvoju, interesovanjima i mogućnostima.",
    principles: [
      {
        title: "Igra sa ciljem",
        text: "Igra nije sama sebi cilj. Kroz osmišljene aktivnosti dete usvaja nova znanja i veštine, a i ozbiljne zadatke predstavljamo na razumljiv i zanimljiv način.",
      },
      {
        title: "Dete odlazi motivisano",
        text: "Važno nam je da sa tretmana ode zadovoljno i motivisano, sa osećajem da je nešto novo savladalo.",
      },
      {
        title: "Roditelji su deo tima",
        text: "Saradnja stručnjaka, roditelja i deteta pomaže da se naučeno koristi i u svakodnevnom životu.",
      },
    ],
    founderLabel: "Osnivačica centra",
    founderName: "Tijana Jolović, logoped i defektolog",
    founderText:
      "Diplomirala na Fakultetu za specijalnu edukaciju i rehabilitaciju Univerziteta u Beogradu (FASPER). Centar je osnovala sa željom da deca i porodice stručnu podršku dobiju na jednom mestu.",
    imageAlt: "Ilustracija: logoped i defektolog se igra sa dvoje dece kockama i sličicama",
    tile: "A",
  },

  faq: {
    kicker: "Česta pitanja",
    titleBefore: "Pitanja koja roditelji ",
    titleMark: "najčešće",
    titleAfter: " postavljaju",
    items: [
      {
        q: "Kada treba da se javim?",
        a: "Čim vas nešto brine u vezi sa govorom, razumevanjem, pažnjom ili učenjem. Ne morate da čekate određeni uzrast ili da teškoća postane izraženija. Logopedska podrška ima smisla i pre prvih reči, kada se podstiču komunikacija, razumevanje i gestovi.",
      },
      {
        q: "Da li roditelj može da prisustvuje tretmanu?",
        a: "Može, ako to želite i ako je prisustvo roditelja primereno detetu i načinu rada. O tome se dogovaramo zajedno, već na prvom susretu.",
      },
      {
        q: "Da li su mogući onlajn tretmani?",
        a: "Da, logopedski tretmani dostupni su i onlajn, putem Zoom-a. Defektološki tretmani održavaju se uživo u centru.",
      },
      {
        q: "Koliko traje tretman i koliko često dete dolazi?",
        a: "Tretman traje 45 minuta. Učestalost određujemo individualno, prema potrebama deteta i ciljevima rada. Često preporučujemo dva ili više tretmana nedeljno.",
      },
      {
        q: "Koliko vremena je potrebno za napredak?",
        a: "To ne možemo unapred da kažemo, jer je svako dete individua za sebe. Zavisi od tempa deteta, vrste i izraženosti teškoće i kontinuiteta rada. Napredak redovno pratimo i ciljeve prilagođavamo detetu.",
      },
    ],
  },

  contact: {
    kicker: "Kontakt",
    titleBefore: "Zakažite ",
    titleMark: "besplatnu",
    titleAfter: " konsultaciju",
    lead: "Najbrže ćete nas dobiti telefonom ili porukom na Viberu. Ako vam je lakše, ostavite broj i mi ćemo vas pozvati.",
    call: "Pozovite →",
    viber: "Viber",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    hoursLabel: "Radno vreme",
    hoursDays: "Ponedeljak – petak",
    hoursDaysShort: "Pon – pet",
    hoursTime: "10–19 h",
    addressLabel: "Adresa",
    writeLabel: "Pišite nam",
    map: "Otvorite u Google mapama →",
    mapShort: "Mapa →",
  },

  form: {
    title: "Ostavite broj, mi ćemo vas pozvati",
    name: "Vaše ime",
    namePh: "npr. Jelena",
    phone: "Broj telefona",
    phonePh: "06x xxx xxxx",
    age: "Uzrast deteta",
    ageUnit: " (godine)",
    ages: [
      { value: "do 3", suffix: " god." },
      { value: "3–7", suffix: " god." },
      { value: "7–12", suffix: " god." },
      { value: "12+", suffix: " god." },
    ],
    message: "Šta vas brine?",
    messageOptional: "(nije obavezno)",
    messagePh: "Ukratko opišite šta primećujete…",
    submit: "Pošaljite",
    sending: "Šaljemo…",
    promise: "Javljamo se u roku od jednog radnog dana.",
    privacyBefore: "Slanjem prihvatate ",
    privacyLink: "politiku privatnosti",
    privacyAfter: ".",
    successTitle: "Hvala, poruka je stigla!",
    successText: `Javićemo vam se u roku od jednog radnog dana. Ako je hitno, pozovite nas na ${phone}.`,
    errorText: `Poruka nažalost nije poslata. Pokušajte ponovo ili nas pozovite na ${phone}.`,
    invalidText: "Upišite ime i ispravan broj telefona.",
  },

  sticky: { label: "Brzi kontakt", call: "Pozovite", viber: "Viber", whatsapp: "WhatsApp" },

  footer: {
    privacy: "Politika privatnosti",
    cookies: "Podešavanja kolačića",
  },

  consent: {
    text: "Uz vašu saglasnost koristimo kolačiće da bismo merili posetu sajta i uspeh oglasa. Bez saglasnosti sajt radi isto, samo bez merenja.",
    accept: "Prihvatam",
    reject: "Samo neophodni",
    more: "Više o tome",
    label: "Kolačići",
  },

  privacy: {
    title: "Politika privatnosti",
    description: "Kako Logopedsko-defektološki centar Jolović obrađuje podatke iz kontakt forme i kolačića.",
    back: "← Nazad na početnu",
    updated: "Poslednja izmena: decembar 2026.",
    sections: [
      {
        h: "Ko obrađuje podatke",
        p: `Rukovalac podacima je ${site.name}, ${site.address.street}, ${site.address.zip} ${site.address.city}. Za sva pitanja o podacima pišite na ${site.email}.`,
      },
      {
        h: "Koje podatke prikupljamo i zašto",
        p: "Kada popunite formu: ime, broj telefona, uzrast deteta i poruku, ako je napišete. Ove podatke koristimo samo da bismo vas pozvali i dogovorili prvu konsultaciju. Molimo vas da u poruci ne navodite detaljne zdravstvene podatke; o tome ćemo razgovarati lično.",
      },
      {
        h: "Kome se podaci prosleđuju",
        p: "Poruka iz forme stiže nam elektronskom poštom, preko pružaoca usluge slanja e-pošte. Sajt se nalazi na serveru kompanije DigitalOcean. Podatke ne prodajemo i ne ustupamo nikome radi marketinga.",
      },
      {
        h: "Kolačići i merenje",
        p: "Ako to prihvatite, sajt koristi alate kompanija Google (Google Analytics i Google Ads) i Meta (Facebook i Instagram), da bismo znali koliko ljudi poseti sajt i koji oglasi su korisni. Tim kompanijama ne šaljemo sadržaj vaše poruke niti uzrast deteta. Ako ne prihvatite, ne postavljamo kolačiće za merenje i oglase. Izbor možete promeniti preko linka „Podešavanja kolačića“ u dnu stranice.",
      },
      {
        h: "Koliko čuvamo podatke",
        p: "Poruke iz forme čuvamo dok traje naša saradnja, a najduže godinu dana od poslednjeg kontakta, osim ako zakon ne nalaže drugačije.",
      },
      {
        h: "Vaša prava",
        p: "Imate pravo da zatražite uvid u svoje podatke, njihovu ispravku ili brisanje, kao i da povučete saglasnost. Pritužbu možete podneti Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti.",
      },
    ],
  },
};

export type Copy = typeof lat;

const cir: Copy = deepToCyrillic(lat);

export function getCopy(script: Script): Copy {
  return script === "cir" ? cir : lat;
}

export const paths = {
  home: { lat: "/", cir: "/cir" },
  privacy: { lat: "/politika-privatnosti", cir: "/cir/politika-privatnosti" },
} as const;

/** The same page in the other script. */
export const otherScript = (script: Script): Script => (script === "lat" ? "cir" : "lat");

/** Label of the link that switches to the other script, always written in that script. */
export const switchLabel = { lat: "Ћирилица", cir: "Latinica" } as const;
