import type { PrismaClient, Venue } from "@/generated/prisma/client";

const venues = [
  {
    name: "Kaserne Basel",
    address: "Klybeckstrasse 1B, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: "https://kaserne-basel.ch",
    typicalGenres: "indie, alternative, hip-hop, world, eclectic",
    lat: 47.5635704,
    lng: 7.5906264,
  },
  {
    name: "Nordstern",
    address: "Westquaistrasse 19, 4057 Basel",
    neighborhood: "Kleinhüningen",
    website: "https://www.nordstern.com",
    typicalGenres: "techno, house",
    lat: 47.5835,
    lng: 7.58679,
  },
  {
    name: "Kaschemme",
    address: "Lehenmattstrasse 353, 4052 Basel",
    neighborhood: "St. Jakob",
    website: "https://www.kaschemme.ch",
    typicalGenres: "techno, rock, rap, eclectic",
    lat: 47.535,
    lng: 7.602,
  },
  {
    name: "Hirscheneck",
    address: "Lindenberg 23, 4058 Basel",
    neighborhood: "Kleinbasel",
    website: "https://www.hirscheneck.ch",
    typicalGenres: "punk, DIY, live bands, DJ",
    lat: 47.5590081,
    lng: 7.5952305,
  },
  {
    name: "Volkshaus Basel",
    address: "Rebgasse 12-14, 4058 Basel",
    neighborhood: "Kleinbasel",
    website: "https://volkshaus-basel.ch",
    typicalGenres: "concerts, jazz, eclectic",
    lat: 47.561175,
    lng: 7.593619,
  },
  {
    name: "Das Viertel",
    address: "Münchensteinerstrasse 81, 4052 Basel",
    neighborhood: "Dreispitz",
    website: "https://www.dasviertel.ch",
    typicalGenres: "electronic, techno, house",
    lat: 47.5407,
    lng: 7.60578,
  },
  // The venues below were pulled from denkmal.org (denkmal.org/en/basel), a
  // non-commercial, locals-run Basel event calendar, along with the events
  // further down that reference them.
  {
    name: "basso",
    address: "Elsässerrheinweg 101, 4056 Basel",
    neighborhood: "St. Johann",
    website: "https://www.bassoverse.space/",
    typicalGenres: "eclectic",
    lat: 47.57246,
    lng: 7.58363,
  },
  {
    name: "Bird's Eye",
    address: "Kohlenberg 20, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "http://www.birdseye.ch/",
    typicalGenres: "jazz",
    lat: 47.555,
    lng: 7.58751,
  },
  {
    name: "Brasilea",
    address: "Westquaistrasse 39, 4019 Basel",
    neighborhood: "Kleinhüningen",
    website: "http://www.brasilea.com/",
    typicalGenres: "ambient, eclectic",
    lat: 47.586,
    lng: 7.58812,
  },
  {
    name: "Haus zum Kirschgarten",
    address: "Elisabethenstrasse 27, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "http://www.hmb.ch/museum-wohnkultur.html",
    typicalGenres: "klassik",
    lat: 47.5521,
    lng: 7.59135,
  },
  {
    name: "Heimat",
    address: "Erlenstrasse 59, 4058 Basel",
    neighborhood: "Kleinbasel",
    website: "https://www.facebook.com/heimatbasel/",
    typicalGenres: "techno, house, techhouse",
    lat: 47.569,
    lng: 7.60175,
  },
  {
    name: "HEK",
    address: "Freilager-Platz 9, 4142 Münchenstein",
    neighborhood: "Münchenstein",
    website: "https://www.hek.ch/",
    typicalGenres: "experimental",
    lat: 47.53282,
    lng: 7.609796,
  },
  {
    name: "Nebel",
    address: "Sperrstrasse 94, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: "http://nebel.cloud/",
    typicalGenres: "hard techno, trance, house",
    lat: 47.5657,
    lng: 7.59645,
  },
  {
    name: "Parterre One",
    address: "Klybeckstrasse 1B, 4055 Basel",
    neighborhood: "Kleinbasel",
    website: "https://www.parterre-one.ch/de/musik-kultur/one-kultur/programm",
    typicalGenres: "amapiano, dancehall, afrobeat",
    lat: 47.5637,
    lng: 7.59108,
  },
  {
    name: "Renée",
    address: "Klingental 18, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: "http://www.renee.ch",
    typicalGenres: "disco, psychedelic, eclectic",
    lat: 47.5626,
    lng: 7.59137,
  },
  {
    name: "Schall und Rauch",
    address: "Rheingasse 25, Basel",
    neighborhood: "Kleinbasel",
    website: "https://www.facebook.com/schallundrauchbar/",
    typicalGenres: "eclectic",
    lat: 47.560078,
    lng: 7.592279,
  },
  {
    name: "Sommercasino",
    address: "Münchensteinerstrasse 1, 4052 Basel",
    neighborhood: "Gundeldingen",
    website: "https://www.facebook.com/sommercasino/",
    typicalGenres: "hip-hop, post rock, eclectic",
    lat: 47.5474,
    lng: 7.59858,
  },
  {
    name: "Sudhaus",
    address: "Burgweg 7, 4058 Basel",
    neighborhood: "Kleinbasel",
    website: "https://sudhaus.ch/",
    typicalGenres: "indie rock",
    lat: 47.5582,
    lng: 7.60104,
  },
  {
    name: "Tiki-Bar",
    address: "Klybeckstrasse 241, Basel",
    neighborhood: "Kleinbasel",
    website: "http://www.tiki-bar.ch/",
    typicalGenres: "rock",
    lat: 47.5758,
    lng: 7.58832,
  },
  {
    name: "Atlantis",
    address: "Klosterberg 13, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "https://atlantis-basel.ch/",
    typicalGenres: "rock, blues",
    lat: 47.552,
    lng: 7.59057,
  },
  {
    name: "Kuppel",
    address: "Nachtigallenwäldeli 9/10, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "https://kuppel-basel.ch/",
    typicalGenres: "mashup, charts",
    lat: 47.5498,
    lng: 7.58411,
  },
  {
    name: "Quartierzentrum Union",
    address: "Klybeckstrasse 95, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: null,
    typicalGenres: "open format",
    lat: 47.568882,
    lng: 7.5901537,
  },
  {
    name: "Zazaa Social Club",
    address: "Feldbergstrasse 71, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: null,
    typicalGenres: "reggae, soul",
    lat: 47.56666,
    lng: 7.592423,
  },
  {
    name: "sunbeach",
    address: "Reinacherstr. 3, 4142 Münchenstein",
    neighborhood: "Münchenstein",
    website: "https://sunbea.ch/lokalitaeten/",
    typicalGenres: "rock",
    lat: 47.53021,
    lng: 7.605872,
  },
  // Added from a later denkmal.org pull (see absoluteSampleEvents below).
  {
    name: "Hula Club",
    address: "Sperrstrasse 97, 4057 Basel",
    neighborhood: "Kleinbasel",
    website: "http://hula-club.ch/",
    typicalGenres: "blues",
    lat: 47.566,
    lng: 7.59663,
  },
  {
    name: "kHaus",
    address: "Kasernenhof 8, 4058 Basel",
    neighborhood: "Kleinbasel",
    website: "https://www.khaus.ch/de/",
    typicalGenres: "pop, avant-garde",
    lat: 47.562828,
    lng: 7.589202,
  },
  {
    name: "Quartiertreffpunkt LoLa",
    address: "Lothringerstrasse 63, 4056 Basel",
    neighborhood: "St. Johann",
    website: "http://www.quartiertreffpunktebasel.ch/lola/",
    typicalGenres: "folk",
    lat: 47.5684,
    lng: 7.57715,
  },
  {
    name: "Z7",
    address: "Kraftwerkstrasse 7, 4133 Pratteln",
    neighborhood: "Pratteln",
    website: "http://www.z-7.ch/",
    typicalGenres: "rock, hard rock",
    lat: 47.5273,
    lng: 7.69416,
  },
  {
    name: "Barakuba",
    address: "Basel",
    neighborhood: "Gundeldingen",
    website: "http://www.barakuba.ch/",
    typicalGenres: "mundart",
    lat: 47.5409,
    lng: 7.59317,
  },
  {
    name: "Fauteuil",
    address: "Spalenberg 12, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "http://www.fauteuil.ch",
    typicalGenres: "pop, cabaret",
    lat: 47.5573,
    lng: 7.58644,
  },
  {
    name: "Stadtcasino",
    address: "Steinenberg 14, 4051 Basel",
    neighborhood: "Altstadt Grossbasel",
    website: "http://www.casinobasel.ch/",
    typicalGenres: "klassik",
    lat: 47.5543,
    lng: 7.58941,
  },
  {
    name: "H95 Raum für Kultur",
    address: "Horburgstrasse 95, Basel",
    neighborhood: "Kleinbasel",
    website: "http://www.facebook.com/h95info",
    typicalGenres: "klassik, eclectic",
    lat: 47.5717,
    lng: 7.59635,
  },
  {
    name: "Corrientes",
    address: "Dornacherstrasse 192, 4053 Basel",
    neighborhood: "Gundeldingen",
    website: "http://corrientes.ch/",
    typicalGenres: "disco",
    lat: 47.5407,
    lng: 7.59277,
  },
  {
    name: "Bar Futura",
    address: "Westquaistr. 19, 4057 Basel",
    neighborhood: "Kleinhüningen",
    website: "https://www.barfutura.ch/",
    typicalGenres: "techno",
    lat: 47.583748,
    lng: 7.586856,
  },
  {
    name: "LLOS Halle Basel",
    address: "St. Jakobs-Strasse 200/Halle 1, 4052 Basel",
    neighborhood: "St. Jakob",
    website: null,
    typicalGenres: "house, techno",
    lat: 47.543716,
    lng: 7.605127,
  },
];

function daysFromNow(days: number, hour: number, minute = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d;
}

type RelativeSampleEvent = {
  title: string;
  description: string;
  venueName: string;
  tags: string[];
  daysOut: number;
  startHour: number;
  endHour: number;
  price?: string | null;
  infoUrl?: string | null;
  promoter?: string | null;
};

type AbsoluteSampleEvent = {
  title: string;
  description: string;
  venueName: string;
  tags: string[];
  date: string;
  startTime: string;
  endTime?: string | null;
  price?: string | null;
  infoUrl?: string | null;
  promoter?: string | null;
};

// A handful of hand-written demo events, always dated relative to whenever
// the seed runs so the calendar isn't empty on a fresh install.
const relativeSampleEvents: RelativeSampleEvent[] = [
  {
    title: "Concrete Nights: Techno Marathon",
    description:
      "An all-night techno session on the Nordstern's main floor, with a rotating lineup of local and international DJs on the boat's Rhine-facing terrace.",
    venueName: "Nordstern",
    tags: ["techno"],
    daysOut: 3,
    startHour: 23,
    endHour: 6,
    price: "25 CHF",
    infoUrl: "https://www.nordstern.com",
  },
  {
    title: "Kaserne Open Air: Indie Showcase",
    description:
      "Four up-and-coming indie and alternative acts play the Kaserne courtyard as the summer season winds down.",
    venueName: "Kaserne Basel",
    tags: ["indie", "eclectic"],
    daysOut: 5,
    startHour: 20,
    endHour: 23,
    price: "20 CHF",
    infoUrl: "https://kaserne-basel.ch",
  },
  {
    title: "Kaschemme Rooftop Rave",
    description:
      "Outdoor techno and house on the Kaschemme's industrial terrace, with a sunset-to-sunrise lineup.",
    venueName: "Kaschemme",
    tags: ["techno", "house"],
    daysOut: 7,
    startHour: 22,
    endHour: 5,
    price: "18 CHF",
    infoUrl: "https://www.kaschemme.ch",
    promoter: "Kaschemme Kollektiv",
  },
  {
    title: "Hirscheneck Punk Night",
    description:
      "Three DIY punk bands from the Basel underground share the bill in the Hirscheneck's no-frills back room.",
    venueName: "Hirscheneck",
    tags: ["punk", "DIY", "live bands"],
    daysOut: 2,
    startHour: 21,
    endHour: 1,
    price: "15 CHF",
    infoUrl: "https://www.hirscheneck.ch",
  },
  {
    title: "Jazz im Volkshaus",
    description:
      "A late-summer jazz quartet residency in the Volkshaus's historic Rebgasse hall.",
    venueName: "Volkshaus Basel",
    tags: ["jazz", "eclectic"],
    daysOut: 4,
    startHour: 19,
    endHour: 22,
    price: "30 CHF",
    infoUrl: "https://volkshaus-basel.ch",
  },
  {
    title: "Das Viertel: Klub Sessions",
    description:
      "Deep house and electronic selectors take over the Viertel Klub's intimate dancefloor.",
    venueName: "Das Viertel",
    tags: ["house", "experimental"],
    daysOut: 9,
    startHour: 22,
    endHour: 4,
    price: "20 CHF",
    infoUrl: "https://www.dasviertel.ch",
    promoter: "Viertel Gastro",
  },
];

// Real, currently-listed events pulled from denkmal.org/en/basel (a
// non-commercial, locals-run Basel event calendar). Dated to their actual
// listed date/time rather than relative to the seed run, since they're
// real events, not demo placeholders. Pulled 2026-09-14; denkmal.org had
// nothing listed for that day itself, so this covers the 15th through the
// 19th (the last day with any listings in that pull).
const absoluteSampleEvents: AbsoluteSampleEvent[] = [
  {
    title: "Argot Lunaire",
    description: "Argot Lunaire — via Denkmal.org.",
    venueName: "Bird's Eye",
    tags: ["jazz"],
    date: "2026-09-15",
    startTime: "2026-09-15T20:30:00+02:00",
    endTime: "2026-09-15T23:00:00+02:00",
    infoUrl: "http://www.birdseye.ch/",
  },
  {
    title: "Bluesalot",
    description: "Bluesalot — via Denkmal.org.",
    venueName: "Hula Club",
    tags: ["blues"],
    date: "2026-09-15",
    startTime: "2026-09-15T20:00:00+02:00",
    infoUrl: "http://hula-club.ch/",
  },
  {
    title: "Dimikio",
    description: "Dimikio — via Denkmal.org.",
    venueName: "kHaus",
    tags: ["pop", "avant-garde"],
    date: "2026-09-15",
    startTime: "2026-09-15T12:15:00+02:00",
    endTime: "2026-09-15T12:50:00+02:00",
    infoUrl: "https://www.khaus.ch/de/",
  },
  {
    title: "Deconstructing Nora",
    description: "Deconstructing Nora — via Denkmal.org.",
    venueName: "Sommercasino",
    tags: ["performance"],
    date: "2026-09-15",
    startTime: "2026-09-15T19:30:00+02:00",
    infoUrl: "https://sommercasino.ch/events/deconstructing-nora-4/",
  },
  {
    title: "Argot Lunaire",
    description: "Argot Lunaire — via Denkmal.org.",
    venueName: "Bird's Eye",
    tags: ["jazz"],
    date: "2026-09-16",
    startTime: "2026-09-16T20:30:00+02:00",
    endTime: "2026-09-16T23:00:00+02:00",
    infoUrl: "http://www.birdseye.ch/",
  },
  {
    title: "Scandi Jam & Dance",
    description: "Scandi Jam & Dance — via Denkmal.org.",
    venueName: "Quartiertreffpunkt LoLa",
    tags: ["folk"],
    date: "2026-09-16",
    startTime: "2026-09-16T19:00:00+02:00",
    endTime: "2026-09-16T22:00:00+02:00",
    infoUrl: "http://www.quartiertreffpunktebasel.ch/lola/",
  },
  {
    title: "Amber Eve",
    description: "Amber Eve — via Denkmal.org.",
    venueName: "Schall und Rauch",
    tags: ["burlesque"],
    date: "2026-09-16",
    startTime: "2026-09-16T20:00:00+02:00",
    infoUrl:
      "https://schallundrauchbar.ch/index.php/19-09-2026-amber-eve-cozy-cabaret-show",
  },
  {
    title: "Deconstructing Nora",
    description: "Deconstructing Nora — via Denkmal.org.",
    venueName: "Sommercasino",
    tags: ["performance"],
    date: "2026-09-16",
    startTime: "2026-09-16T19:30:00+02:00",
    infoUrl: "https://sommercasino.ch/events/deconstructing-nora-5/",
  },
  {
    title: "Strange Kind Of Women",
    description: "Strange Kind Of Women — via Denkmal.org.",
    venueName: "Z7",
    tags: ["rock"],
    date: "2026-09-16",
    startTime: "2026-09-16T20:00:00+02:00",
  },
  {
    title: "Songwriter Slam",
    description: "Songwriter Slam — via Denkmal.org.",
    venueName: "Atlantis",
    tags: ["singer-songwriter"],
    date: "2026-09-17",
    startTime: "2026-09-17T20:30:00+02:00",
    endTime: "2026-09-17T22:30:00+02:00",
    infoUrl: "https://atlantis-basel.ch/veranstaltung/songwriter-slam-26-27-1-akt/",
  },
  {
    title: "Irma Krebs",
    description: "Irma Krebs — via Denkmal.org.",
    venueName: "Barakuba",
    tags: ["mundart"],
    date: "2026-09-17",
    startTime: "2026-09-17T20:00:00+02:00",
    infoUrl: "http://www.barakuba.ch/",
  },
  {
    title: "Tobias Haug Quintet",
    description: "Tobias Haug Quintet — via Denkmal.org.",
    venueName: "Bird's Eye",
    tags: ["jazz"],
    date: "2026-09-17",
    startTime: "2026-09-17T20:30:00+02:00",
    endTime: "2026-09-17T23:00:00+02:00",
    infoUrl: "http://www.birdseye.ch/",
  },
  {
    title: "Abba jetzt",
    description: "Abba jetzt — via Denkmal.org.",
    venueName: "Fauteuil",
    tags: ["pop"],
    date: "2026-09-17",
    startTime: "2026-09-17T20:00:00+02:00",
    infoUrl: "http://www.fauteuil.ch",
  },
  {
    title: "Pax Art Awards: Agnes Leclair & Lydia Perrot",
    description: "Pax Art Awards: Agnes Leclair & Lydia Perrot — via Denkmal.org.",
    venueName: "HEK",
    tags: ["electronic"],
    date: "2026-09-17",
    startTime: "2026-09-17T18:00:00+02:00",
    endTime: "2026-09-17T22:00:00+02:00",
    infoUrl: "https://hek.ch/programm/veranstaltungen/pax-art-awards-2026",
  },
  {
    title: "Uptown DJ-Lab",
    description: "Uptown DJ-Lab — via Denkmal.org.",
    venueName: "Kaschemme",
    tags: ["charity"],
    date: "2026-09-17",
    startTime: "2026-09-17T18:00:00+02:00",
    endTime: "2026-09-17T22:00:00+02:00",
    infoUrl: "https://www.kaschemme.ch/programm/260917/djlab",
  },
  {
    title: "Jerogi",
    description: "Jerogi — via Denkmal.org.",
    venueName: "Renée",
    tags: ["electronica", "indie rock", "disco", "britpop"],
    date: "2026-09-17",
    startTime: "2026-09-17T23:00:00+02:00",
    infoUrl: "http://www.renee.ch",
  },
  {
    title: "Jazzkollektiv: Jean-Paul Brodbeck Trio",
    description: "Jazzkollektiv: Jean-Paul Brodbeck Trio — via Denkmal.org.",
    venueName: "Schall und Rauch",
    tags: ["jazz"],
    date: "2026-09-17",
    startTime: "2026-09-17T20:30:00+02:00",
    infoUrl: "https://www.facebook.com/schallundrauchbar/",
  },
  {
    title: "Kammerorchester Basel: Ein Geschenk",
    description: "Kammerorchester Basel: Ein Geschenk — via Denkmal.org.",
    venueName: "Stadtcasino",
    tags: ["klassik"],
    date: "2026-09-17",
    startTime: "2026-09-17T19:30:00+02:00",
    infoUrl: "http://www.casinobasel.ch/",
  },
  {
    title: "Studentenfutter Xxl",
    description: "Studentenfutter Xxl — via Denkmal.org.",
    venueName: "Das Viertel",
    tags: ["open format", "80s", "pop", "charts", "2000"],
    date: "2026-09-17",
    startTime: "2026-09-17T23:00:00+02:00",
    infoUrl: "https://www.facebook.com/viertelklubbasel/",
  },
  {
    title: "Pedro Libre",
    description: "Pedro Libre — via Denkmal.org.",
    venueName: "Atlantis",
    tags: ["salsa"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:00:00+02:00",
    infoUrl: "https://atlantis-basel.ch/",
  },
  {
    title: "Club Futura: Luis Cruz, Shaka, Algo Rytm",
    description: "Club Futura: Luis Cruz, Shaka, Algo Rytm — via Denkmal.org.",
    venueName: "Bar Futura",
    tags: ["techno"],
    date: "2026-09-18",
    startTime: "2026-09-18T21:00:00+02:00",
    infoUrl: "https://www.barfutura.ch/",
  },
  {
    title: "Agnas Bros",
    description: "Agnas Bros — via Denkmal.org.",
    venueName: "Bird's Eye",
    tags: ["jazz"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:30:00+02:00",
    endTime: "2026-09-18T23:00:00+02:00",
    infoUrl: "http://www.birdseye.ch/",
  },
  {
    title: "Danzeria",
    description: "Danzeria — via Denkmal.org.",
    venueName: "Corrientes",
    tags: ["disco"],
    date: "2026-09-18",
    startTime: "2026-09-18T21:30:00+02:00",
    infoUrl: "http://corrientes.ch/",
  },
  {
    title: "Abba jetzt",
    description: "Abba jetzt — via Denkmal.org.",
    venueName: "Fauteuil",
    tags: ["pop"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:00:00+02:00",
    infoUrl: "http://www.fauteuil.ch",
  },
  {
    title: "Dostojewskij auf dem Weg nach Basel",
    description: "Dostojewskij auf dem Weg nach Basel — via Denkmal.org.",
    venueName: "H95 Raum für Kultur",
    tags: ["klassik"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:00:00+02:00",
    infoUrl: "http://www.facebook.com/h95info",
  },
  {
    title: "Escargot",
    description: "Escargot — via Denkmal.org.",
    venueName: "Heimat",
    tags: ["hard techno"],
    date: "2026-09-18",
    startTime: "2026-09-18T23:00:00+02:00",
    infoUrl: "https://www.facebook.com/heimatbasel/",
  },
  {
    title: "Housekeeping",
    description: "Housekeeping — via Denkmal.org.",
    venueName: "Kaschemme",
    tags: ["house"],
    date: "2026-09-18",
    startTime: "2026-09-18T23:00:00+02:00",
    endTime: "2026-09-19T05:00:00+02:00",
    infoUrl: "https://www.kaschemme.ch/programm/2026/9/18/housekeeping-vol05",
  },
  {
    title: "Planet 90s: DJ Fadda Sangdom",
    description: "Planet 90s: DJ Fadda Sangdom — via Denkmal.org.",
    venueName: "Parterre One",
    tags: ["90s"],
    date: "2026-09-18",
    startTime: "2026-09-18T22:00:00+02:00",
    infoUrl: "https://www.parterre-one.ch/de/musik-kultur/one-kultur/programm",
  },
  {
    title: "Dysfunct",
    description: "Dysfunct — via Denkmal.org.",
    venueName: "Renée",
    tags: ["house", "italo disco", "80s", "wave"],
    date: "2026-09-18",
    startTime: "2026-09-18T23:00:00+02:00",
    infoUrl: "http://www.renee.ch",
  },
  {
    title: "DJ B-Sslap",
    description: "DJ B-Sslap — via Denkmal.org.",
    venueName: "Schall und Rauch",
    tags: ["pop", "hiphop", "latin", "afro", "rock", "arabic"],
    date: "2026-09-18",
    startTime: "2026-09-18T22:00:00+02:00",
    infoUrl:
      "https://schallundrauchbar.ch/index.php/18-09-2026-dj-ribose-electronic-friday",
  },
  {
    title: "Ü50 Party",
    description: "Ü50 Party — via Denkmal.org.",
    venueName: "Sudhaus",
    tags: ["pop", "90s", "70s", "60s", "80s"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:00:00+02:00",
    infoUrl: "https://sudhaus.ch/",
  },
  {
    title: "End of Season: DJ La Biche, DJ Schmackes",
    description: "End of Season: DJ La Biche, DJ Schmackes — via Denkmal.org.",
    venueName: "Tiki-Bar",
    tags: ["soul", "funk", "rock", "reggae"],
    date: "2026-09-18",
    startTime: "2026-09-18T22:00:00+02:00",
    infoUrl: "https://www.tiki-bar.ch",
  },
  {
    title: "Hits – The One and Only: Disco Dave, Hensen & Yansen",
    description: "Hits – The One and Only: Disco Dave, Hensen & Yansen — via Denkmal.org.",
    venueName: "Das Viertel",
    tags: ["90s", "pop", "2000", "charts"],
    date: "2026-09-18",
    startTime: "2026-09-18T23:00:00+02:00",
    infoUrl: "https://www.facebook.com/viertelklubbasel/",
  },
  {
    title: "Strange Kind of Women",
    description: "Strange Kind of Women — via Denkmal.org.",
    venueName: "Z7",
    tags: ["hard rock"],
    date: "2026-09-18",
    startTime: "2026-09-18T20:00:00+02:00",
  },
  {
    title: "LLOS TT OPEN Grandé Afterparty: Raketazo Club DJ Kollektiv",
    description:
      "LLOS TT OPEN Grandé Afterparty: Raketazo Club DJ Kollektiv — via Denkmal.org.",
    venueName: "LLOS Halle Basel",
    tags: ["house", "techno"],
    date: "2026-09-19",
    startTime: "2026-09-19T22:00:00+02:00",
    endTime: "2026-09-20T04:00:00+02:00",
    infoUrl:
      "https://eventfrog.ch/de/p/partys/house-techno/llos-tt-open-september-grande-afterparty-7481457361141379616.html",
  },
];

export async function seedDatabase(prisma: PrismaClient) {
  const venueRecords: Venue[] = [];
  for (const v of venues) {
    const venue = await prisma.venue.upsert({
      where: { name: v.name },
      update: { ...v, status: "approved" },
      create: { ...v, status: "approved" },
    });
    venueRecords.push(venue);
  }

  const byName = (name: string) => {
    const venue = venueRecords.find((v) => v.name === name);
    if (!venue) throw new Error(`Seed event references unknown venue "${name}"`);
    return venue;
  };

  const allTagNames = new Set<string>();
  for (const e of [...relativeSampleEvents, ...absoluteSampleEvents]) {
    for (const t of e.tags) allTagNames.add(t.toLowerCase());
  }

  const tagRecords: Record<string, { id: string }> = {};
  for (const name of allTagNames) {
    const tag = await prisma.tag.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    tagRecords[name] = tag;
  }

  let created = 0;

  for (const e of relativeSampleEvents) {
    const date = daysFromNow(e.daysOut, 0);
    const startTime = daysFromNow(e.daysOut, e.startHour);
    const endTime =
      e.endHour < e.startHour
        ? daysFromNow(e.daysOut + 1, e.endHour)
        : daysFromNow(e.daysOut, e.endHour);
    const venue = byName(e.venueName);

    const existing = await prisma.event.findFirst({
      where: { title: e.title, venueId: venue.id },
    });
    if (existing) continue;

    await prisma.event.create({
      data: {
        title: e.title,
        description: e.description,
        date,
        startTime,
        endTime,
        venueId: venue.id,
        price: e.price ?? null,
        infoUrl: e.infoUrl ?? null,
        promoter: e.promoter ?? null,
        status: "approved",
        tags: {
          create: e.tags.map((t) => ({ tagId: tagRecords[t.toLowerCase()].id })),
        },
      },
    });
    created += 1;
  }

  for (const e of absoluteSampleEvents) {
    const startTime = new Date(e.startTime);
    const date = new Date(e.date);
    const endTime = e.endTime ? new Date(e.endTime) : null;
    const venue = byName(e.venueName);

    const existing = await prisma.event.findFirst({
      where: { title: e.title, venueId: venue.id, date },
    });
    if (existing) continue;

    await prisma.event.create({
      data: {
        title: e.title,
        description: e.description,
        date,
        startTime,
        endTime,
        venueId: venue.id,
        price: e.price ?? null,
        infoUrl: e.infoUrl ?? null,
        promoter: e.promoter ?? null,
        status: "approved",
        tags: {
          create: e.tags.map((t) => ({ tagId: tagRecords[t.toLowerCase()].id })),
        },
      },
    });
    created += 1;
  }

  return {
    venues: venueRecords.length,
    tags: Object.keys(tagRecords).length,
    eventsCreated: created,
  };
}
