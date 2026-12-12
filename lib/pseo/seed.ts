import type { PseoDestination } from "@/lib/pseo/types";

/**
 * Versioned pSEO catalog. Mirrors Supabase `pseo_destinations`.
 * Only `isIndexed: true` rows are sitemapped / statically generated for crawl.
 */
export const PSEO_DESTINATIONS: PseoDestination[] = [
  // ——— Wave A (index first) ———
  {
    slug: "turkey",
    plansPath: "/plans/turkey",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Turkcell",
    secondaryCarrier: "Vodafone TR",
    apnName: "internet",
    apnNotes: "Most travel eSIMs auto-configure APN. If data stalls, set APN to internet and enable data roaming on the eSIM line only.",
    supportedFrequencies: "5G / 4G LTE (bands vary by city; Istanbul & Antalya usually strongest)",
    popularCities: ["Istanbul", "Ankara", "Antalya", "Izmir", "Cappadocia"],
    locales: {
      en: {
        countryName: "Turkey",
        intro:
          "Turkey eSIM for travel keeps data ready from Istanbul’s metro to Aegean coasts and Cappadocia day trips—without home-carrier roaming. Install before you fly so maps and rides work when you leave IST or SAW.",
        roamingTip:
          "Turn off your home SIM’s data; keep it for WhatsApp calls if needed. Enable data roaming only on the NoorLink eSIM. Metro Wi‑Fi is common in Istanbul, but ferries and intercity buses are where prepaid data pays off.",
        faqDataHint:
          "For Istanbul plus a coast or Cappadocia loop, most travelers are fine on 5–10 GB for a week of maps, BiTaksi/Uber, and messaging. Pick a larger pack if you hotspot a laptop on long bus rides between cities.",
      },
      ar: {
        countryName: "تركيا",
        intro:
          "تركيا من أكثر وجهات شرائح eSIM طلباً للمسافرين من الخليج وأوروبا. شريحة سفر محلية تجنّبك تجوال الشبكة المكلف بين إسطنبول والساحل وكابدوكيا.",
        roamingTip:
          "عطّل بيانات شريحتك الأساسية وفعّل تجوال البيانات على شريحة NoorLink فقط. شبكات المترو في إسطنبول جيدة، لكن الحافلات والعبارات تحتاج بيانات موثوقة.",
      },
      es: {
        countryName: "Turquía",
        intro:
          "Turquía es una de las rutas eSIM con más demanda desde Europa y el Golfo. Una eSIM de viaje evita el roaming caro entre Estambul, la costa y Capadocia.",
        roamingTip:
          "Desactiva los datos de tu SIM habitual y activa el roaming solo en la eSIM de NoorLink. El metro de Estambul tiene Wi‑Fi, pero buses y ferris necesitan datos estables.",
      },
    },
  },
  {
    slug: "thailand",
    plansPath: "/plans/thailand",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "AIS",
    secondaryCarrier: "TrueMove H",
    apnName: "internet",
    apnNotes: "Thai networks usually push APN automatically. If MMS or data fails after landing, toggle airplane mode once, then confirm APN internet on the eSIM.",
    supportedFrequencies: "5G / 4G LTE (Bangkok & Phuket 5G coverage is strong; islands may drop to 4G)",
    popularCities: ["Bangkok", "Chiang Mai", "Phuket", "Pattaya", "Krabi"],
    locales: {
      en: {
        countryName: "Thailand",
        intro:
          "Thailand eSIM for travel means maps, Grab, and boarding passes work from BTS rides in Bangkok to southern island hops—without a tourist SIM desk after landing at BKK or DMK.",
        roamingTip:
          "Install on Wi‑Fi before you fly. After landing at BKK or DMK, select the eSIM as your mobile data line. Grab and Google Maps work best on 4G/5G — café Wi‑Fi alone is not enough between neighborhoods.",
        faqDataHint:
          "Bangkok-to-islands trips burn Grab and maps data; 5–10 GB covers most one- to two-week visits. Step up if you upload photos daily or share hotspot with a companion on island ferries.",
      },
    },
  },
  {
    slug: "mexico",
    plansPath: "/plans/mexico",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Telcel",
    secondaryCarrier: "Movistar MX",
    apnName: "internet.itelcel.com",
    apnNotes: "Telcel-profile eSIMs often use internet.itelcel.com. If your plan’s QR sets APN automatically, leave it. Manual fallback: internet.itelcel.com with APN type default.",
    supportedFrequencies: "5G / 4G LTE (CDMX, Monterrey, Cancún strong; rural Yucatán may be 4G/3G)",
    popularCities: ["Mexico City", "Cancún", "Guadalajara", "Monterrey", "Tulum"],
    locales: {
      en: {
        countryName: "Mexico",
        intro:
          "Mexico eSIM for travel covers dense city 5G and beach-town 4G on Telcel-class networks—from CDMX metros to Cancún transfers—without US or Canada roaming rates.",
        roamingTip:
          "At MEX or CUN, enable the eSIM data line before you leave the terminal. Uber and airport Wi‑Fi help, but highway and cenote days need your own data.",
        faqDataHint:
          "CDMX or Cancún weeks with Uber and WhatsApp usually fit 3–5 GB. Road trips toward Tulum or the Yucatán need offline maps plus 10 GB+ when cellular drops between towns.",
      },
      es: {
        countryName: "México",
        intro:
          "México mezcla 5G en ciudades grandes y 4G en destinos de playa. Una eSIM de viaje con cobertura tipo Telcel evita el roaming caro desde el AICM hasta Cancún.",
        roamingTip:
          "Activa la eSIM como línea de datos al aterrizar. Uber y el Wi‑Fi del aeropuerto ayudan, pero carretera y cenotes requieren tus propios datos.",
      },
    },
  },
  {
    slug: "colombia",
    plansPath: "/plans/colombia",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Claro",
    secondaryCarrier: "Movistar CO",
    apnName: "internet.comcel.com.co",
    apnNotes: "Claro-profile APNs commonly use internet.comcel.com.co. Keep data roaming on for the eSIM only; leave the home SIM on voice/SMS if you need 2FA.",
    supportedFrequencies: "4G LTE / expanding 5G (Bogotá & Medellín strongest)",
    popularCities: ["Bogotá", "Medellín", "Cartagena", "Cali", "Santa Marta"],
    locales: {
      en: {
        countryName: "Colombia",
        intro:
          "Colombia’s cities are steep and transit-heavy — Bogotá TransMilenio, Medellín metros, Cartagena walks. A prepaid travel eSIM beats buying a stall SIM after a long flight.",
        roamingTip:
          "Altitude and rain can soften speeds in the Andes. Download offline maps for day trips; keep the eSIM for live navigation in Bogotá and Medellín.",
      },
      es: {
        countryName: "Colombia",
        intro:
          "Las ciudades de Colombia son exigentes con el tránsito: TransMilenio, metro de Medellín, casco de Cartagena. Una eSIM de viaje evita comprar SIM en el aeropuerto tras un vuelo largo.",
        roamingTip:
          "En los Andes la lluvia puede bajar la velocidad. Descarga mapas offline y reserva la eSIM para navegación en Bogotá y Medellín.",
      },
    },
  },
  {
    slug: "dominican-republic",
    plansPath: "/plans/dominican-republic",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Claro DO",
    secondaryCarrier: "Altice",
    apnName: "internet.ideafoon.com.do",
    apnNotes: "Resort Wi‑Fi is unreliable outside the lobby. Ensure the eSIM APN is set and data roaming is on for that line before the resort shuttle.",
    supportedFrequencies: "4G LTE (Punta Cana & Santo Domingo best; remote beaches thinner)",
    popularCities: ["Punta Cana", "Santo Domingo", "Puerto Plata", "La Romana", "Samaná"],
    locales: {
      en: {
        countryName: "Dominican Republic",
        intro:
          "Dominican trips are airport-to-resort heavy. A travel eSIM keeps transfers, WhatsApp with drivers, and boarding passes alive when hotel Wi‑Fi drops between lobbies and beaches.",
        roamingTip:
          "Install before you fly. On the PUJ road, do not rely on café Wi‑Fi — keep eSIM data on for navigation and ride apps.",
      },
      es: {
        countryName: "República Dominicana",
        intro:
          "Los viajes a RD suelen ser aeropuerto–resort. Una eSIM mantiene traslados, WhatsApp y tarjetas de embarque cuando el Wi‑Fi del hotel falla entre lobby y playa.",
        roamingTip:
          "Instálala antes de volar. En la ruta a PUJ no dependas del Wi‑Fi: deja los datos de la eSIM activos para mapas y apps de transporte.",
      },
    },
  },
  {
    slug: "egypt",
    plansPath: "/plans/egypt",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Vodafone Egypt",
    secondaryCarrier: "Orange EG",
    apnName: "internet.vodafone.net",
    apnNotes: "If data does not start after landing in CAI, toggle the eSIM line off/on and confirm APN internet.vodafone.net (or the value your QR provisioned).",
    supportedFrequencies: "4G LTE / selective 5G (Cairo & Alexandria denser; Nile cruise segments weaker)",
    popularCities: ["Cairo", "Giza", "Luxor", "Aswan", "Hurghada"],
    locales: {
      en: {
        countryName: "Egypt",
        intro:
          "Egypt eSIM for travel is simpler than airport SIM queues after CAI immigration—data ready from Cairo traffic to Nile corridors and Red Sea resorts like Hurghada.",
        roamingTip:
          "Keep offline maps for Giza and Luxor temple days. Use eSIM data for Uber/Careem in Cairo and for hotel confirmations in Hurghada.",
        faqDataHint:
          "Cairo plus Giza days lean on Careem and maps—3–5 GB suits a short city stay. Nile or Red Sea add-ons are safer at 10 GB when hotel Wi‑Fi is slow and you still need transfers.",
      },
      ar: {
        countryName: "مصر",
        intro:
          "برامج مصر تنتقل من زحام القاهرة إلى النيل والبحر الأحمر. شريحة eSIM للسفر أسهل من طوابير شراء SIM بعد الجوازات.",
        roamingTip:
          "حمّل خرائط دون اتصال للأهرام والأقصر. استخدم بيانات eSIM لتطبيقات النقل في القاهرة وتأكيد الفنادق في الغردقة.",
      },
    },
  },
  {
    slug: "uae",
    plansPath: "/plans/uae",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Etisalat (e&)",
    secondaryCarrier: "du",
    apnName: "internet",
    apnNotes: "UAE networks typically auto-provision. Enable data roaming on the eSIM; Dubai Metro and malls have Wi‑Fi but taxis and desert edges need cellular.",
    supportedFrequencies: "5G / 4G LTE (Dubai & Abu Dhabi excellent 5G footprint)",
    popularCities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
    locales: {
      en: {
        countryName: "United Arab Emirates",
        intro:
          "UAE eSIM for travel avoids bill shock in Dubai and Abu Dhabi—navigation, Careem, and hotel apps stay online from the moment you leave DXB or AUH Wi‑Fi.",
        roamingTip:
          "Land at DXB or AUH with the eSIM already installed. Use it as mobile data from the moment you leave free airport Wi‑Fi.",
        faqDataHint:
          "Dubai city breaks with Careem and mall days often fit 3–5 GB. Desert edges and Abu Dhabi day trips need cellular when metro Wi‑Fi drops—10 GB is the safer pick for a full week.",
      },
      ar: {
        countryName: "الإمارات العربية المتحدة",
        intro:
          "الإمارات وجهة 5G تعتمد على الخرائط وتطبيقات النقل والفنادق في كل تنقّل. شريحة eSIM للسفر تجنّبك صدمة تجوال الشبكة في دبي وأبوظبي.",
        roamingTip:
          "صل إلى دبي أو أبوظبي والشريحة مثبّتة مسبقاً، واستخدمها للبيانات فور مغادرة Wi‑Fi المطار.",
      },
    },
  },
  {
    slug: "morocco",
    plansPath: "/plans/morocco",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Maroc Telecom",
    secondaryCarrier: "Orange MA",
    apnName: "internet.iam.ma", // common IAM profile; plans may override
    apnNotes: "Medina Wi‑Fi is patchy. Set the eSIM as primary data before entering old cities where GPS still needs a signal between riads.",
    supportedFrequencies: "4G LTE (Casablanca, Marrakech, Rabat strongest)",
    popularCities: ["Marrakech", "Casablanca", "Fes", "Rabat", "Tangier"],
    locales: {
      en: {
        countryName: "Morocco",
        intro:
          "Morocco mixes tram cities and medina lanes where offline maps and live pins both matter. A travel eSIM covers airport arrivals and intercity CTM/train days.",
        roamingTip:
          "Download offline maps for Fes and Marrakech medinas. Keep eSIM data for train tickets and ride apps in Casablanca.",
      },
      ar: {
        countryName: "المغرب",
        intro:
          "المغرب يجمع مدناً حديثة وأزقّة مدن قديمة تحتاج خرائط دون اتصال وإشارة حيّة. شريحة eSIM تغطي الوصول والمواصلات بين المدن.",
        roamingTip:
          "حمّل خرائط فاس ومراكش دون اتصال، وأبقِ بيانات eSIM لتذاكر القطار وتطبيقات النقل في الدار البيضاء.",
      },
    },
  },
  {
    slug: "indonesia",
    plansPath: "/plans/indonesia",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Telkomsel",
    secondaryCarrier: "XL Axiata",
    apnName: "internet",
    apnNotes: "Bali and Jakarta coverage differs. If data is slow after landing in DPS, toggle airplane mode; confirm APN internet on the eSIM line.",
    supportedFrequencies: "4G LTE / selective 5G (Jakarta denser; island interiors thinner)",
    popularCities: ["Jakarta", "Denpasar", "Ubud", "Yogyakarta", "Surabaya"],
    locales: {
      en: {
        countryName: "Indonesia",
        intro:
          "Indonesia trips often mean Jakarta connections plus Bali scooters and island boats. A travel eSIM is easier than finding a kiosk that matches your phone’s bands.",
        roamingTip:
          "Install before the long-haul flight. On Bali, expect strong coverage in south tourist corridors and weaker pockets inland — download maps for Ubud day trips.",
      },
    },
  },
  {
    slug: "costa-rica",
    plansPath: "/plans/costa-rica",
    wave: "A",
    isIndexed: true,
    primaryCarrier: "Kölbi (ICE)",
    secondaryCarrier: "Movistar CR",
    apnName: "kolbi3g",
    apnNotes: "Mountain and park coverage can thin out. Keep offline maps for volcano and cloud-forest days; use eSIM data in San José and along main highways.",
    supportedFrequencies: "4G LTE (Central Valley strongest; remote parks limited)",
    popularCities: ["San José", "La Fortuna", "Manuel Antonio", "Tamarindo", "Monteverde"],
    locales: {
      en: {
        countryName: "Costa Rica",
        intro:
          "Costa Rica itineraries swing from San José highways to park gates with weak Wi‑Fi. A travel eSIM keeps navigation and lodge WhatsApp threads alive between stops.",
        roamingTip:
          "Renting a car? Download offline Google Maps for mountain roads. Use eSIM data in towns to re-sync when you have signal.",
      },
      es: {
        countryName: "Costa Rica",
        intro:
          "Los itinerarios en Costa Rica van de carreteras en San José a parques con poco Wi‑Fi. Una eSIM mantiene mapas y WhatsApp entre paradas.",
        roamingTip:
          "Si rentas auto, descarga mapas offline para rutas de montaña. Usa datos eSIM en los pueblos para sincronizar cuando haya señal.",
      },
    },
  },

  // ——— Wave B (content ready, not indexed yet) ———
  {
    slug: "jamaica",
    plansPath: "/plans/jamaica",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Digicel",
    secondaryCarrier: "Flow",
    apnName: "internet",
    apnNotes: "Resort Wi‑Fi is inconsistent. Enable eSIM data before the airport transfer.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Montego Bay", "Kingston", "Ocho Rios", "Negril"],
    locales: {
      en: {
        countryName: "Jamaica",
        intro:
          "Jamaica trips are transfer-heavy between airports and resorts. A travel eSIM covers the gaps hotel Wi‑Fi leaves on the road.",
        roamingTip:
          "Install before you fly into MBJ or KIN. Keep eSIM data on for taxis and offline-to-online map handoffs.",
      },
    },
  },
  {
    slug: "bahamas",
    plansPath: "/plans/bahamas",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "BTC",
    secondaryCarrier: "Aliv",
    apnName: "internet",
    apnNotes: "Island coverage varies; keep eSIM active for ferry and water-taxi days.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Nassau", "Paradise Island", "Freeport", "Exuma"],
    locales: {
      en: {
        countryName: "Bahamas",
        intro:
          "Bahamas travel is island-hopping and cruise-port logistics. A travel eSIM beats relying on port Wi‑Fi alone.",
        roamingTip:
          "Enable the eSIM before leaving the ship or airport shuttle zone.",
      },
    },
  },
  {
    slug: "barbados",
    plansPath: "/plans/barbados",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Flow",
    secondaryCarrier: "Digicel",
    apnName: "internet",
    apnNotes: "Coastal coverage is generally solid; confirm data roaming on the eSIM after landing at BGI.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Bridgetown", "Holetown", "Oistins", "Speightstown"],
    locales: {
      en: {
        countryName: "Barbados",
        intro:
          "Barbados is compact but still needs data for taxis, maps, and boarding passes between beach days.",
        roamingTip:
          "Install on Wi‑Fi before you fly; switch to eSIM data at BGI.",
      },
    },
  },
  {
    slug: "spain",
    plansPath: "/plans/spain",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Movistar",
    secondaryCarrier: "Orange ES",
    apnName: "telefonica.es",
    apnNotes: "EU roaming rules do not replace a travel eSIM if your home plan excludes Spain or caps data.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Madrid", "Barcelona", "Seville", "Valencia", "Malaga"],
    locales: {
      en: {
        countryName: "Spain",
        intro:
          "Spain eSIM for travel keeps AVE tickets, metro maps, and city days online from Madrid to Barcelona and the coast—install before you fly, not at the airport kiosk.",
        roamingTip:
          "Keep eSIM data on between metro stops; station Wi‑Fi drops quickly underground in Madrid and Barcelona.",
        faqDataHint:
          "Madrid–Barcelona AVE trips lean on Renfe and metro apps; 3–5 GB covers a week of city hopping. Add capacity if you work on trains or stream between Sevilla and the coast.",
      },
      es: {
        countryName: "España",
        intro:
          "AVE, metro y días de ciudad en España funcionan mejor con datos desde el primer día.",
        roamingTip:
          "Usa la eSIM en el metro cuando falle el Wi‑Fi de los andenes.",
      },
    },
  },
  {
    slug: "italy",
    plansPath: "/plans/italy",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "TIM",
    secondaryCarrier: "Vodafone IT",
    apnName: "ibox.tim.it",
    apnNotes: "Train travel between cities benefits from onboard data when Wi‑Fi is crowded.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Rome", "Milan", "Florence", "Venice", "Naples"],
    locales: {
      en: {
        countryName: "Italy",
        intro:
          "Italy eSIM for travel keeps Trenitalia tickets, maps, and museum days ready across Rome, Milan, Florence, and Venice—without hunting a plastic SIM after landing.",
        roamingTip:
          "Download offline maps for historic centers; use eSIM for Trenitalia/Italo apps.",
      },
    },
  },
  {
    slug: "france",
    plansPath: "/plans/france",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Orange FR",
    secondaryCarrier: "SFR",
    apnName: "orange",
    apnNotes: "Paris metro Wi‑Fi is uneven; keep eSIM data for RATP and ride apps.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Paris", "Lyon", "Nice", "Marseille", "Bordeaux"],
    locales: {
      en: {
        countryName: "France",
        intro:
          "France eSIM for travel covers Paris metros, TGV connections, and city breaks—install before CDG or ORY so RATP and ride apps work when airport Wi‑Fi ends.",
        roamingTip:
          "Install before CDG/ORY queues; enable eSIM data for airport transit.",
        faqDataHint:
          "Paris metros and RATP days usually fit 3–5 GB for a short stay. TGV legs to Lyon or Nice need data when train Wi‑Fi stalls—10 GB is safer for a two-city week.",
      },
      es: {
        countryName: "Francia",
        intro:
          "Francia es un mercado eSIM fuerte para city breaks y trayectos en TGV.",
        roamingTip:
          "Instálala antes de las colas de CDG/ORY y actívala en el tránsito del aeropuerto.",
      },
    },
  },
  {
    slug: "brazil",
    plansPath: "/plans/brazil",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Vivo",
    secondaryCarrier: "Claro BR",
    apnName: "zap.vivo.com.br",
    apnNotes: "Large cities have strong LTE/5G; confirm APN if data does not attach after landing.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Florianópolis"],
    locales: {
      en: {
        countryName: "Brazil",
        intro:
          "Brazil’s cities reward travelers who land with data for Uber and maps already working.",
        roamingTip:
          "Enable eSIM data before leaving GRU or GIG terminals.",
      },
      es: {
        countryName: "Brasil",
        intro:
          "En Brasil conviene aterrizar con datos listos para Uber y mapas.",
        roamingTip:
          "Activa la eSIM antes de salir de las terminales de GRU o GIG.",
      },
    },
  },
  {
    slug: "canada",
    plansPath: "/plans/canada",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "Rogers",
    secondaryCarrier: "Bell",
    apnName: "internet.com",
    apnNotes: "Cross-border USA–Canada trips should use a plan that matches your route; enable the correct eSIM line per country.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
    locales: {
      en: {
        countryName: "Canada",
        intro:
          "Canada city breaks and rockies road trips need highway data that hotel Wi‑Fi cannot cover.",
        roamingTip:
          "Install before YYZ/YVR; keep eSIM on for transit and winter navigation.",
      },
    },
  },
  {
    slug: "saudi-arabia",
    plansPath: "/hajj-umrah",
    wave: "B",
    isIndexed: true,
    primaryCarrier: "STC",
    secondaryCarrier: "Mobily",
    apnName: "jawalnet.com.sa",
    apnNotes: "Pilgrim itineraries should install before travel. Use NoorLink Hajj & Umrah plans for Makkah/Madinah-focused coverage.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Makkah", "Madinah", "Jeddah", "Riyadh"],
    locales: {
      en: {
        countryName: "Saudi Arabia",
        intro:
          "Saudi Arabia eSIM for Umrah and Hajj means reliable data around Makkah and Madinah—use dedicated pilgrimage plans rather than generic roaming, and install before you fly.",
        roamingTip:
          "Install before you fly. Keep your home number for OTP if required; use eSIM for maps and group coordination.",
        faqDataHint:
          "Umrah and Hajj days around the Haramain burn maps and group chats—choose a pilgrimage plan with hotspot if you share data with family. Install before Jeddah or Madinah so you are online before hotel Wi‑Fi.",
      },
      ar: {
        countryName: "المملكة العربية السعودية",
        intro:
          "رحلات الحج والعمرة تحتاج بيانات موثوقة حول الحرمين. استخدم خطط NoorLink المخصّصة بدل التجوال العام.",
        roamingTip:
          "ثبّت الشريحة قبل السفر. أبقِ رقمك الأساسي للتحقق عند الحاجة واستخدم eSIM للخرائط والتنسيق.",
      },
    },
  },

  // ——— Wave C (competitive hubs + catalog expansion) ———
  {
    slug: "usa",
    plansPath: "/plans/usa",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "T-Mobile",
    secondaryCarrier: "AT&T",
    apnName: "fast.t-mobile.com",
    apnNotes: "US coverage is generally automatic. Enable data roaming on the eSIM; keep home SIM off data to avoid bill shock.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["New York", "Los Angeles", "Chicago", "Miami", "San Francisco"],
    locales: {
      en: {
        countryName: "United States",
        intro:
          "USA eSIM for travel covers coast-to-coast trips the moment you leave the gate—rideshares, terminals, and park days without home-carrier roaming bills in New York, LA, or Miami.",
        roamingTip:
          "Install before you fly. Select the eSIM for cellular data at the gate, not after you need maps in arrivals.",
        faqDataHint:
          "NYC or LA city weeks with Uber and maps often fit 3–5 GB. Cross-country road trips need 10 GB+ when navigation stays open for hours between cities.",
      },
    },
  },
  {
    slug: "japan",
    plansPath: "/plans/japan",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "NTT Docomo",
    secondaryCarrier: "SoftBank",
    apnName: "internet",
    apnNotes: "IC card + maps + translate apps need steady data between station Wi‑Fi hops.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Tokyo", "Osaka", "Kyoto", "Fukuoka", "Sapporo"],
    locales: {
      en: {
        countryName: "Japan",
        intro:
          "Japan eSIM for travel keeps Google Maps and translation working between Tokyo, Osaka, and Kyoto stations—install before NRT or HND, not after free airport Wi‑Fi ends.",
        roamingTip:
          "Install before landing at NRT/HND. Enable eSIM data before leaving free airport Wi‑Fi.",
        faqDataHint:
          "Tokyo–Osaka–Kyoto rail hops lean on translation and IC-card apps; 5–10 GB covers most two-week visits. Choose more if you upload heavily or hotspot between station Wi‑Fi gaps.",
      },
    },
  },
  {
    slug: "uk",
    plansPath: "/plans/uk",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "EE",
    secondaryCarrier: "Vodafone UK",
    apnName: "everywhere",
    apnNotes: "Tube Wi‑Fi is limited; keep eSIM data for TfL and ride apps between stations.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["London", "Edinburgh", "Manchester", "Birmingham", "Glasgow"],
    locales: {
      en: {
        countryName: "United Kingdom",
        intro:
          "UK eSIM for travel keeps trains, TfL, and maps online the moment you leave Heathrow or Manchester—switch data on before you go underground.",
        roamingTip:
          "Switch to eSIM data after landing — do not wait until you are underground.",
        faqDataHint:
          "London TfL weeks with maps and messaging usually fit 3–5 GB. Add Scotland or Manchester rail days and pick 10 GB when station Wi‑Fi is unreliable underground.",
      },
    },
  },
  {
    slug: "germany",
    plansPath: "/plans/germany",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Deutsche Telekom",
    secondaryCarrier: "Vodafone DE",
    apnName: "internet.t-d1.de",
    apnNotes: "ICE Wi‑Fi varies; eSIM data covers booking apps and maps on connections.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Berlin", "Munich", "Frankfurt", "Hamburg", "Cologne"],
    locales: {
      en: {
        countryName: "Germany",
        intro:
          "Germany’s rail-heavy trips are smoother with data ready for DB apps and city navigation.",
        roamingTip:
          "Install before FRA/MUC; enable eSIM data for S-Bahn transfers.",
      },
    },
  },
  {
    slug: "south-korea",
    plansPath: "/plans/south-korea",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "SK Telecom",
    secondaryCarrier: "KT",
    apnName: "internet",
    apnNotes: "KakaoMaps/Naver and subway transfers need cellular between Wi‑Fi zones.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Seoul", "Busan", "Incheon", "Jeju", "Daegu"],
    locales: {
      en: {
        countryName: "South Korea",
        intro:
          "Korea is 5G-dense and app-centric — a travel eSIM is the default for Seoul subway weeks.",
        roamingTip:
          "Install before ICN. Use eSIM data for Kakao T and maps from the airport railroad.",
      },
    },
  },
  {
    slug: "australia",
    plansPath: "/plans/australia",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Telstra",
    secondaryCarrier: "Optus",
    apnName: "telstra.internet",
    apnNotes: "Coastal cities are strong; outback coverage thins — download offline maps for road trips.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Gold Coast"],
    locales: {
      en: {
        countryName: "Australia",
        intro:
          "Australia long-hauls deserve data at the gate for rides, maps, and hotel chat after 14-hour flights.",
        roamingTip:
          "Install before SYD/MEL. Enable eSIM data before leaving airport Wi‑Fi.",
      },
    },
  },

  // ——— Wave C expansion (catalog-aligned) ———
  {
    slug: "portugal",
    plansPath: "/plans/portugal",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "MEO",
    secondaryCarrier: "Vodafone PT",
    apnName: "internet",
    apnNotes: "Coastal and city coverage is strong; enable data roaming on the eSIM only.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Lisbon", "Porto", "Faro", "Sintra", "Madeira"],
    locales: {
      en: {
        countryName: "Portugal",
        intro:
          "Lisbon trams, Porto walks, and Algarve day trips are easier when maps and ride apps work the moment you leave LIS or OPO.",
        roamingTip:
          "Install before you fly. Switch to eSIM data after landing — café Wi‑Fi alone is not enough between neighborhoods.",
      },
      es: {
        countryName: "Portugal",
        intro:
          "Tranvías en Lisboa, paseos en Oporto y días en el Algarve piden datos listos al salir del aeropuerto.",
        roamingTip:
          "Instala antes de volar y activa la eSIM al aterrizar; el Wi‑Fi de cafeterías no alcanza entre barrios.",
      },
    },
  },
  {
    slug: "greece",
    plansPath: "/plans/greece",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Cosmote",
    secondaryCarrier: "Vodafone GR",
    apnName: "internet",
    apnNotes: "Island hops may drop to 4G; download offline maps for ferry days.",
    supportedFrequencies: "5G / 4G LTE (Athens strong; islands vary)",
    popularCities: ["Athens", "Santorini", "Mykonos", "Crete", "Thessaloniki"],
    locales: {
      en: {
        countryName: "Greece",
        intro:
          "Athens metros and island ferries need data for tickets, maps, and group chats — install before you land at ATH.",
        roamingTip:
          "Enable eSIM data after landing. Ferry Wi‑Fi is unreliable; keep cellular for port transfers.",
      },
    },
  },
  {
    slug: "netherlands",
    plansPath: "/plans/netherlands",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "KPN",
    secondaryCarrier: "Vodafone NL",
    apnName: "internet",
    apnNotes: "NS and city bikes need steady data between station Wi‑Fi pockets.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
    locales: {
      en: {
        countryName: "Netherlands",
        intro:
          "Dutch city breaks run on trains, bikes, and booking apps. A travel eSIM keeps NS and maps online from Schiphol onward.",
        roamingTip:
          "Install before AMS. Select the eSIM for data before you leave the terminal.",
      },
    },
  },
  {
    slug: "switzerland",
    plansPath: "/plans/switzerland",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Swisscom",
    secondaryCarrier: "Sunrise",
    apnName: "internet",
    apnNotes: "Alpine valleys can thin coverage — download offline maps for mountain days.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Zurich", "Geneva", "Bern", "Lucerne", "Interlaken"],
    locales: {
      en: {
        countryName: "Switzerland",
        intro:
          "Swiss rail and mountain transfers are smoother with data ready for SBB apps and alpine navigation.",
        roamingTip:
          "Install before ZRH/GVA. Enable eSIM data for train connections; do not rely on station Wi‑Fi alone.",
      },
    },
  },
  {
    slug: "ireland",
    plansPath: "/plans/ireland",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Vodafone IE",
    secondaryCarrier: "Three IE",
    apnName: "internet",
    apnNotes: "Rural west coast coverage varies; keep offline maps for cliff drives.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Dublin", "Cork", "Galway", "Limerick", "Belfast"],
    locales: {
      en: {
        countryName: "Ireland",
        intro:
          "Ireland eSIM for travel covers Dublin arrivals, Leap cards, and Wild Atlantic Way drives—so you are not stuck on home-SIM EU roaming when maps drop between Galway and the cliffs.",
        roamingTip:
          "Install before DUB. Switch to eSIM data after landing for Leap and Google Maps.",
      },
    },
  },
  {
    slug: "singapore",
    plansPath: "/plans/singapore",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Singtel",
    secondaryCarrier: "StarHub",
    apnName: "internet",
    apnNotes: "Coverage is dense island-wide; APN is usually automatic.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Marina Bay", "Orchard", "Chinatown", "Sentosa", "Changi"],
    locales: {
      en: {
        countryName: "Singapore",
        intro:
          "Singapore is compact and app-heavy — Grab, maps, and transit work best on cellular from Changi to the CBD.",
        roamingTip:
          "Install before SIN. Enable eSIM data before leaving airport Wi‑Fi for Grab pickups.",
      },
    },
  },
  {
    slug: "vietnam",
    plansPath: "/plans/vietnam",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Viettel",
    secondaryCarrier: "Vinaphone",
    apnName: "internet",
    apnNotes: "Grab and maps need cellular between café Wi‑Fi; island coverage varies.",
    supportedFrequencies: "4G LTE / expanding 5G",
    popularCities: ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hoi An", "Nha Trang"],
    locales: {
      en: {
        countryName: "Vietnam",
        intro:
          "Scooter cities and overnight trains are simpler with Grab and maps ready before you leave SGN or HAN.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing — airport SIM desks are optional, not required.",
      },
    },
  },
  {
    slug: "india",
    plansPath: "/plans/india",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Jio",
    secondaryCarrier: "Airtel",
    apnName: "internet",
    apnNotes: "UPI, maps, and ride apps need cellular; keep home SIM for OTP if banks require it.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Delhi", "Mumbai", "Bengaluru", "Jaipur", "Goa"],
    locales: {
      en: {
        countryName: "India",
        intro:
          "India travel runs on UPI, maps, and ride apps. A travel eSIM keeps you online from DEL or BOM without airport SIM queues.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing; keep your home number available for banking OTPs.",
      },
    },
  },
  {
    slug: "philippines",
    plansPath: "/plans/philippines",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Globe",
    secondaryCarrier: "Smart",
    apnName: "internet",
    apnNotes: "Island hops can thin coverage — download offline maps for ferry days.",
    supportedFrequencies: "4G LTE / expanding 5G",
    popularCities: ["Manila", "Cebu", "Boracay", "Davao", "Palawan"],
    locales: {
      en: {
        countryName: "Philippines",
        intro:
          "Manila traffic and island transfers need Grab and maps ready — install data before you land at MNL or CEB.",
        roamingTip:
          "Enable eSIM data after landing. Ferry and provincial Wi‑Fi is uneven; keep cellular for bookings.",
      },
    },
  },
  {
    slug: "malaysia",
    plansPath: "/plans/malaysia",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Maxis",
    secondaryCarrier: "CelcomDigi",
    apnName: "internet",
    apnNotes: "KL and Penang are strong; highland coverage can thin — keep offline maps for Cameron Highlands.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Kuala Lumpur", "Penang", "Langkawi", "Malacca", "Johor Bahru"],
    locales: {
      en: {
        countryName: "Malaysia",
        intro:
          "KLIA arrivals, Grab rides, and Penang walks are smoother with data ready before you leave the terminal.",
        roamingTip:
          "Install before KUL. Switch to eSIM data for Grab and maps from the airport train.",
      },
    },
  },
  {
    slug: "ghana",
    plansPath: "/plans/ghana",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "MTN",
    secondaryCarrier: "Vodafone GH",
    apnName: "internet",
    apnNotes: "Accra coverage is strong on MTN-class routes; keep data roaming on for the eSIM only.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Accra", "Kumasi", "Cape Coast", "Tamale", "Tema"],
    locales: {
      en: {
        countryName: "Ghana",
        intro:
          "Accra arrivals and coastal trips need maps and messaging without hunting for a local SIM after a long flight.",
        roamingTip:
          "Install before ACC. Enable eSIM data after landing for rides and WhatsApp with family.",
      },
    },
  },
  {
    slug: "kenya",
    plansPath: "/plans/kenya",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Safaricom",
    secondaryCarrier: "Airtel KE",
    apnName: "internet",
    apnNotes: "Nairobi and Mombasa are strong; safari lodges may be limited — download offline maps before game drives.",
    supportedFrequencies: "4G LTE / expanding 5G",
    popularCities: ["Nairobi", "Mombasa", "Nakuru", "Kisumu", "Diani"],
    locales: {
      en: {
        countryName: "Kenya",
        intro:
          "Nairobi traffic and safari logistics are easier with Safaricom-class data ready before you leave NBO.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing; download offline maps before remote lodge days.",
      },
    },
  },
  {
    slug: "nigeria",
    plansPath: "/plans/nigeria",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "MTN",
    secondaryCarrier: "Airtel NG",
    apnName: "internet",
    apnNotes: "Lagos and Abuja coverage varies by neighborhood; keep offline maps for traffic days.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano"],
    locales: {
      en: {
        countryName: "Nigeria",
        intro:
          "Lagos and Abuja trips need maps and messaging the moment you leave LOS or ABV — without expensive home roaming.",
        roamingTip:
          "Install before you fly. Switch to eSIM data after landing for ride apps and navigation.",
      },
    },
  },
  {
    slug: "south-africa",
    plansPath: "/plans/south-africa",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Vodacom",
    secondaryCarrier: "MTN ZA",
    apnName: "internet",
    apnNotes: "City coverage is strong; garden-route and reserve coverage thins — keep offline maps for road trips.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Cape Town", "Johannesburg", "Durban", "Pretoria", "Stellenbosch"],
    locales: {
      en: {
        countryName: "South Africa",
        intro:
          "Cape Town and Joburg arrivals need Uber and maps ready — install a travel eSIM before JNB or CPT.",
        roamingTip:
          "Enable eSIM data after landing. Download offline maps before Garden Route or reserve drives.",
      },
    },
  },
  {
    slug: "argentina",
    plansPath: "/plans/argentina",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Claro",
    secondaryCarrier: "Movistar AR",
    apnName: "internet.ctimovil.com.ar",
    apnNotes: "Buenos Aires is strong; Patagonia thins — download offline maps for southbound trips.",
    supportedFrequencies: "4G LTE / expanding 5G",
    popularCities: ["Buenos Aires", "Mendoza", "Córdoba", "Bariloche", "Ushuaia"],
    locales: {
      en: {
        countryName: "Argentina",
        intro:
          "Buenos Aires metros and wine-country drives are smoother with Claro-class data ready after EZE or AEP.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing for SUBE tips and maps.",
      },
      es: {
        countryName: "Argentina",
        intro:
          "Buenos Aires y los viajes al interior piden datos listos al salir de EZE o AEP, sin roaming caro.",
        roamingTip:
          "Instala antes de volar y activa la eSIM al aterrizar para mapas y apps de movilidad.",
      },
    },
  },
  {
    slug: "peru",
    plansPath: "/plans/peru",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Movistar",
    secondaryCarrier: "Claro PE",
    apnName: "movistar.pe",
    apnNotes: "Lima and Cusco are workable; Inca Trail and high Andes need offline maps.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Lima", "Cusco", "Arequipa", "Miraflores", "Sacred Valley"],
    locales: {
      en: {
        countryName: "Peru",
        intro:
          "Lima arrivals and Cusco days need maps and bookings online — install data before LIM, not after altitude hits.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing; download offline maps before Sacred Valley days.",
      },
      es: {
        countryName: "Perú",
        intro:
          "Lima y Cusco piden mapas y reservas listas. Instala la eSIM antes de LIM, no cuando ya estés en altura.",
        roamingTip:
          "Activa la eSIM al aterrizar y descarga mapas offline antes del Valle Sagrado.",
      },
    },
  },
  {
    slug: "chile",
    plansPath: "/plans/chile",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Entel",
    secondaryCarrier: "Movistar CL",
    apnName: "bam.entelpcs.cl",
    apnNotes: "Santiago is strong; Atacama and Patagonia thin — keep offline maps for desert and fjord days.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Santiago", "Valparaíso", "Viña del Mar", "Puerto Varas", "San Pedro de Atacama"],
    locales: {
      en: {
        countryName: "Chile",
        intro:
          "Santiago metros and long north–south hops are easier with Entel-class data ready at SCL.",
        roamingTip:
          "Install before SCL. Enable eSIM data after landing; download offline maps before Atacama or Patagonia.",
      },
      es: {
        countryName: "Chile",
        intro:
          "Santiago y los saltos norte–sur piden datos listos al salir de SCL, sin roaming de la SIM de casa.",
        roamingTip:
          "Activa la eSIM al aterrizar y descarga mapas offline antes de Atacama o Patagonia.",
      },
    },
  },
  {
    slug: "panama",
    plansPath: "/plans/panama",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "+Móvil",
    secondaryCarrier: "Claro PA",
    apnName: "internet",
    apnNotes: "Panama City coverage is strong; Bocas and highland towns can thin.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Panama City", "Casco Viejo", "Boquete", "Bocas del Toro", "Coronado"],
    locales: {
      en: {
        countryName: "Panama",
        intro:
          "Tocumen arrivals and canal-city days need Uber and maps without US roaming rates on your home line.",
        roamingTip:
          "Install before PTY. Enable eSIM data after landing for rides into the city.",
      },
      es: {
        countryName: "Panamá",
        intro:
          "Llegadas a Tocumen y días en la ciudad piden Uber y mapas sin roaming caro de tu SIM habitual.",
        roamingTip:
          "Instala antes de PTY y activa la eSIM al aterrizar para el traslado a la ciudad.",
      },
    },
  },
  {
    slug: "qatar",
    plansPath: "/plans/qatar",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Ooredoo",
    secondaryCarrier: "Vodafone QA",
    apnName: "internet",
    apnNotes: "DOH layover and city coverage is strong; APN is usually automatic.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Doha", "The Pearl", "Katara", "Souq Waqif", "Lusail"],
    locales: {
      en: {
        countryName: "Qatar",
        intro:
          "Doha layovers and city stays need maps and ride apps from the moment you leave Hamad International.",
        roamingTip:
          "Install before DOH. Enable eSIM data after landing for Metro and ride apps.",
      },
      ar: {
        countryName: "قطر",
        intro:
          "توقفات الدوحة والزيارات القصيرة تحتاج بيانات للخرائط والتطبيقات فور مغادرة مطار حمد.",
        roamingTip:
          "ثبّت الشريحة قبل السفر وفعّل بيانات eSIM بعد الهبوط للمترو وتطبيقات النقل.",
      },
    },
  },
  {
    slug: "jordan",
    plansPath: "/plans/jordan",
    wave: "C",
    isIndexed: true,
    primaryCarrier: "Zain",
    secondaryCarrier: "Orange JO",
    apnName: "internet",
    apnNotes: "Amman and Petra corridor coverage is workable; Wadi Rum camps need offline maps.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Amman", "Petra", "Aqaba", "Dead Sea", "Wadi Rum"],
    locales: {
      en: {
        countryName: "Jordan",
        intro:
          "Amman arrivals and Petra day trips need maps and bookings ready — install before AMM, not at the visitor center.",
        roamingTip:
          "Enable eSIM data after landing. Download offline maps before Wadi Rum or desert drives.",
      },
      ar: {
        countryName: "الأردن",
        intro:
          "عمّان والبتراء يحتاجان خرائط وحجوزات جاهزة. ثبّت الشريحة قبل عمّان لا عند مركز الزوار.",
        roamingTip:
          "فعّل بيانات eSIM بعد الهبوط وحمل خرائط دون اتصال قبل وادي رم.",
      },
    },
  },

  // ——— Wave D (indexed) ———
  {
    slug: "kuwait",
    plansPath: "/plans/kuwait",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Zain",
    secondaryCarrier: "Ooredoo KW",
    apnName: "internet",
    apnNotes: "Kuwait City coverage is strong; APN is usually automatic on travel eSIMs.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Kuwait City", "Salmiya", "Hawalli", "Jahra", "Fahaheel"],
    locales: {
      en: {
        countryName: "Kuwait",
        intro:
          "Kuwait City stays and Gulf stopovers need maps and ride apps ready the moment you leave KWI — without home-carrier roaming.",
        roamingTip:
          "Install before KWI. Enable eSIM data after landing for Careem and navigation.",
      },
      ar: {
        countryName: "الكويت",
        intro:
          "زيارات الكويت والتوقفات القصيرة تحتاج بيانات للخرائط والتطبيقات فور مغادرة المطار.",
        roamingTip:
          "ثبّت الشريحة قبل السفر وفعّل بيانات eSIM بعد الهبوط لكريم والملاحة.",
      },
    },
  },
  {
    slug: "bahrain",
    plansPath: "/plans/bahrain",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Batelco",
    secondaryCarrier: "Zain BH",
    apnName: "internet",
    apnNotes: "Manama and the causeway corridor are well covered; APN is usually automatic.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Manama", "Muharraq", "Riffa", "Seef", "Amwaj"],
    locales: {
      en: {
        countryName: "Bahrain",
        intro:
          "Manama weekends and BAH layovers are smoother with data ready for maps, banking apps, and rides from the terminal.",
        roamingTip:
          "Install before BAH. Switch to eSIM data after landing — do not wait until you leave free airport Wi‑Fi.",
      },
      ar: {
        countryName: "البحرين",
        intro:
          "منامة وعطلات نهاية الأسبوع تحتاج بيانات جاهزة للخرائط والتطبيقات من لحظة مغادرة المطار.",
        roamingTip:
          "ثبّت الشريحة قبل السفر وفعّل eSIM بعد الهبوط قبل مغادرة واي فاي المطار.",
      },
    },
  },
  {
    slug: "oman",
    plansPath: "/plans/oman",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Omantel",
    secondaryCarrier: "Ooredoo OM",
    apnName: "internet",
    apnNotes: "Muscat is strong; mountain and desert roads thin — download offline maps for day trips.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Muscat", "Salalah", "Nizwa", "Sur", "Sohar"],
    locales: {
      en: {
        countryName: "Oman",
        intro:
          "Muscat arrivals and mountain or wadi day trips need maps ready before you leave MCT — install data at home, not at the visitor desk.",
        roamingTip:
          "Enable eSIM data after landing. Download offline maps before Jebel Akhdar or desert drives.",
      },
      ar: {
        countryName: "عُمان",
        intro:
          "مسقط والرحلات إلى الجبال والأودية تحتاج خرائط جاهزة قبل مغادرة المطار.",
        roamingTip:
          "فعّل بيانات eSIM بعد الهبوط وحمل خرائط دون اتصال قبل الرحلات الجبلية.",
      },
    },
  },
  {
    slug: "trinidad-and-tobago",
    plansPath: "/plans/trinidad-and-tobago",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Digicel",
    secondaryCarrier: "bmobile",
    apnName: "internet",
    apnNotes: "Port of Spain and Tobago towns are workable; rural coverage varies — keep offline maps for coastline drives.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Port of Spain", "San Fernando", "Scarborough", "Chaguanas", "Crown Point"],
    locales: {
      en: {
        countryName: "Trinidad and Tobago",
        intro:
          "Carnival weeks and dual-island hops need WhatsApp and maps without hunting for a tourist SIM after POS or TAB.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing for rides and ferry updates.",
      },
    },
  },
  {
    slug: "aruba",
    plansPath: "/plans/aruba",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Digicel",
    secondaryCarrier: "Setar",
    apnName: "internet",
    apnNotes: "Oranjestad and Palm Beach are strong; inland coverage is usually fine for a small island.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Oranjestad", "Palm Beach", "Noord", "San Nicolas", "Eagle Beach"],
    locales: {
      en: {
        countryName: "Aruba",
        intro:
          "Beach weeks and AUA arrivals are calmer when rides and maps work from the terminal — install before you leave home Wi‑Fi.",
        roamingTip:
          "Enable eSIM data after landing. Keep your home number for OTP; use the travel line for data.",
      },
      es: {
        countryName: "Aruba",
        intro:
          "Semanas de playa y llegadas a AUA son más tranquilas con mapas y rides listos desde la terminal.",
        roamingTip:
          "Activa la eSIM al aterrizar. Mantén tu número habitual para OTP y usa la línea de viaje para datos.",
      },
    },
  },
  {
    slug: "puerto-rico",
    plansPath: "/plans/puerto-rico",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "T-Mobile",
    secondaryCarrier: "Claro PR",
    apnName: "fast.t-mobile.com",
    apnNotes: "San Juan coverage is strong; mountain towns can thin — download offline maps for island drives.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["San Juan", "Condado", "Old San Juan", "Ponce", "Rincón"],
    locales: {
      en: {
        countryName: "Puerto Rico",
        intro:
          "SJU arrivals and island road trips need maps and rides without surprise US roaming on a foreign home SIM.",
        roamingTip:
          "Install before SJU. Enable eSIM data after landing for Uber and navigation.",
      },
      es: {
        countryName: "Puerto Rico",
        intro:
          "Llegadas a SJU y rutas por la isla piden mapas y rides sin roaming sorpresa de tu SIM extranjera.",
        roamingTip:
          "Instala antes de SJU y activa la eSIM al aterrizar para Uber y navegación.",
      },
    },
  },
  {
    slug: "austria",
    plansPath: "/plans/austria",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "A1",
    secondaryCarrier: "Magenta",
    apnName: "internet",
    apnNotes: "Vienna and Salzburg are strong; alpine valleys thin — keep offline maps for ski or hiking days.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Vienna", "Salzburg", "Innsbruck", "Graz", "Hallstatt"],
    locales: {
      en: {
        countryName: "Austria",
        intro:
          "Vienna metros and alpine transfers are smoother with data ready for ÖBB apps and maps from VIE onward.",
        roamingTip:
          "Install before VIE. Enable eSIM data for S-Bahn and train connections; download offline maps before mountain days.",
      },
    },
  },
  {
    slug: "belgium",
    plansPath: "/plans/belgium",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Proximus",
    secondaryCarrier: "Orange BE",
    apnName: "internet",
    apnNotes: "Brussels and Antwerp are strong; Eurostar/Thalys days need cellular between station Wi‑Fi pockets.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Brussels", "Antwerp", "Bruges", "Ghent", "Leuven"],
    locales: {
      en: {
        countryName: "Belgium",
        intro:
          "Brussels weekends and train hops to Bruges need maps and tickets online the moment you leave BRU.",
        roamingTip:
          "Install before BRU. Switch to eSIM data after landing for STIB and ride apps.",
      },
    },
  },
  {
    slug: "poland",
    plansPath: "/plans/poland",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Orange PL",
    secondaryCarrier: "Play",
    apnName: "internet",
    apnNotes: "Warsaw and Kraków are strong; countryside coverage varies — keep offline maps for day trips.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Warsaw", "Kraków", "Gdańsk", "Wrocław", "Poznań"],
    locales: {
      en: {
        countryName: "Poland",
        intro:
          "Poland eSIM for travel keeps Jakdojade, PKP tickets, and maps ready from Warsaw Chopin to Kraków old town—without relying on a non‑EU home SIM for day-to-day data.",
        roamingTip:
          "Install before WAW or KRK. Enable eSIM data after landing for Jakdojade and navigation.",
      },
    },
  },
  {
    slug: "sweden",
    plansPath: "/plans/sweden",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Telia",
    secondaryCarrier: "Tele2",
    apnName: "internet",
    apnNotes: "Stockholm and Gothenburg are strong; far-north coverage thins — download offline maps for Lapland.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala", "Kiruna"],
    locales: {
      en: {
        countryName: "Sweden",
        intro:
          "Stockholm archipelago days and winter north trips are easier with data ready for SL apps and maps from ARN.",
        roamingTip:
          "Install before ARN. Enable eSIM data after landing; download offline maps before Lapland drives.",
      },
    },
  },
  {
    slug: "maldives",
    plansPath: "/plans/maldives",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "Dhiraagu",
    secondaryCarrier: "Ooredoo MV",
    apnName: "internet",
    apnNotes: "Malé and resort islands vary — some resorts have Wi‑Fi only; keep eSIM for speedboat and seaplane days.",
    supportedFrequencies: "4G LTE",
    popularCities: ["Malé", "Hulhumalé", "Maafushi", "Addu", "Ari Atoll"],
    locales: {
      en: {
        countryName: "Maldives",
        intro:
          "MLE arrivals and atoll transfers need WhatsApp and boarding updates when resort Wi‑Fi is still hours away.",
        roamingTip:
          "Install before MLE. Enable eSIM data after landing for speedboat or seaplane coordination.",
      },
    },
  },
  {
    slug: "china",
    plansPath: "/plans/china",
    wave: "D",
    isIndexed: true,
    primaryCarrier: "China Mobile",
    secondaryCarrier: "China Unicom",
    apnName: "cmnet",
    apnNotes: "Install before you fly. Many Western apps need a travel eSIM or VPN plan — set expectations before arrival.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Shanghai", "Beijing", "Guangzhou", "Shenzhen", "Chengdu"],
    locales: {
      en: {
        countryName: "China",
        intro:
          "China city weeks need maps and payments ready from PVG or PEK — a travel eSIM beats scrambling for a local stall after immigration.",
        roamingTip:
          "Install before you fly. Enable eSIM data after landing; plan ahead for apps that may need a VPN on some networks.",
      },
    },
  },
  // ——— Wave E (indexed Dec 6 2026) ———
  {
    slug: "norway",
    plansPath: "/plans/norway",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Telenor",
    secondaryCarrier: "Telia",
    apnName: "telenor.smart",
    apnNotes: "Norwegian partner eSIMs auto-configure APN on arrival. If data pauses, check APN telenor.smart and toggle airplane mode once.",
    supportedFrequencies: "5G / 4G LTE (strong in Oslo, Bergen, and main fjord towns)",
    popularCities: ["Oslo", "Bergen", "Tromsø", "Stavanger", "Trondheim"],
    locales: {
      en: {
        countryName: "Norway",
        intro:
          "Norway runs on cashless transit apps, fjord ferry timetables, and scenic rail. A travel eSIM keeps maps and tickets ready from Oslo Gardermoen to Bergen and Tromsø.",
        roamingTip:
          "Install on Wi‑Fi before you fly. Save fjord ferry schedules offline, because mountain tunnels can briefly drop signal.",
      },
    },
  },
  {
    slug: "denmark",
    plansPath: "/plans/denmark",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "TDC",
    secondaryCarrier: "3",
    apnName: "internet",
    apnNotes: "Danish networks typically push APN automatically. If data stalls after landing at CPH, set APN internet and keep Data Roaming on for the travel line.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Copenhagen", "Aarhus", "Odense", "Aalborg", "Roskilde"],
    locales: {
      en: {
        countryName: "Denmark",
        intro:
          "Copenhagen’s metro, bike-share apps, and regional trains to Aarhus work best with mobile data ready the moment you step off the plane at CPH.",
        roamingTip:
          "Activate the travel line after landing and keep your home SIM’s data off so you avoid daily roaming charges.",
      },
    },
  },
  {
    slug: "iceland",
    plansPath: "/plans/iceland",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Síminn",
    secondaryCarrier: "Nova",
    apnName: "internet",
    apnNotes: "Icelandic eSIMs usually configure APN automatically at KEF. Manual fallback: internet with Data Roaming enabled on the eSIM line.",
    supportedFrequencies: "5G / 4G LTE (Reykjavík and Ring Road towns covered; highlands sparse)",
    popularCities: ["Reykjavík", "Akureyri", "Vík", "Selfoss", "Húsavík"],
    locales: {
      en: {
        countryName: "Iceland",
        intro:
          "Ring Road drives, weather alerts, and aurora forecasts make reliable mobile data essential in Iceland from Keflavík Airport onward.",
        roamingTip:
          "Download offline maps for the Ring Road and highland stretches before leaving Reykjavík, and check road conditions while in town.",
      },
    },
  },
  {
    slug: "croatia",
    plansPath: "/plans/croatia",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Tele2",
    secondaryCarrier: "",
    apnName: "internet.ht.hr",
    apnNotes: "Croatian partner eSIMs normally auto-set APN. If data does not start after landing, check APN internet.ht.hr and toggle airplane mode.",
    supportedFrequencies: "5G / 4G LTE (Zagreb, Split, and Dubrovnik strong; smaller Adriatic islands 4G)",
    popularCities: ["Dubrovnik", "Split", "Zagreb", "Zadar", "Hvar"],
    locales: {
      en: {
        countryName: "Croatia",
        intro:
          "From Dubrovnik’s old town to Split ferries and Zagreb trams, a travel eSIM keeps island schedules and navigation online without airport SIM queues.",
        roamingTip:
          "Keep ferry tickets and port locations saved offline, and switch your travel eSIM on for data before boarding coastal transfers.",
      },
    },
  },
  {
    slug: "czechia",
    plansPath: "/plans/czechia",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "O2",
    secondaryCarrier: "Vodafone",
    apnName: "internet.t-mobile.cz",
    apnNotes: "Czech networks usually configure APN automatically. Fallback: internet.t-mobile.cz with Data Roaming enabled on the travel line only.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Prague", "Brno", "Český Krumlov", "Karlovy Vary", "Olomouc"],
    locales: {
      en: {
        countryName: "Czechia",
        intro:
          "Prague’s tram tickets, airport bus transfers, and day trips to Český Krumlov or Brno are much easier with prepaid mobile data ready on arrival.",
        roamingTip:
          "Install before you fly so the PID Lítačka transit app and maps work as soon as you exit Prague Airport (PRG).",
      },
    },
  },
  {
    slug: "hungary",
    plansPath: "/plans/hungary",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Telenor Hungary",
    secondaryCarrier: "Vodafone",
    apnName: "internet",
    apnNotes: "Hungarian partner eSIMs usually auto-configure APN. If data stalls at BUD, confirm APN internet and enable Data Roaming on the eSIM.",
    supportedFrequencies: "5G / 4G LTE",
    popularCities: ["Budapest", "Debrecen", "Szeged", "Pécs", "Eger"],
    locales: {
      en: {
        countryName: "Hungary",
        intro:
          "Budapest’s metro, river crossings, and Bolt rides depend on steady mobile data from the moment you land at Ferenc Liszt Airport (BUD).",
        roamingTip:
          "Install on Wi‑Fi before departure; keep your home SIM off for cellular data and let the eSIM handle maps and transit apps.",
      },
    },
  },
  {
    slug: "new-zealand",
    plansPath: "/plans/new-zealand",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "One NZ",
    secondaryCarrier: "",
    apnName: "internet",
    apnNotes: "New Zealand eSIMs typically set APN automatically at AKL or CHC. Fallback: internet with Data Roaming on for the travel line.",
    supportedFrequencies: "5G / 4G LTE (cities strong; alpine passes and remote bays can drop)",
    popularCities: ["Auckland", "Queenstown", "Wellington", "Christchurch", "Rotorua"],
    locales: {
      en: {
        countryName: "New Zealand",
        intro:
          "North and South Island road trips rely on navigation, ferry updates, and campervan bookings. A travel eSIM gets you connected right after landing at Auckland or Christchurch.",
        roamingTip:
          "Download offline maps before driving into Fiordland or mountain passes, where rural coverage can thin out.",
      },
    },
  },
  {
    slug: "hong-kong",
    plansPath: "/plans/hong-kong",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "CSL",
    secondaryCarrier: "SmarTone",
    apnName: "mobile",
    apnNotes: "Hong Kong travel eSIMs auto-configure APN on arrival at HKG. If needed, check APN mobile and toggle airplane mode once.",
    supportedFrequencies: "5G / 4G LTE (dense city and MTR coverage)",
    popularCities: ["Central", "Tsim Sha Tsui", "Causeway Bay", "Mong Kok", "Lantau"],
    locales: {
      en: {
        countryName: "Hong Kong",
        intro:
          "Hong Kong’s Airport Express, MTR transfers, and dense street maps work smoothly when your travel eSIM is installed before landing at HKG.",
        roamingTip:
          "Install before you fly so Octopus transit top-ups and maps are ready as soon as you clear arrivals.",
      },
    },
  },
  {
    slug: "sri-lanka",
    plansPath: "/plans/sri-lanka",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Hutch",
    secondaryCarrier: "",
    apnName: "dialogbb",
    apnNotes: "Sri Lankan eSIMs usually auto-configure APN at CMB. If data pauses, check APN dialogbb and enable Data Roaming on the travel line.",
    supportedFrequencies: "4G LTE (Colombo, Kandy, and south coast covered; hill country can vary)",
    popularCities: ["Colombo", "Kandy", "Galle", "Ella", "Sigiriya"],
    locales: {
      en: {
        countryName: "Sri Lanka",
        intro:
          "Traveling between Colombo, Kandy, Ella, and the south coast is easier when your driver contacts, PickMe rides, and train times work straight from CMB.",
        roamingTip:
          "Download offline maps for the hill country and tea-estate roads, where signal can dip between towns.",
      },
    },
  },
  {
    slug: "pakistan",
    plansPath: "/plans/pakistan",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Jazz",
    secondaryCarrier: "",
    apnName: "jazzconnect.mobilinkworld.com",
    apnNotes: "Partner eSIMs usually auto-configure APN on arrival. Fallback: jazzconnect.mobilinkworld.com with Data Roaming enabled on the travel line.",
    supportedFrequencies: "4G LTE (Karachi, Lahore, and Islamabad strong; northern valleys patchy)",
    popularCities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Peshawar"],
    locales: {
      en: {
        countryName: "Pakistan",
        intro:
          "Visiting family or traveling for business across Karachi, Lahore, and Islamabad is smoother when WhatsApp and ride apps work the moment you land.",
        roamingTip:
          "Install on Wi‑Fi before you fly so airport pickups and ride-hailing apps work without hunting for a local SIM counter.",
      },
    },
  },
  {
    slug: "ecuador",
    plansPath: "/plans/ecuador",
    wave: "E",
    isIndexed: true,
    primaryCarrier: "Claro EC",
    secondaryCarrier: "Movistar EC",
    apnName: "internet.claro.com.ec",
    apnNotes: "Ecuadorian partner eSIMs typically auto-configure APN. Fallback: internet.claro.com.ec with Data Roaming on for the eSIM line.",
    supportedFrequencies: "4G LTE (Quito, Guayaquil, and Cuenca covered; Galápagos and Andes vary)",
    popularCities: ["Quito", "Guayaquil", "Cuenca", "Baños", "Galápagos"],
    locales: {
      en: {
        countryName: "Ecuador",
        intro:
          "From Quito’s historic center and Guayaquil transfers to Cuenca and Galápagos flights, a travel eSIM keeps maps and driver messages online on arrival.",
        roamingTip:
          "Download offline maps before heading into the Andes or Galápagos islands, where signal can be slower or intermittent.",
      },
    },
  },
  // ——— Wave F (indexed Dec 6 2026) ———
  {
    slug: "finland",
    plansPath: "/plans/finland",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Elisa",
    secondaryCarrier: "Telia",
    apnName: "internet",
    apnNotes: "Finnish partner eSIMs usually auto-configure APN at HEL. Fallback: internet with Data Roaming enabled on the travel line.",
    supportedFrequencies: "5G / 4G LTE (Helsinki, Tampere, and Turku strong; Lapland roads thinner)",
    popularCities: ["Helsinki", "Tampere", "Turku", "Rovaniemi", "Oulu"],
    locales: {
      en: {
        countryName: "Finland",
        intro:
          "Helsinki trams, lake-region trains, and Lapland transfers all run on apps. A travel eSIM keeps tickets and maps ready from Helsinki Airport onward.",
        roamingTip:
          "Install before you fly. Download offline maps for Lapland road trips where coverage thins between towns.",
      },
    },
  },
  {
    slug: "malta",
    plansPath: "/plans/malta",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "GO",
    secondaryCarrier: "Melita",
    apnName: "internet",
    apnNotes: "Maltese networks typically push APN automatically at MLA. If data stalls, set APN internet and keep Data Roaming on for the eSIM.",
    supportedFrequencies: "5G / 4G LTE (Valletta, Sliema, and Mdina covered; Gozo ferry approaches 4G)",
    popularCities: ["Valletta", "Sliema", "St. Julian's", "Mdina", "Gozo"],
    locales: {
      en: {
        countryName: "Malta",
        intro:
          "Harbor ferries, bus tickets, and Gozo day trips are easier when your travel eSIM is active the moment you leave Malta International Airport.",
        roamingTip:
          "Save ferry times to Gozo offline and switch the travel line on for maps around Valletta’s steep streets.",
      },
    },
  },
  {
    slug: "romania",
    plansPath: "/plans/romania",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Orange RO",
    secondaryCarrier: "Vodafone",
    apnName: "internet",
    apnNotes: "Romanian partner eSIMs usually auto-set APN at OTP. Fallback: internet with Data Roaming on for the travel line only.",
    supportedFrequencies: "5G / 4G LTE (Bucharest and Cluj strong; Carpathian mountain roads patchier)",
    popularCities: ["Bucharest", "Cluj-Napoca", "Brașov", "Timișoara", "Sibiu"],
    locales: {
      en: {
        countryName: "Romania",
        intro:
          "Bucharest metro tickets, Transylvania road trips, and Brașov day trains work smoothly when prepaid mobile data is ready after landing at OTP.",
        roamingTip:
          "Install on Wi‑Fi before departure so ride apps and train bookings work as soon as you clear arrivals.",
      },
    },
  },
  {
    slug: "cyprus",
    plansPath: "/plans/cyprus",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Cyta",
    secondaryCarrier: "Epic",
    apnName: "internet",
    apnNotes: "Cypriot eSIMs typically configure APN automatically at Larnaca or Paphos. Fallback: internet with Data Roaming enabled.",
    supportedFrequencies: "5G / 4G LTE (Nicosia, Limassol, and Larnaca strong; Troodos mountain roads thinner)",
    popularCities: ["Nicosia", "Limassol", "Larnaca", "Paphos", "Ayia Napa"],
    locales: {
      en: {
        countryName: "Cyprus",
        intro:
          "Coastal drives from Larnaca to Limassol and Paphos need reliable maps and ride apps. A travel eSIM connects you right after landing.",
        roamingTip:
          "Download offline maps before heading into the Troodos mountains, where signal can dip between villages.",
      },
    },
  },
  {
    slug: "fiji",
    plansPath: "/plans/fiji",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Vodafone Fiji",
    secondaryCarrier: "Digicel",
    apnName: "live",
    apnNotes: "Fijian partner eSIMs usually auto-configure APN at Nadi. If data pauses, check APN live and enable Data Roaming on the travel line.",
    supportedFrequencies: "4G LTE (Nadi, Suva, and Denarau covered; outer islands intermittent)",
    popularCities: ["Nadi", "Suva", "Denarau", "Lautoka", "Savusavu"],
    locales: {
      en: {
        countryName: "Fiji",
        intro:
          "Island transfers, hotel shuttles, and Suva day trips are calmer when WhatsApp and maps work from Nadi Airport without hunting for a local SIM.",
        roamingTip:
          "Save resort pickup details offline and expect thinner signal on boat legs to outer islands.",
      },
    },
  },
  {
    slug: "taiwan",
    plansPath: "/plans/taiwan",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Chunghwa Telecom",
    secondaryCarrier: "FarEasTone",
    apnName: "internet",
    apnNotes: "Taiwanese travel eSIMs typically auto-set APN at TPE. Fallback: internet with Data Roaming on for the eSIM line.",
    supportedFrequencies: "5G / 4G LTE (Taipei, Taichung, and Kaohsiung dense; high mountain trails patchy)",
    popularCities: ["Taipei", "Taichung", "Kaohsiung", "Tainan", "Hualien"],
    locales: {
      en: {
        countryName: "Taiwan",
        intro:
          "Taipei MRT, high-speed rail tickets, and night-market navigation work best when your travel eSIM is installed before landing at Taoyuan Airport.",
        roamingTip:
          "Install before you fly so EasyCard top-ups and translation apps are ready as soon as you clear customs.",
      },
    },
  },
  {
    slug: "lebanon",
    plansPath: "/plans/lebanon",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Alfa",
    secondaryCarrier: "touch",
    apnName: "internet.alfacell.com",
    apnNotes: "Lebanese partner eSIMs usually auto-configure APN at BEY. Fallback: internet.alfacell.com with Data Roaming enabled on the travel line.",
    supportedFrequencies: "4G LTE (Beirut and coastal cities covered; mountain villages vary)",
    popularCities: ["Beirut", "Byblos", "Tripoli", "Sidon", "Zahlé"],
    locales: {
      en: {
        countryName: "Lebanon",
        intro:
          "Beirut arrivals, coastal drives to Byblos, and family visits inland are smoother when ride apps and WhatsApp work straight from Rafic Hariri Airport.",
        roamingTip:
          "Install on Wi‑Fi before travel so airport pickups and hotel messages land without a kiosk stop.",
      },
    },
  },
  {
    slug: "tanzania",
    plansPath: "/plans/tanzania",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Vodacom",
    secondaryCarrier: "Airtel",
    apnName: "internet",
    apnNotes: "Tanzanian eSIMs typically configure APN automatically at DAR or JRO. Fallback: internet with Data Roaming on for the travel line.",
    supportedFrequencies: "4G LTE (Dar es Salaam and Arusha covered; safari parks and remote coasts thinner)",
    popularCities: ["Dar es Salaam", "Arusha", "Zanzibar", "Moshi", "Stone Town"],
    locales: {
      en: {
        countryName: "Tanzania",
        intro:
          "Safari pickups from Arusha, Zanzibar ferries, and Dar city transfers need steady mobile data from the moment you land.",
        roamingTip:
          "Download offline maps before park drives and save lodge contacts offline where coverage drops.",
      },
    },
  },
  {
    slug: "uganda",
    plansPath: "/plans/uganda",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "MTN",
    secondaryCarrier: "Airtel",
    apnName: "internet",
    apnNotes: "Ugandan partner eSIMs usually auto-set APN at Entebbe. If data stalls, confirm APN internet and enable Data Roaming on the eSIM.",
    supportedFrequencies: "4G LTE (Kampala and Entebbe strong; western parks and rural roads patchier)",
    popularCities: ["Kampala", "Entebbe", "Jinja", "Fort Portal", "Mbarara"],
    locales: {
      en: {
        countryName: "Uganda",
        intro:
          "Entebbe arrivals, Kampala traffic apps, and Jinja day trips are easier when your travel eSIM is ready before you leave the airport.",
        roamingTip:
          "Keep lodge and driver contacts saved offline for western park routes where signal thins.",
      },
    },
  },
  {
    slug: "rwanda",
    plansPath: "/plans/rwanda",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "MTN",
    secondaryCarrier: "Airtel",
    apnName: "internet",
    apnNotes: "Rwandan eSIMs typically auto-configure APN at Kigali International. Fallback: internet with Data Roaming enabled on the travel line.",
    supportedFrequencies: "4G LTE (Kigali strong; Volcanoes and lake districts can thin between towns)",
    popularCities: ["Kigali", "Musanze", "Gisenyi", "Huye", "Nyungwe"],
    locales: {
      en: {
        countryName: "Rwanda",
        intro:
          "Kigali transfers, gorilla-trek logistics, and lake-district travel run on messaging and maps. A travel eSIM connects you right after landing at Kigali International.",
        roamingTip:
          "Install before you fly and download offline maps before leaving Kigali for the volcano or forest parks.",
      },
    },
  },
  {
    slug: "senegal",
    plansPath: "/plans/senegal",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Orange",
    secondaryCarrier: "Free",
    apnName: "internet",
    apnNotes: "Senegalese partner eSIMs usually push APN automatically at DSS. If data pauses, set APN internet and keep Data Roaming on for the eSIM.",
    supportedFrequencies: "4G LTE (Dakar and Thiès covered; Petite Côte and rural roads thinner)",
    popularCities: ["Dakar", "Thiès", "Saint-Louis", "Saly", "Gorée"],
    locales: {
      en: {
        countryName: "Senegal",
        intro:
          "Dakar taxis, Gorée ferry times, and Petite Côte hotel check-ins work better when mobile data is live from Blaise Diagne Airport.",
        roamingTip:
          "Install on Wi‑Fi before departure so ride apps and hotel WhatsApp work as soon as you land.",
      },
    },
  },
  {
    slug: "tunisia",
    plansPath: "/plans/tunisia",
    wave: "F",
    isIndexed: true,
    primaryCarrier: "Tunisie Telecom",
    secondaryCarrier: "Ooredoo",
    apnName: "internet.tn",
    apnNotes: "Tunisian eSIMs typically auto-configure APN at Tunis-Carthage. Fallback: internet.tn with Data Roaming enabled on the travel line.",
    supportedFrequencies: "4G LTE (Tunis, Sousse, and Sfax covered; Sahara approaches patchier)",
    popularCities: ["Tunis", "Sousse", "Sfax", "Hammamet", "Tozeur"],
    locales: {
      en: {
        countryName: "Tunisia",
        intro:
          "Medina walks in Tunis, coastal trains to Sousse, and desert day trips are calmer when maps and driver messages work from the airport onward.",
        roamingTip:
          "Save desert tour contacts offline and enable the travel eSIM for data before leaving Tunis.",
      },
    },
  },

  // ——— Wave G ———
  // G.1 Destinations orphans: isIndexed true (organic sprint).
  // G.2 rest: isIndexed false until A–C GSC yield improves.
  // All verified with live /api/v1/plans inventory (5 plans, from $9.99) on 2026-12-12.
  {
    slug: "guatemala",
    plansPath: "/plans/guatemala",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Tigo",
    secondaryCarrier: "Claro",
    apnName: "internet.tigo.gt",
    apnNotes: "Guatemalan partner eSIMs usually auto-set APN at Guatemala City. Fallback: internet.tigo.gt with Data Roaming on for the travel line.",
    supportedFrequencies: "4G LTE (Guatemala City and Antigua strong; lake and highland roads thinner)",
    popularCities: ["Guatemala City", "Antigua", "Lake Atitlán", "Flores", "Quetzaltenango"],
    locales: {
      en: {
        countryName: "Guatemala",
        intro:
          "Antigua streets, Lake Atitlán shuttles, and Flores connections are calmer when ride apps and WhatsApp work from Guatemala City Airport without a plastic SIM stop.",
        roamingTip:
          "Download offline maps before highland transfers — signal thins between Antigua and the lake towns.",
      },
      es: {
        countryName: "Guatemala",
        intro:
          "Antigua, el lago Atitlán y las conexiones a Flores son más sencillas cuando WhatsApp y mapas funcionan desde el aeropuerto de la Ciudad de Guatemala.",
        roamingTip:
          "Descarga mapas offline antes de los traslados en el altiplano; la señal baja entre Antigua y los pueblos del lago.",
      },
    },
  },
  {
    slug: "honduras",
    plansPath: "/plans/honduras",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Tigo",
    secondaryCarrier: "Claro",
    apnName: "internet.tigo.hn",
    apnNotes: "Honduran travel eSIMs typically configure APN at Toncontín or Palmerola. Fallback: internet.tigo.hn with Data Roaming enabled.",
    supportedFrequencies: "4G LTE (Tegucigalpa and San Pedro Sula covered; Bay Islands and rural roads vary)",
    popularCities: ["Tegucigalpa", "San Pedro Sula", "Roatán", "Copán", "La Ceiba"],
    locales: {
      en: {
        countryName: "Honduras",
        intro:
          "Roatán ferries, Copán day trips, and San Pedro Sula transfers need data ready after landing — a travel eSIM beats hunting a kiosk with luggage.",
        roamingTip:
          "Save ferry and shuttle confirmations offline before island hops where coverage dips.",
      },
      es: {
        countryName: "Honduras",
        intro:
          "Ferris a Roatán, viajes a Copán y traslados en San Pedro Sula necesitan datos al aterrizar. Una eSIM evita buscar un kiosco con el equipaje.",
        roamingTip:
          "Guarda confirmaciones de ferry y shuttle offline antes de saltos a islas con señal irregular.",
      },
    },
  },
  {
    slug: "belize",
    plansPath: "/plans/belize",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Digi",
    secondaryCarrier: "Smart",
    apnName: "internet",
    apnNotes: "Belize partner eSIMs usually auto-configure APN at Philip Goldson. If data stalls, set APN internet and enable Data Roaming on the eSIM.",
    supportedFrequencies: "4G LTE (Belize City and San Pedro covered; cayes and inland roads intermittent)",
    popularCities: ["Belize City", "San Pedro", "Caye Caulker", "Placencia", "San Ignacio"],
    locales: {
      en: {
        countryName: "Belize",
        intro:
          "Water taxi times to San Pedro, reef tour pickups, and San Ignacio buses are easier when maps and messages work from Philip Goldson Airport onward.",
        roamingTip:
          "Expect thinner signal on boat legs between cayes — keep tickets and meeting points offline.",
      },
      es: {
        countryName: "Belice",
        intro:
          "Taxis acuáticos a San Pedro, tours al arrecife y buses a San Ignacio funcionan mejor con datos desde el aeropuerto Philip Goldson.",
        roamingTip:
          "En tramos en barco entre cayos la señal baja; guarda boletos y puntos de encuentro offline.",
      },
    },
  },
  {
    slug: "cayman-islands",
    plansPath: "/plans/cayman-islands",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Digicel",
    secondaryCarrier: "Flow",
    apnName: "internet",
    apnNotes: "Cayman partner eSIMs typically auto-set APN at Owen Roberts. Fallback: internet with Data Roaming on for the travel line.",
    supportedFrequencies: "4G LTE / 5G (George Town and Seven Mile Beach strong; East End thinner)",
    popularCities: ["George Town", "Seven Mile Beach", "West Bay", "Bodden Town", "East End"],
    locales: {
      en: {
        countryName: "Cayman Islands",
        intro:
          "George Town arrivals, Seven Mile Beach transfers, and dive-shop check-ins work smoothly when rideshare and WhatsApp are live from Owen Roberts Airport.",
        roamingTip:
          "Install before you fly — airport queues are short, but home-carrier roaming on Cayman rates is not.",
      },
    },
  },
  {
    slug: "uruguay",
    plansPath: "/plans/uruguay",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Antel",
    secondaryCarrier: "Movistar",
    apnName: "antdata",
    apnNotes: "Uruguayan eSIMs usually configure APN at Carrasco. Fallback: antdata with Data Roaming enabled on the eSIM line.",
    supportedFrequencies: "4G LTE / 5G (Montevideo dense; Punta del Este strong in season; interior roads thinner)",
    popularCities: ["Montevideo", "Punta del Este", "Colonia", "Salto", "Piriápolis"],
    locales: {
      en: {
        countryName: "Uruguay",
        intro:
          "Montevideo buses, Colonia day trips, and Punta del Este weekends need maps and messaging from Carrasco Airport without EU-style roaming assumptions.",
        roamingTip:
          "Keep the eSIM as mobile data for bus apps in Montevideo; save Colonia ferry times offline.",
      },
      es: {
        countryName: "Uruguay",
        intro:
          "Buses en Montevideo, viajes a Colonia y fines de semana en Punta del Este necesitan mapas y mensajes desde Carrasco sin asumir roaming europeo.",
        roamingTip:
          "Deja la eSIM como datos para apps de bus en Montevideo y guarda horarios de ferry a Colonia offline.",
      },
    },
  },
  {
    slug: "bolivia",
    plansPath: "/plans/bolivia",
    wave: "G",
    isIndexed: true,
    primaryCarrier: "Entel",
    secondaryCarrier: "Tigo",
    apnName: "internet.entel.bo",
    apnNotes: "Bolivian partner eSIMs typically auto-configure at El Alto or Viru Viru. Fallback: internet.entel.bo with Data Roaming on.",
    supportedFrequencies: "4G LTE (La Paz, Santa Cruz, and Cochabamba covered; Altiplano and salt-flat approaches patchy)",
    popularCities: ["La Paz", "Santa Cruz", "Cochabamba", "Sucre", "Uyuni"],
    locales: {
      en: {
        countryName: "Bolivia",
        intro:
          "El Alto transfers into La Paz, Santa Cruz connections, and Uyuni tour pickups are safer when driver WhatsApp works as soon as you land.",
        roamingTip:
          "Altitude days are slow — download Uyuni and Altiplano maps before you leave city coverage.",
      },
      es: {
        countryName: "Bolivia",
        intro:
          "Traslados desde El Alto a La Paz, conexiones en Santa Cruz y pickups a Uyuni son más seguros si WhatsApp del conductor funciona al aterrizar.",
        roamingTip:
          "Los días en altura son lentos: descarga mapas de Uyuni y el altiplano antes de salir de cobertura urbana.",
      },
    },
  },
  {
    slug: "cambodia",
    plansPath: "/plans/cambodia",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "Smart",
    secondaryCarrier: "Cellcard",
    apnName: "smart",
    apnNotes: "Cambodian travel eSIMs usually auto-set APN at Phnom Penh or Siem Reap. Fallback: smart with Data Roaming enabled.",
    supportedFrequencies: "4G LTE (Phnom Penh and Siem Reap strong; island and rural roads thinner)",
    popularCities: ["Phnom Penh", "Siem Reap", "Sihanoukville", "Battambang", "Kampot"],
    locales: {
      en: {
        countryName: "Cambodia",
        intro:
          "Tuk-tuk apps in Phnom Penh, Angkor sunrise timing, and coastal buses to Kampot work better when a travel eSIM is installed before Siem Reap or PNH.",
        roamingTip:
          "Download Angkor area maps offline — temple zones and countryside roads drop signal between stops.",
      },
    },
  },
  {
    slug: "bulgaria",
    plansPath: "/plans/bulgaria",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "A1",
    secondaryCarrier: "Vivacom",
    apnName: "internet.a1.bg",
    apnNotes: "Bulgarian eSIMs typically configure APN at Sofia. Fallback: internet.a1.bg with Data Roaming on for the travel line.",
    supportedFrequencies: "5G / 4G LTE (Sofia, Plovdiv, and Varna strong; mountain passes thinner)",
    popularCities: ["Sofia", "Plovdiv", "Varna", "Burgas", "Veliko Tarnovo"],
    locales: {
      en: {
        countryName: "Bulgaria",
        intro:
          "Sofia metro tickets, Plovdiv old-town walks, and Black Sea trains are smoother when maps and banking OTPs stay reachable after landing.",
        roamingTip:
          "Install before SOF so airport metro and ride apps work without a tourist SIM desk.",
      },
    },
  },
  {
    slug: "algeria",
    plansPath: "/plans/algeria",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "Djezzy",
    secondaryCarrier: "Mobilis",
    apnName: "djezzy.internet",
    apnNotes: "Algerian partner eSIMs usually auto-configure at Algiers. Fallback: djezzy.internet with Data Roaming enabled on the eSIM.",
    supportedFrequencies: "4G LTE (Algiers, Oran, and Constantine covered; Sahara approaches patchier)",
    popularCities: ["Algiers", "Oran", "Constantine", "Annaba", "Tlemcen"],
    locales: {
      en: {
        countryName: "Algeria",
        intro:
          "Algiers casbah navigation, Oran arrivals, and intercity transfers are calmer when ride apps and family WhatsApp work from Houari Boumediene Airport.",
        roamingTip:
          "Save hotel pins offline before medina walks where GPS and signal both get noisy.",
      },
      ar: {
        countryName: "الجزائر",
        intro:
          "التنقّل في قصبة الجزائر والوصول إلى وهران أسهل عندما تعمل تطبيقات النقل وواتساب من مطار هواري بومدين.",
        roamingTip:
          "احفظ موقع الفندق دون اتصال قبل المشي في القصبة حيث تضعف الإشارة أحياناً.",
      },
    },
  },
  {
    slug: "bangladesh",
    plansPath: "/plans/bangladesh",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "Grameenphone",
    secondaryCarrier: "Robi",
    apnName: "gpinternet",
    apnNotes: "Bangladeshi travel eSIMs typically auto-set APN at Dhaka. Fallback: gpinternet with Data Roaming on for the travel line.",
    supportedFrequencies: "4G LTE (Dhaka and Chittagong dense; rural ferry routes thinner)",
    popularCities: ["Dhaka", "Chittagong", "Sylhet", "Khulna", "Rajshahi"],
    locales: {
      en: {
        countryName: "Bangladesh",
        intro:
          "Dhaka traffic, family visits, and Chittagong connections need working maps and ride apps the moment you clear Hazrat Shahjalal Airport.",
        roamingTip:
          "Build extra time into airport transfers and keep the eSIM as your data line through the city.",
      },
    },
  },
  {
    slug: "ethiopia",
    plansPath: "/plans/ethiopia",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "Ethio Telecom",
    secondaryCarrier: "Safaricom Ethiopia",
    apnName: "etc.com",
    apnNotes: "Ethiopian partner eSIMs usually configure APN at Addis Ababa Bole. Fallback: etc.com with Data Roaming enabled.",
    supportedFrequencies: "4G LTE (Addis Ababa strongest; highland and historic-route towns vary)",
    popularCities: ["Addis Ababa", "Lalibela", "Bahir Dar", "Gondar", "Hawassa"],
    locales: {
      en: {
        countryName: "Ethiopia",
        intro:
          "Bole Airport pickups, Lalibela tour timing, and Bahir Dar lake days are easier when WhatsApp and maps work without waiting on a local SIM registration desk.",
        roamingTip:
          "Download historic-route maps offline before leaving Addis — highland roads drop coverage between towns.",
      },
    },
  },
  {
    slug: "zambia",
    plansPath: "/plans/zambia",
    wave: "G",
    isIndexed: false,
    primaryCarrier: "MTN",
    secondaryCarrier: "Airtel",
    apnName: "internet",
    apnNotes: "Zambian eSIMs typically auto-configure at Lusaka or Livingstone. Fallback: internet with Data Roaming on for the eSIM line.",
    supportedFrequencies: "4G LTE (Lusaka and Livingstone covered; park and rural roads thinner)",
    popularCities: ["Lusaka", "Livingstone", "Ndola", "Kitwe", "Chipata"],
    locales: {
      en: {
        countryName: "Zambia",
        intro:
          "Livingstone safari lodges, Victoria Falls transfers, and Lusaka city rides need data ready on arrival — install before you fly into LUN or LVI.",
        roamingTip:
          "Save lodge coordinates offline before park drives where MTN and Airtel both thin out.",
      },
    },
  },
];
