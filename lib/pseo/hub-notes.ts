/**
 * Hub-specific traveler copy (English). Every indexed hub must have an entry
 * here: this is the unique text that keeps templated hubs from reading as
 * thin or scaled content. See `lib/pseo/quality.ts` for the gate.
 *
 * Rules when editing:
 * - Only facts that match `seed.ts` (carrier, cities, frequencies) and
 *   `airports.ts` (arrival airports). No prices, speeds, or promises.
 * - Describe what to do, not what a carrier guarantees.
 * - Keep each hub's text specific to that place. Do not reuse sentences.
 */

export type PseoHubNote = {
  /** Where you land and what to do first */
  arrival: string;
  /** Network and coverage, grounded in the hub's carrier and cities */
  coverage: string;
  /** One planning tip for this trip type */
  planning: string;
};

export const PSEO_HUB_NOTES: Record<string, PseoHubNote> = {
  // ——— Wave A ———
  turkey: {
    arrival:
      "Most visitors land at Istanbul Airport (IST). Sabiha Gökçen (SAW) serves the Asian side of Istanbul, and Antalya (AYT) is the usual gateway for the Mediterranean coast. Install ahead of the flight so transfers do not lean on terminal Wi‑Fi.",
    coverage:
      "Expect Turkcell and Vodafone TR for day-to-day mobile data. Coverage is strongest in Istanbul and Antalya. In Cappadocia and on mountain roads the signal can drop to 4G, so save offline maps before a day trip.",
    planning:
      "For an Istanbul-and-coast trip, budget data for maps, ride-hailing, and messaging rather than video. Ferries on the Bosphorus and long intercity bus rides are where prepaid data matters most, because public Wi‑Fi is uneven on the move.",
  },
  thailand: {
    arrival:
      "Bangkok has two airports: Suvarnabhumi (BKK) for most international flights and Don Mueang (DMK) for many budget carriers. Phuket (HKT) is the main gateway for the south. Install the eSIM on Wi‑Fi before boarding, then switch the travel line on after you clear immigration.",
    coverage:
      "AIS and TrueMove H carry most traveler traffic in this corridor. Bangkok and Phuket have the most consistent 5G and 4G coverage. Islands and national-park trails can fall back to 4G, which is enough for messaging and maps but slower for uploads.",
    planning:
      "Grab, BTS and MRT ticket apps, and a map app all depend on mobile data once you leave the airport. Confirm the eSIM line is selected for cellular data before you take a taxi from the terminal.",
  },
  mexico: {
    arrival:
      "Most travelers arrive at Mexico City (MEX), Cancún (CUN), or Guadalajara (GDL). Cancún airport is usually the first contact for beach trips to Tulum and the Riviera Maya, so plan your data before the transfer desks.",
    coverage:
      "Day-to-day mobile data in Mexico typically rides Telcel-class coverage, with Movistar MX as a secondary option. Mexico City, Monterrey, and Cancún are strongest. Rural Yucatán and some beach towns may show 4G or 3G only.",
    planning:
      "If you are moving between Mexico City and the coast, download offline maps for the route and any bus or ride details. Keep your home number on for WhatsApp and bank codes, and let the eSIM carry the data.",
  },
  colombia: {
    arrival:
      "Bogotá El Dorado (BOG) is the main international gateway. Medellín (MDE) and Cartagena (CTG) are the other common arrivals. Install before departure; treat airport Wi‑Fi as backup only.",
    coverage:
      "Partner access is commonly via Claro. Bogotá, Medellín, and Cartagena usually have the most reliable 4G. Mountain towns and some Caribbean coastal areas can be weaker, so save directions in advance.",
    planning:
      "Bogotá and Medellín are big cities with long drives, so confirm your ride app works on the eSIM before you leave the airport. Save your QR code or activation details offline in case you need to reinstall.",
  },
  "costa-rica": {
    arrival:
      "Most visitors fly into San José (SJO). Liberia (LIR) is the usual choice for Guanacaste and the Pacific beach towns. Do not wait for airport Wi‑Fi to finish the eSIM — do it before you fly.",
    coverage:
      "Signal on the ground usually comes from Kölbi (ICE). San José and the main tourist towns have the strongest signal. Monteverde, the volcano area, and remote beaches are often patchy, so download maps and tour confirmations before you go.",
    planning:
      "Many of the best experiences in Costa Rica are rural, so offline navigation matters more than speed. Check that your rental car or tour pickup details are saved offline before you leave the city.",
  },
  "dominican-republic": {
    arrival:
      "Punta Cana (PUJ) receives most resort travelers, and Santo Domingo (SDQ) serves the capital and the south. Finish eSIM setup at home, then point mobile data at that line after landing.",
    coverage:
      "Expect Claro DO for day-to-day mobile data. Santo Domingo, Punta Cana, and Puerto Plata usually have good coverage. Samaná and quieter coastal stretches may drop to weaker 4G.",
    planning:
      "Resort Wi‑Fi is useful, but most transfers, taxi apps, and restaurant bookings happen on mobile data. Set the eSIM as your cellular line before you board the shuttle so the connection is ready on arrival.",
  },
  egypt: {
    arrival:
      "Cairo (CAI) is the main arrival for Cairo, Giza, and Luxor. Sharm El Sheikh (SSH) and Hurghada (HRG) receive Red Sea travelers. Install at home and flip cellular data to the travel line when you arrive.",
    coverage:
      "Vodafone Egypt carries most traveler traffic in this corridor. Cairo and Giza have the most reliable 4G. Luxor, Aswan, and Red Sea resort areas are usually good in town, but signal can thin out on desert roads and Nile boat trips.",
    planning:
      "Cairo traffic can make ride-hailing slow, so build in time for transfers. Download offline maps for the Giza plateau and the Nile route, since signal is inconsistent at some monuments.",
  },
  indonesia: {
    arrival:
      "Jakarta (CGK) is the main gateway to Java and Sumatra, and Denpasar Bali (DPS) receives most island travelers. Complete the eSIM download on home Wi‑Fi so arrivals is not a settings lesson.",
    coverage:
      "Local data typically rides Telkomsel. Jakarta, Denpasar, and Yogyakarta have strong 4G. Ubud and rural Bali can be weaker in valleys and rice-terrace areas, so save your villa and driver contacts offline.",
    planning:
      "Bali traffic is slow, so ride apps and maps are most useful when you plan routes ahead. Keep a separate offline copy of your ferry or flight-connection times in case signal drops between islands.",
  },
  morocco: {
    arrival:
      "Most visitors land at Marrakech (RAK) or Casablanca (CMN). Agadir (AGA) serves the southern coast. Leave home with the eSIM already installed; airport Wi‑Fi is Plan B.",
    coverage:
      "Partner access is commonly via Maroc Telecom. Marrakech, Casablanca, Fes, Rabat, and Tangier have good 4G. Atlas Mountain villages and desert routes can drop to weak signal, so download maps before you travel into the hills.",
    planning:
      "Medina streets are hard to navigate by map, so offline maps with a pinned riad location matter. Keep your guide or driver contact saved offline for day trips where signal is unreliable.",
  },
  uae: {
    arrival:
      "Dubai International (DXB) is the main arrival for Dubai, and Abu Dhabi (AUH) and Sharjah (SHJ) serve the other emirates. Finish eSIM setup on reliable Wi‑Fi at home before you reach the terminal.",
    coverage:
      "Signal on the ground usually comes from Etisalat (e&). Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah have consistently strong 5G and 4G across the city and along the main highways.",
    planning:
      "If you are visiting more than one emirate, check that your data plan covers the full trip length and that you are not relying on hotel Wi‑Fi for route apps. The desert and mountain roads outside the cities are where a stable line helps most.",
  },
  // ——— Wave B ———
  jamaica: {
    arrival:
      "Montego Bay (MBJ) is the main arrival for the north coast, and Kingston (KIN) serves the capital. Home install first; after landing, select the travel eSIM for mobile data.",
    coverage:
      "Expect Digicel for day-to-day mobile data. Montego Bay, Ocho Rios, and Negril have the most reliable 4G. Blue Mountain and inland roads can be patchy, so save directions and tour details offline.",
    planning:
      "Most visitors book drivers, tours, and restaurants through messaging apps. Confirm your WhatsApp number works on the eSIM before the trip, and keep your home line active for bank codes. Save offline copies of tickets and lodging for Montego Bay before you lose signal between stops.",
  },
  bahamas: {
    arrival:
      "Nassau (NAS) on New Providence is the main gateway for the Bahamas. Many visitors then take a ferry or short flight to the Out Islands, so your data plan should cover the transfer days too.",
    coverage:
      "BTC carries most traveler traffic in this corridor. Nassau and Paradise Island have the strongest signal. Freeport, Exuma, and the smaller islands can have weaker coverage, so plan offline maps for boat trips.",
    planning:
      "Ferry and island-hop schedules change, so save the operator's timetable offline. Data is most useful for checking weather, marina updates, and taxi pickups while you are between islands. Check your data line before any boat crossing, since signal can change quickly once you are out on the water, and keep the ferry booking saved offline.",
  },
  barbados: {
    arrival:
      "Grantley Adams International (BGI) in Bridgetown is the arrival point for the whole island. Do the eSIM install at home — terminal Wi‑Fi is slower and more stressful.",
    coverage:
      "Local data typically rides Flow. Bridgetown, Holetown, Oistins, and Speightstown are well covered. Rural parts of the east coast can drop to weaker 4G. Between Bridgetown and Holetown, expect the strongest service in town centers and thinner pockets on longer rural stretches.",
    planning:
      "Many visitors rent cars for the coast road. Download offline maps before you drive, and keep your rental agency's contact details saved offline in case you miss a turn. Oistins and the south coast get busy in the evenings, so keep your restaurant and fish-fry booking details saved offline before you drive there.",
  },
  brazil: {
    arrival:
      "São Paulo Guarulhos (GRU) and Rio de Janeiro Galeão (GIG) are the main international arrivals. Install the eSIM before landing, since airport transfer apps and metro passes both run on mobile data.",
    coverage:
      "Partner access is commonly via Vivo. São Paulo, Rio de Janeiro, and Brasília have strong 4G. Salvador, Florianópolis, and beach areas are good in town but can weaken on coastal roads and in rural areas.",
    planning:
      "Brazil's cities are large and spread out, so ride-hailing and maps use more data than you might expect. Save the metro map and your hotel address offline, and check that your eSIM line is set for data before you leave the airport. Rio and São Paulo traffic can be heavy at rush hour, so save your pickup point and transfer details offline in case the signal drops in a tunnel.",
  },
  canada: {
    arrival:
      "Toronto Pearson (YYZ) and Vancouver (YVR) are the main arrival points. Get the travel profile onto the phone before you leave home Wi‑Fi. Keep YYZ transfer details and your first Toronto address offline in case the signal is slow past immigration.",
    coverage:
      "Signal on the ground usually comes from Rogers. Toronto, Vancouver, Montreal, Calgary, and Ottawa have strong 5G and 4G in the city. Rocky Mountain parks and rural highways can be weaker, so save your route offline.",
    planning:
      "Distances between cities are long. If you are driving between Toronto and Montreal or into the Rockies, offline maps and a saved list of rest stops are more reliable than live navigation. Toronto Pearson and Vancouver both have rail links into the city, and buying that ticket on your phone is easiest once the eSIM data line is active.",
  },
  france: {
    arrival:
      "Paris Charles de Gaulle (CDG) and Paris Orly (ORY) receive most international flights. Lyon, Nice, Marseille, and Bordeaux are common second stops. Install the eSIM before you travel so metro and train tickets can be bought from your phone on arrival.",
    coverage:
      "Expect Orange FR for day-to-day mobile data. Paris, Lyon, Nice, Marseille, and Bordeaux have strong 4G, and TGV routes are generally covered. Mountain villages and some Provence roads can be weaker.",
    planning:
      "Train tickets and museum timed-entry passes are often on mobile apps. Keep the confirmation saved offline, and confirm that your data line is on before you enter the station. Paris metro stations can have weak signal underground, so download the metro map and your train reservation before you go down the stairs.",
  },
  italy: {
    arrival:
      "Rome Fiumicino (FCO) and Milan Malpensa (MXP) are the main arrivals. Install the eSIM before landing so the airport train tickets and hotel check-in messages are available as soon as you arrive.",
    coverage:
      "TIM carries most traveler traffic in this corridor. Rome, Milan, Florence, Venice, and Naples have strong 4G. Amalfi Coast, Cinque Terre, and hill towns can drop to weak signal in narrow valleys.",
    planning:
      "Rome and Florence are walking cities where maps matter most. Download offline maps before you enter the historic centers, and save ferry and train times for Venice and the coast offline. Venice's water buses and the Cinque Terre trains both depend on live timetables, so save the schedule pages or screenshots offline before you leave the hotel.",
  },
  spain: {
    arrival:
      "Madrid Barajas (MAD) and Barcelona El Prat (BCN) are the main international gateways. Set the profile up at home, then make it the data line once you clear arrivals.",
    coverage:
      "Local data typically rides Movistar. Madrid, Barcelona, Seville, Valencia, and Málaga have strong 4G and 5G in the city. Andalusian hill villages and rural routes can be weaker.",
    planning:
      "Spanish city centers are dense and maps can drift near old streets. Offline maps for Barcelona's Gothic Quarter and Seville's old town help, and save your restaurant and train bookings offline. Timed-entry tickets for major sights are usually shown on your phone, so save the QR code offline in case the signal drops at the gate.",
  },
  "saudi-arabia": {
    arrival:
      "Jeddah (JED) is the usual arrival for Makkah and Madinah travelers, and Riyadh (RUH) serves the capital. Madinah (MED) is the direct arrival for many Umrah visits. Install the eSIM before you leave home so the transfer and hotel messages arrive on time.",
    coverage:
      "Partner access is commonly via STC. Makkah, Madinah, Jeddah, and Riyadh have strong coverage in the city. Keep a saved copy of your bookings and meeting points offline, because crowds can slow the network near the holy sites.",
    planning:
      "This hub is for Umrah and Hajj preparation as well as city visits. Check your passport and booking details before you leave. Keep emergency contacts saved offline, and confirm the eSIM line is set for data before you enter the crowded areas.",
  },
  // ——— Wave C ———
  usa: {
    arrival:
      "New York JFK, Los Angeles LAX, and Miami MIA are the most common arrivals, with many travelers also landing in Chicago and San Francisco. Ready the travel line before takeoff so maps work after immigration.",
    coverage:
      "Signal on the ground usually comes from T-Mobile. Major cities have strong 5G and 4G. National parks, desert highways, and rural areas can have weak or no signal, so download maps before you drive.",
    planning:
      "Distances are long and cities are spread out. Check that your data plan covers the full trip, and save rental car and national-park reservations offline in case the signal is weak on the road.",
  },
  uk: {
    arrival:
      "London Heathrow (LHR) and Gatwick (LGW) are the main arrivals, with Manchester (MAN) serving the north. Wrap up eSIM install before you head to the airport.",
    coverage:
      "Expect EE for day-to-day mobile data. London, Edinburgh, Manchester, Birmingham, and Glasgow have strong 5G and 4G. Highlands, rural Wales, and the coast can be weaker.",
    planning:
      "Rail travel between London and the north is the main use case. Keep ticket confirmations offline, and check that your data is set to the travel line before you board, since trains can be in areas with weak signal. Rail fares and seat reservations are often bought on the app, so save your tickets offline before you board, since trains can pass through areas with weak signal.",
  },
  germany: {
    arrival:
      "Frankfurt (FRA) and Munich (MUC) are the main international arrivals, with Berlin serving the capital. Get the eSIM on the phone before the flight — the first transfer needs its own data.",
    coverage:
      "Deutsche Telekom carries most traveler traffic in this corridor. Berlin, Munich, Frankfurt, Hamburg, and Cologne have strong 4G and 5G. Black Forest villages and mountain areas can be weaker.",
    planning:
      "Germany's rail network is the most useful reason to have data on the trip. Save your Deutsche Bahn tickets offline and check the platform number before you board, because station Wi‑Fi can be unreliable. Long-distance trains between Berlin, Munich, and Frankfurt can have weak signal in tunnels, so download timetables and ticket details before you board.",
  },
  japan: {
    arrival:
      "Tokyo Narita (NRT) and Haneda (HND), plus Osaka Kansai (KIX), are the main arrivals. Install the eSIM before landing, since the train pass, transit card, and first hotel check-in often depend on mobile data.",
    coverage:
      "Local data typically rides NTT Docomo. Tokyo, Osaka, Kyoto, Fukuoka, and Sapporo have strong 4G and 5G. Mountain and rural areas outside the main cities can be weaker.",
    planning:
      "Japanese train routes change often, so a live transit map is most useful on the move. Save your hotel address in Japanese and English offline, and keep your rail pass reservation saved in case signal drops underground. Tokyo's rail network is extensive and station signal can be weak underground, so save your route in an offline transit app before you change lines.",
  },
  "south-korea": {
    arrival:
      "Seoul Incheon (ICN) is the main international gateway, and Seoul Gimpo (GMP) serves domestic and regional flights. Pre-install so the airport-to-hotel hop is not stuck on café Wi‑Fi.",
    coverage:
      "Partner access is commonly via SK Telecom. Seoul, Busan, Incheon, Jeju, and Daegu have strong 5G and 4G. Mountain hiking trails and remote coastal areas can have weaker signal.",
    planning:
      "Seoul's subway and ride apps are the main daily data uses. Save your hotel address in Korean offline, and check that the eSIM line is selected as your data line before you use the subway. Seoul's subway transfers can be long and station signal is uneven underground, so save the map and your hotel address offline before you go down.",
  },
  australia: {
    arrival:
      "Sydney (SYD) and Melbourne (MEL) receive most international flights, with Brisbane and Perth as other main gateways. Install the eSIM before landing so your rideshare and train tickets are ready in the arrivals area.",
    coverage:
      "Signal on the ground usually comes from Telstra. Sydney, Melbourne, Brisbane, Perth, and the Gold Coast have strong 4G and 5G. Outback roads and national parks can have no signal for long stretches.",
    planning:
      "Outback drives need offline maps and a saved list of fuel and rest stops. Download route maps and any tour or campground reservations before you leave the coast. Beach towns and national-park roads often have no signal, so save tour meeting points and campground details offline before you leave the city.",
  },
  argentina: {
    arrival:
      "Buenos Aires Ezeiza (EZE) is the main international airport, and Aeroparque (AEP) handles domestic and regional flights. Install before departure; treat airport Wi‑Fi as backup only.",
    coverage:
      "Expect Claro for day-to-day mobile data. Buenos Aires, Mendoza, Córdoba, Bariloche, and Ushuaia have good 4G. Patagonia roads and remote estancias can be weaker, so save maps and bus times offline.",
    planning:
      "Patagonia is far apart in distance and signal. Download offline maps for Bariloche and Ushuaia, and keep your bus and hotel reservations saved before you leave the city. Buenos Aires is easiest with a ride app and a map, so confirm the eSIM line is selected for data before you leave Ezeiza or Aeroparque.",
  },
  chile: {
    arrival:
      "Santiago (SCL) is the main international gateway for central Chile, with flights to Patagonia and the north connecting through it. Turn the travel profile on before you fly so rides work past passport control.",
    coverage:
      "Entel carries most traveler traffic in this corridor. Santiago, Valparaíso, and Viña del Mar have strong 4G. Puerto Varas, the Atacama Desert, and the south can have weaker signal.",
    planning:
      "The Atacama and the Lake District are remote, so offline maps and saved tour meeting points matter. Keep a copy of your reservations offline before you leave Santiago. Santiago's metro and ride apps are the main data uses in the city, and Atacama tour meeting points should be saved offline before you leave town.",
  },
  ghana: {
    arrival:
      "Accra (ACC) is the main international airport for Ghana. Finish eSIM setup at home, then point mobile data at that line after landing so the first transfer into Accra is not stuck on terminal Wi‑Fi.",
    coverage:
      "Local data typically rides MTN across Accra, Kumasi, Tema, and Cape Coast with usable 4G in town. Tamale and longer rural road routes can thin out, so save key pins before you leave the city.",
    planning:
      "Accra evening traffic stretches airport transfers — keep hotel address and driver contact offline, and confirm the eSIM is the active data line before you leave the terminal for ride-hailing and messaging.",
  },
  greece: {
    arrival:
      "Athens (ATH) is the main arrival for the mainland and most island connections. Heraklion (HER) on Crete receives direct flights from Europe. Install before the flight; the first ground transfer should not need terminal Wi‑Fi.",
    coverage:
      "Partner access is commonly via Cosmote. Athens, Thessaloniki, Santorini, Mykonos, and Crete have strong 4G. Smaller islands and mountain villages can be weaker, so download maps before you leave the main ports.",
    planning:
      "Ferry schedules change with the weather and season. Save the operator's timetable and your ticket details offline, and check the port before you leave the hotel. Ferry operators post schedule changes at short notice, so check the port and ticket details offline before you leave the hotel each morning.",
  },
  india: {
    arrival:
      "Delhi (DEL) and Mumbai (BOM) are the main international arrivals, with many travelers also flying into Bengaluru. Make sure the travel line is installed before the flight for post-immigration maps.",
    coverage:
      "Signal on the ground usually comes from Jio. Delhi, Mumbai, Bengaluru, Jaipur, and Goa have strong 4G. Himalayan roads and rural areas can have weaker coverage.",
    planning:
      "Ride-hailing and maps are the main data use in big cities. Save your hotel address offline, and check that your eSIM line is selected before you leave the airport, since many taxis need the app to book. Save offline copies of tickets and lodging for Delhi before you lose signal between stops.",
  },
  ireland: {
    arrival:
      "Dublin (DUB) is the main international gateway, with Cork and Shannon serving the south and west. Do not wait for airport Wi‑Fi to finish the eSIM — do it before you fly.",
    coverage:
      "Expect Vodafone IE for day-to-day mobile data. Dublin, Cork, Galway, Limerick, and Belfast have strong 4G and 5G. The Wild Atlantic Way coast and the Connemara area can have weak signal.",
    planning:
      "West-coast drives along the Wild Atlantic Way and Ring of Kerry often lose signal for long stretches — download the route plus car-rental and ferry bookings before you leave Dublin or Galway.",
  },
  jordan: {
    arrival:
      "Queen Alia International (AMM) in Amman is the main arrival for Jordan. Land with the travel line already on the phone so the first ride is not blocked.",
    coverage:
      "Zain carries most traveler traffic in this corridor. Amman, Aqaba, and the main highways have good 4G. Petra, the Dead Sea, and Wadi Rum can have weaker signal in the valleys and desert.",
    planning:
      "Wadi Rum and the desert roads often have no signal. Download offline maps and save your guide's contact details and meeting point offline before you leave Amman or Aqaba. Petra's entry tickets and Wadi Rum jeep bookings are often on mobile apps, so save the confirmations offline before you leave Amman or Aqaba.",
  },
  kenya: {
    arrival:
      "Nairobi (NBO) is the main international gateway, and Mombasa (MBA) serves the coast. Install at home and flip cellular data to the travel line when you arrive.",
    coverage:
      "Local data typically rides Safaricom. Nairobi, Mombasa, Nakuru, Kisumu, and Diani have good 4G. Safari parks and rural routes can have weaker signal. Between Nairobi and Mombasa, expect the strongest service in town centers and thinner pockets on longer rural stretches.",
    planning:
      "Safari and park drives often have no coverage. Save your lodge and driver contacts offline, and download park maps before you leave the city. Park roads can be dusty and the signal drops quickly away from town, so save your lodge and driver details offline before you leave Nairobi or Mombasa.",
  },
  malaysia: {
    arrival:
      "Kuala Lumpur (KUL) is the main international gateway, and Penang (PEN) serves the north. Install ahead of the flight so transfers do not lean on terminal Wi‑Fi.",
    coverage:
      "Partner access is commonly via Maxis. Kuala Lumpur, Penang, and Johor Bahru have strong 4G. Langkawi and the rural east coast can have weaker coverage.",
    planning:
      "Island ferry times and Grab bookings are the main data uses outside the cities. Save the ferry timetable offline and confirm the eSIM is set for data before you leave the terminal. Penang's George Town and Langkawi both have many small roads, so download offline maps and keep your ferry or car rental details saved offline.",
  },
  netherlands: {
    arrival:
      "Amsterdam Schiphol (AMS) is the main international arrival, and it is well connected to the city by train. Complete the eSIM download on home Wi‑Fi so arrivals is not a settings lesson.",
    coverage:
      "Signal on the ground usually comes from KPN. Amsterdam, Rotterdam, The Hague, Utrecht, and Eindhoven have strong 4G and 5G. Rural areas and the Wadden coast can be weaker.",
    planning:
      "Cycling and rail are the main ways to get around, so keep your train and bike-share apps on the travel line. Save your station and route details offline in case the signal drops between towns. Bike hire and the national rail app both use mobile data, so keep the eSIM set as your data line and save the station details offline.",
  },
  nigeria: {
    arrival:
      "Lagos (LOS) is the main international gateway, and Abuja (ABV) serves the capital. Leave home with the eSIM already installed; airport Wi‑Fi is Plan B for messaging a driver from LOS or ABV arrivals.",
    coverage:
      "Expect MTN for day-to-day mobile data in Lagos, Abuja, Port Harcourt, Ibadan, and Kano with solid city 4G. Rural roads and some intercity routes drop off, so keep offline maps for those stretches.",
    planning:
      "Lagos and Abuja traffic change pickup windows quickly — save hotel, driver, and meeting-point details offline before each cross-city hop, and use the eSIM for messaging and ride-hailing rather than hunting Wi‑Fi. Save offline copies of tickets and lodging for Lagos before you lose signal between stops.",
  },
  panama: {
    arrival:
      "Panama City Tocumen (PTY) is the main international airport for the country. Ready the travel line before takeoff so maps work after immigration. Keep PTY transfer details and your first Panama City address offline in case the signal is slow past immigration.",
    coverage:
      "+Móvil carries most traveler traffic in this corridor. Panama City and Coronado have strong 4G. Boquete, Bocas del Toro, and the Caribbean islands can have weaker coverage.",
    planning:
      "Boat transfers to Bocas del Toro and the San Blas islands often have no signal. Save your boat and hotel confirmations offline and download maps before you leave the mainland. Panama City's Metro and ride apps depend on data, so keep the eSIM set as your data line and save the Casco Viejo or hotel address offline before you travel.",
  },
  peru: {
    arrival:
      "Lima Jorge Chávez (LIM) is the main international gateway, and Cusco (CUZ) receives most travelers heading to Machu Picchu. Home install first; after landing, select the travel eSIM for mobile data.",
    coverage:
      "Local data typically rides Movistar. Lima, Miraflores, Arequipa, and Cusco have strong 4G. The Sacred Valley, Inca Trail, and mountain towns can have weak signal.",
    planning:
      "Altitude in Cusco and the Sacred Valley makes early days slower, so download maps and your train and entry-ticket details before you travel. Signal is weak on the trail, so save everything offline. Cusco is at high altitude and the Inca Trail has little signal, so save your trail permit, train times, and guide details offline before you leave the city.",
  },
  philippines: {
    arrival:
      "Manila (MNL) is the main international gateway, and Cebu (CEB) serves the Visayas. Get the eSIM on the phone before the flight — the first transfer needs its own data.",
    coverage:
      "Partner access is commonly via Globe. Manila, Cebu, Davao, and Boracay have good 4G. Palawan and smaller islands can have weaker coverage. Between Manila and Cebu, expect the strongest service in town centers and thinner pockets on longer rural stretches.",
    planning:
      "Island hopping depends on ferry schedules and weather. Save your ferry timetable and resort contact offline, and check the port before you leave the hotel. Inter-island ferries and domestic flights can change without much notice, so save your booking details and the port contact offline before you travel.",
  },
  portugal: {
    arrival:
      "Lisbon (LIS) and Porto (OPO) are the main international arrivals, with Faro (FAO) serving the Algarve. Finish eSIM setup on reliable Wi‑Fi at home before you reach the terminal.",
    coverage:
      "Signal on the ground usually comes from MEO. Lisbon, Porto, Faro, and Sintra have strong 4G. Madeira and rural Alentejo can have weaker signal. Between Lisbon and Porto, expect the strongest service in town centers and thinner pockets on longer rural stretches.",
    planning:
      "Lisbon and Porto are hilly and maps help a lot on steep streets. Download offline maps for both cities and save tram and train times offline. Lisbon's trams and Porto's metro are easiest to use on mobile data, so keep your transit app on the eSIM line and save the route offline.",
  },
  qatar: {
    arrival:
      "Doha Hamad (DOH) is the main international airport. Wrap up eSIM install before you head to the airport. Keep DOH transfer details and your first Doha address offline in case the signal is slow past immigration.",
    coverage:
      "Expect Ooredoo for day-to-day mobile data. Doha, The Pearl, Katara, Souq Waqif, and Lusail have strong 5G and 4G. Desert roads outside the city can have weaker signal.",
    planning:
      "Doha is compact, and most visits use taxi apps, maps, and messaging. Confirm your data line is on before you go to the markets, where signal can dip in covered alleys. Metro, taxi, and transport apps use data constantly in Doha, so keep the eSIM set as your data line and save your hotel and museum tickets offline.",
  },
  singapore: {
    arrival:
      "Singapore Changi (SIN) is the main gateway. Turn the travel profile on before you fly so rides work past passport control. Keep SIN transfer details and your first Marina Bay address offline in case the signal is slow past immigration.",
    coverage:
      "Singtel carries most traveler traffic in this corridor. Marina Bay, Orchard, Chinatown, Sentosa, and Changi have strong 5G and 4G. Some MRT underground stretches can have weaker signal.",
    planning:
      "Singapore is small and well connected, so most visits use data for transit, maps, and restaurant bookings. Save the MRT map and your hotel address offline in case the signal drops underground. The MRT and bus apps both use data, and some underground platforms have weaker signal, so keep your route and hotel address saved offline.",
  },
  "south-africa": {
    arrival:
      "Johannesburg (JNB) and Cape Town (CPT) are the main international arrivals. Set the profile up at home, then make it the data line once you clear arrivals.",
    coverage:
      "Local data typically rides Vodacom. Cape Town, Johannesburg, Durban, Pretoria, and Stellenbosch have strong 4G. Garden Route and rural areas can have weaker signal. Between Cape Town and Johannesburg, expect the strongest service in town centers and thinner pockets on longer rural stretches.",
    planning:
      "Distances between cities are long. Download offline maps for the Garden Route and save your reservations offline, since signal is patchy on the coastal and rural roads. Cape Town's winelands and the Garden Route are both driving-heavy areas, so keep your rental and reservation details saved offline before you leave the city.",
  },
  switzerland: {
    arrival:
      "Zurich (ZRH) and Geneva (GVA) are the main international arrivals. Pre-install so the airport-to-hotel hop is not stuck on café Wi‑Fi. Keep ZRH transfer details and your first Zurich address offline in case the signal is slow past immigration.",
    coverage:
      "Partner access is commonly via Swisscom. Zurich, Geneva, Bern, Lucerne, and Interlaken have strong 4G and 5G. Mountain railways and high valleys can have weaker signal.",
    planning:
      "Swiss trains and mountain railways run to tight timetables. Save your rail pass and mountain-train times offline, and check the platform before you board, since signal can drop in tunnels. Mountain railways run to tight timetables and the signal can weaken in deep valleys, so save the rail timetable and your pass details offline.",
  },
  vietnam: {
    arrival:
      "Ho Chi Minh City Tan Son Nhat (SGN) and Hanoi Noi Bai (HAN) are the main international arrivals. Do the eSIM install at home — terminal Wi‑Fi is slower and more stressful.",
    coverage:
      "Signal on the ground usually comes from Viettel. Ho Chi Minh City, Hanoi, Da Nang, Hoi An, and Nha Trang have strong 4G. Ha Long Bay, Sapa, and the remote highlands can have weaker signal.",
    planning:
      "Motorbike and ride-hailing apps are the main data uses in the cities. Save your hotel address offline in Vietnamese and English, and download offline maps before you leave for the mountains or the bay. Save offline copies of tickets and lodging for Ho Chi Minh City before you lose signal between stops.",
  },
  // ——— Wave D ———
  kuwait: {
    arrival:
      "Kuwait International Airport (KWI) is the single main gateway for the country, sitting south of Kuwait City. Install the eSIM on Wi‑Fi before you fly so airport transfers, hotel check-in messages, and ride apps work as soon as you clear customs.",
    coverage:
      "Expect Zain and Ooredoo KW for day-to-day mobile data. Kuwait City, Salmiya, Hawalli, Jahra, and Fahaheel have strong 5G and 4G across urban areas and along the main coastal highways.",
    planning:
      "Most trips center on Kuwait City, Salmiya, and business or family visits around the gulf coast. Ride-hailing, maps, and messaging are the main data uses; save your hotel address and meeting points offline before heading out.",
  },
  bahrain: {
    arrival:
      "Bahrain International Airport (BAH) in Muharraq is a short drive from Manama and Seef. Make sure the travel line is installed before the flight for post-immigration maps.",
    coverage:
      "Batelco and Zain BH carry most traveler traffic in this corridor. Manama, Muharraq, Riffa, Seef, and Amwaj Islands have consistent 5G and 4G coverage across the island.",
    planning:
      "Bahrain is compact, so most travelers use mobile data for navigation, ride-hailing, and restaurant bookings rather than long-distance travel. Keep your causeway or onward flight details saved offline if you are crossing into Saudi Arabia. Save offline copies of tickets and lodging for Manama before you lose signal between stops.",
  },
  oman: {
    arrival:
      "Muscat International Airport (MCT) is the main arrival for northern Oman and the mountains, with connecting flights south to Salalah. Install before the flight; the first ground transfer should not need terminal Wi‑Fi.",
    coverage:
      "Local data typically rides Omantel and Ooredoo OM. Muscat, Salalah, Nizwa, Sur, and Sohar have reliable 4G and 5G in town. Mountain passes, wadis, and desert camps can drop to weak or no signal.",
    planning:
      "Road trips to Nizwa, Jebel Akhdar, or Wahiba Sands require offline maps. Download your route, camp coordinates, and fuel-stop locations before leaving Muscat, and keep your rental agency's number saved offline.",
  },
  "trinidad-and-tobago": {
    arrival:
      "Piarco International (POS) serves Port of Spain on Trinidad, while A.N.R. Robinson (TAB) serves Crown Point on Tobago. Install before departure; treat airport Wi‑Fi as backup only.",
    coverage:
      "Partner access is commonly via Digicel and bmobile. Port of Spain, San Fernando, Chaguanas, Scarborough, and Crown Point have good 4G. Rainforest roads and quieter bays on Tobago can have weaker signal.",
    planning:
      "If you are splitting your trip between Trinidad and Tobago, save your ferry or domestic flight confirmation offline. Ride apps and WhatsApp are the main ways to coordinate drivers and tours across both islands. Save offline copies of tickets and lodging for Port of Spain before you lose signal between stops.",
  },
  aruba: {
    arrival:
      "Queen Beatrix International Airport (AUA) in Oranjestad is minutes from Eagle Beach and Palm Beach. Get the travel profile onto the phone before you leave home Wi‑Fi.",
    coverage:
      "Signal on the ground usually comes from Digicel and Setar. Oranjestad, Palm Beach, Eagle Beach, Noord, and San Nicolas have solid 4G coverage. Arikok National Park and the rugged north coast can have patchy signal.",
    planning:
      "Aruba is easy to explore by rental car, and offline maps help when driving out to San Nicolas or the national park. Keep your snorkel tour and dinner reservations saved offline so you do not rely on beach Wi‑Fi.",
  },
  "puerto-rico": {
    arrival:
      "Luis Muñoz Marín International Airport (SJU) in San Juan is the main arrival for the island. Finish eSIM setup at home, then point mobile data at that line after landing.",
    coverage:
      "Expect T-Mobile and Claro PR for day-to-day mobile data. San Juan, Condado, Old San Juan, Ponce, and Rincón have strong 5G and 4G. El Yunque rainforest and central mountain roads can drop to weaker signal.",
    planning:
      "If you are driving to Rincón, Ponce, or the ferry terminal for Vieques and Culebra, download offline maps in advance. Save ferry tickets and rainforest entry confirmations offline before leaving the San Juan metro area. Save offline copies of tickets and lodging for San Juan before you lose signal between stops.",
  },
  austria: {
    arrival:
      "Vienna International (VIE) handles most long-haul flights, and Salzburg (SZG) serves the western Alps. Land with the travel line already on the phone so the first ride is not blocked.",
    coverage:
      "A1 and Magenta carry most traveler traffic in this corridor. Vienna, Salzburg, Innsbruck, and Graz have strong 5G and 4G. Hallstatt and high alpine valleys or rail tunnels can drop to weaker signal.",
    planning:
      "Austrian rail (ÖBB) tickets and city transit passes are easiest on mobile data. Save your train reservations, hotel addresses, and mountain cable-car timetables offline, because signal can dip in alpine tunnels and deep valleys. Save offline copies of tickets and lodging for Vienna before you lose signal between stops.",
  },
  belgium: {
    arrival:
      "Brussels Airport (BRU) is the main international gateway, with direct trains into Brussels, Antwerp, Ghent, and Bruges. Complete the eSIM download on home Wi‑Fi so arrivals is not a settings lesson.",
    coverage:
      "Local data typically rides Proximus and Orange BE. Brussels, Antwerp, Bruges, Ghent, and Leuven have reliable 5G and 4G across city centers and along the main rail corridors.",
    planning:
      "Most visitors move between cities by train. Keep your SNCB rail tickets, hotel addresses, and museum time slots saved offline, and confirm the eSIM line is active for mobile data before boarding so you can check platform changes and local trams. Save offline copies of tickets and lodging for Brussels before you lose signal between stops.",
  },
  poland: {
    arrival:
      "Warsaw Chopin (WAW) is the main international hub, and Kraków (KRK) receives many European flights. Install the eSIM before landing so airport train tickets, ride-hailing apps, and hotel directions work immediately.",
    coverage:
      "Partner access is commonly via Orange PL and Play. Warsaw, Kraków, Gdańsk, Wrocław, and Poznań have strong 5G and 4G. Rural rail stretches and Tatra Mountain trails can have weaker coverage.",
    planning:
      "Intercity trains between Warsaw, Kraków, and Gdańsk are the main reason to have steady mobile data. Save your PKP train tickets and hotel addresses offline, and download trail maps if you head south toward the mountains.",
  },
  sweden: {
    arrival:
      "Stockholm Arlanda (ARN) is the main international arrival, linked to the city by the Arlanda Express and commuter rail. Finish eSIM setup on reliable Wi‑Fi at home before you reach the terminal.",
    coverage:
      "Signal on the ground usually comes from Telia and Tele2. Stockholm, Gothenburg, Malmö, and Uppsala have strong 5G and 4G. Kiruna and remote northern Lapland roads can have weaker signal outside town.",
    planning:
      "Sweden is largely cashless and relies on mobile apps for transit, parking, and tickets. Keep your SJ train reservations, hotel check-in codes, and northern-lights tour contacts saved offline, especially if you are traveling north to Kiruna. Save offline copies of tickets and lodging for Stockholm before you lose signal between stops.",
  },
  maldives: {
    arrival:
      "Velana International Airport (MLE) near Malé is the arrival point for the entire country, where travelers transfer by speedboat or seaplane to their island. Install at home and flip cellular data to the travel line when you arrive.",
    coverage:
      "Expect Dhiraagu and Ooredoo MV for day-to-day mobile data. Malé, Hulhumalé, Maafushi, Addu, and main resort islands in Ari Atoll have good 4G. Open-water boat crossings can drop to weak or no signal.",
    planning:
      "Speedboat and seaplane schedules depend on weather and flight times. Save your resort's WhatsApp contact and transfer confirmation offline before boarding, so you can coordinate at the airport pier without relying on terminal Wi‑Fi.",
  },
  china: {
    arrival:
      "Shanghai Pudong (PVG) and Beijing Capital (PEK) are the main international gateways, with Guangzhou, Shenzhen, and Chengdu as major hubs. Install the eSIM before you depart, because activating new profiles after landing can be difficult.",
    coverage:
      "China Mobile and China Unicom carry most traveler traffic in this corridor. Shanghai, Beijing, Guangzhou, Shenzhen, and Chengdu have strong 5G and 4G in urban areas and along high-speed rail lines.",
    planning:
      "Set up payment apps, offline maps, and translation tools before your flight, and save your hotel address in Chinese characters offline. Confirm your eSIM line is active for cellular data before leaving the airport terminal.",
  },
  // ——— Wave E ———
  norway: {
    arrival:
      "Oslo Gardermoen (OSL) is the main arrival for Oslo and the east, and Bergen (BGO) serves the fjord route. Home install first; after landing, select the travel eSIM for mobile data.",
    coverage:
      "Local data typically rides Telenor and Telia. Oslo, Bergen, Tromsø, Stavanger, and Trondheim have strong 5G and 4G in town. Mountain tunnels and remote fjord villages can drop to weaker signal.",
    planning:
      "Fjord ferries and scenic rail timetables change with the season and weather. Save the operator timetable and your booking confirmations offline, and download route maps before you leave the cities for the mountains.",
  },
  denmark: {
    arrival:
      "Copenhagen Airport (CPH) is the main arrival for Denmark, with direct metro and rail links into the city. Do not wait for airport Wi‑Fi to finish the eSIM — do it before you fly.",
    coverage:
      "Partner access is commonly via TDC and 3. Copenhagen, Aarhus, Odense, Aalborg, and Roskilde have strong 5G and 4G. Rural coastal roads on Jutland and some island ferry routes can be weaker.",
    planning:
      "Copenhagen is compact and easy to navigate by bike, but the metro and bike-share apps need mobile data. Save your train tickets to Aarhus or Odense offline, since the signal can drop on long rail stretches.",
  },
  iceland: {
    arrival:
      "Keflavík International Airport (KEF) is the only main arrival point for most visitors, about a drive from Reykjavík. Do the eSIM install at home — terminal Wi‑Fi is slower and more stressful.",
    coverage:
      "Signal on the ground usually comes from Síminn and Nova. Reykjavík, Akureyri, Selfoss, and the main Ring Road towns have good 4G. The highlands and remote fjords have sparse coverage and can be out of range for long stretches.",
    planning:
      "Ring Road driving and aurora trips depend on weather and road conditions. Download offline maps and save the Vegagerðin road-status and tour pickup details offline before you leave Reykjavík, since signal is limited beyond the main towns.",
  },
  croatia: {
    arrival:
      "Dubrovnik (DBV), Split (SPU), and Zagreb (ZAG) are the main arrival airports. Set the profile up at home, then make it the data line once you clear arrivals.",
    coverage:
      "Expect Tele2 for day-to-day mobile data. Zagreb, Split, and Dubrovnik have strong 4G and 5G. Smaller Adriatic islands and the inland national-park roads can have weaker coverage.",
    planning:
      "Island ferries leave from specific ports and schedules change in shoulder season. Save your ferry tickets, port locations, and apartment check-in details offline before you travel between islands. Save offline copies of tickets and lodging for Dubrovnik before you lose signal between stops.",
  },
  czechia: {
    arrival:
      "Prague Airport (PRG) is the main arrival for Czechia, with airport bus and train links into the city. Ready the travel line before takeoff so maps work after immigration.",
    coverage:
      "O2 and Vodafone carry most traveler traffic in this corridor. Prague, Brno, Olomouc, Karlovy Vary, and Český Krumlov have strong 4G and 5G in town. Rural castle routes and forest roads can be patchier.",
    planning:
      "Prague trams and metro are easiest with the transit app on mobile data. Save your day-trip train times to Český Krumlov or Brno offline, and download the old-town map before you leave the hotel.",
  },
  hungary: {
    arrival:
      "Budapest Ferenc Liszt International Airport (BUD) is the main arrival for Hungary, with airport transfers into the city centre. Finish eSIM setup at home, then point mobile data at that line after landing.",
    coverage:
      "Local data typically rides Telenor Hungary and Vodafone. Budapest, Debrecen, Szeged, Pécs, and Eger have strong 4G and 5G. Lake Balaton and rural hill towns can have weaker signal.",
    planning:
      "Budapest's river crossings and metro lines are easy to navigate on maps, but signal can dip under the Danube bridges and inside older stations. Save your hotel address and ride-app details offline before heading out.",
  },
  "new-zealand": {
    arrival:
      "Auckland Airport (AKL) and Christchurch Airport (CHC) are the main arrivals for New Zealand. Install ahead of the flight so transfers do not lean on terminal Wi‑Fi.",
    coverage:
      "Partner access is commonly via One NZ. Auckland, Wellington, Christchurch, Queenstown, and Rotorua have good 4G. Fiordland, alpine passes, and remote bays can have no signal for long stretches.",
    planning:
      "Road trips between the North and South Island depend on ferry timetables and weather. Download offline maps for Fiordland and the mountain passes, and save campsite bookings and ferry confirmations offline before you drive.",
  },
  "hong-kong": {
    arrival:
      "Hong Kong International Airport (HKG) is the main arrival, with the Airport Express providing fast rail links to central districts. Get the travel profile onto the phone before you leave home Wi‑Fi.",
    coverage:
      "Signal on the ground usually comes from CSL and SmarTone. Central, Tsim Sha Tsui, Causeway Bay, and Mong Kok have strong 5G and 4G. Some underground MTR stretches and the Lantau trails can have weaker signal.",
    planning:
      "Hong Kong's MTR and ferry routes are easy to use with a transit app, but platform signal can drop underground. Save your ferry times to Lantau and your hotel address offline before heading out for the day.",
  },
  "sri-lanka": {
    arrival:
      "Bandaranaike International Airport (CMB) near Colombo is the main arrival for Sri Lanka. Install at home and flip cellular data to the travel line when you arrive.",
    coverage:
      "Expect Hutch for day-to-day mobile data. Colombo, Kandy, Galle, Ella, and Sigiriya have good 4G. Hill-country roads and tea-estate areas can have weaker signal between towns.",
    planning:
      "Train journeys between Kandy and Ella are scenic but often crowded, and timetables can shift. Save your train times, driver contact, and hotel details offline, and download hill-country maps before you leave Colombo. Save offline copies of tickets and lodging for Colombo before you lose signal between stops.",
  },
  pakistan: {
    arrival:
      "Karachi (KHI), Lahore (LHE), and Islamabad (ISB) are the main international arrival points. Turn the travel profile on before you fly so rides work past passport control.",
    coverage:
      "Jazz carries most traveler traffic in this corridor. Karachi, Lahore, Islamabad, Rawalpindi, and Peshawar have good 4G. Northern valleys and mountain roads can be patchy, so save key contacts and bookings offline.",
    planning:
      "Traffic in Karachi and Lahore can be heavy, so build time into transfers. Save your driver's contact, pickup point, and hotel address offline, and check that the eSIM line is selected for data before you leave the airport.",
  },
  ecuador: {
    arrival:
      "Quito Mariscal Sucre International (UIO) and Guayaquil José Joaquín de Olmedo (GYE) are the main arrivals. Home install first; after landing, select the travel eSIM for mobile data.",
    coverage:
      "Local data typically rides Claro EC and Movistar EC. Quito, Guayaquil, Cuenca, and Baños have good 4G. The Andes, rural roads, and Galápagos islands can be slower or intermittent.",
    planning:
      "Galápagos flights and boat transfers depend on schedules and weather. Save your flight, boat, and lodging confirmations offline before you travel, and download Andes route maps if you are driving between cities. Save offline copies of tickets and lodging for Quito before you lose signal between stops.",
  },
  // ——— Wave F ———
  finland: {
    arrival:
      "Helsinki Airport (HEL) is the main gateway, with train and bus links into the city. Get the eSIM on the phone before the flight — the first transfer needs its own data.",
    coverage:
      "Partner access is commonly via Elisa and Telia. Helsinki, Tampere, Turku, and Oulu have strong 5G and 4G. Lapland highways and remote lake roads can thin out between towns.",
    planning:
      "Winter aurora trips and summer lake itineraries both depend on weather windows. Download offline maps for Lapland before you leave Helsinki, and save train bookings to Tampere or Rovaniemi offline. Save offline copies of tickets and lodging for Helsinki before you lose signal between stops.",
  },
  malta: {
    arrival:
      "Malta International Airport (MLA) is the only main arrival for the islands, a short ride from Valletta and Sliema. Make sure the travel line is installed before the flight for post-immigration maps.",
    coverage:
      "Signal on the ground usually comes from GO and Melita. Valletta, Sliema, St. Julian's, and Mdina have solid 4G and 5G. The Gozo ferry approach and some cliff paths can have weaker signal.",
    planning:
      "Gozo day trips turn on ferry schedules that shift with wind and season. Save ferry times and your Gozo lodging details offline before you leave the main island.",
  },
  romania: {
    arrival:
      "Bucharest Henri Coandă Airport (OTP) is the main international arrival, with transfers into the city centre. Leave home with the eSIM already installed; airport Wi‑Fi is Plan B.",
    coverage:
      "Expect Orange RO and Vodafone for day-to-day mobile data. Bucharest, Cluj-Napoca, Brașov, Timișoara, and Sibiu have strong 4G and 5G. Carpathian mountain roads can be patchier.",
    planning:
      "Transylvania road trips and castle day trains need tickets and maps ready before you leave Bucharest. Save Brașov and Sibiu bookings offline, and download mountain route maps for rural stretches. Save offline copies of tickets and lodging for Bucharest before you lose signal between stops.",
  },
  cyprus: {
    arrival:
      "Larnaca (LCA) and Paphos (PFO) are the main arrivals for Cyprus. Land with the travel line already on the phone so the first ride is not blocked.",
    coverage:
      "Cyta and Epic carry most traveler traffic in this corridor. Nicosia, Limassol, Larnaca, Paphos, and Ayia Napa have good 4G and 5G along the coast. Troodos mountain villages and some inland vineyard roads can have thinner coverage.",
    planning:
      "Coastal drives between Larnaca, Limassol, and Paphos are straightforward with mobile maps. Download offline maps before climbing into the Troodos range, save villa check-in codes offline, and keep a paper note of your rental desk meeting point.",
  },
  fiji: {
    arrival:
      "Nadi International Airport (NAN) is the main arrival for most visitors, with transfers to Denarau and domestic legs to Suva or the islands. Set the profile up at home, then make it the data line once you clear arrivals.",
    coverage:
      "Local data typically rides Vodafone Fiji and Digicel. Nadi, Denarau, Suva, and Lautoka have usable 4G. Outer islands and boat crossings can be intermittent or out of range.",
    planning:
      "Resort pickups and inter-island boats run on confirmation messages. Save pickup times and boat tickets offline, and do not rely on live signal once you leave the main towns.",
  },
  taiwan: {
    arrival:
      "Taiwan Taoyuan International Airport (TPE) is the main arrival for Taipei, with Airport MRT links into the city. Pre-install so the airport-to-hotel hop is not stuck on café Wi‑Fi.",
    coverage:
      "Partner access is commonly via Chunghwa Telecom and FarEasTone. Taipei, Taichung, Kaohsiung, and Tainan have dense 5G and 4G. High mountain trails and some east-coast tunnels toward Hualien can drop signal for stretches.",
    planning:
      "High-speed rail tickets and night-market evenings are easier with mobile data. Save HSR bookings offline, screenshot your hotel address in Chinese characters, and download trail maps before heading to Hualien or Taroko day trips.",
  },
  lebanon: {
    arrival:
      "Beirut Rafic Hariri International Airport (BEY) is the main gateway. Ready the travel line before takeoff so maps work after immigration. Keep BEY transfer details and your first Beirut address offline in case the signal is slow past immigration.",
    coverage:
      "Signal on the ground usually comes from Alfa and touch. Beirut, Byblos, Tripoli, and Sidon have usable 4G along the coast. Mountain villages inland can vary hour to hour.",
    planning:
      "Coastal drives and family visits inland both benefit from contacts saved offline. Confirm your eSIM line is set for data before you leave BEY, and keep hotel WhatsApp details available without signal.",
  },
  tanzania: {
    arrival:
      "Julius Nyerere International in Dar es Salaam (DAR) and Kilimanjaro International near Arusha (JRO) are the main safari and city arrivals. Wrap up eSIM install before you head to the airport.",
    coverage:
      "Expect Vodacom and Airtel for day-to-day mobile data. Dar es Salaam, Arusha, Moshi, and Stone Town have usable 4G. Safari parks, crater rims, and remote coastal stretches can thin out quickly once you leave the main towns.",
    planning:
      "Safari days and Zanzibar ferry legs depend on pickup windows. Save lodge contacts, park gate instructions, and ferry times offline before you leave town coverage, and keep a power bank charged for long game drives.",
  },
  uganda: {
    arrival:
      "Entebbe International Airport (EBB) is the main arrival, about an hour from Kampala depending on traffic. Turn the travel profile on before you fly so rides work past passport control.",
    coverage:
      "MTN and Airtel carry most traveler traffic in this corridor. Kampala, Entebbe, and Jinja have solid 4G in town. Western parks and rural roads toward Fort Portal and the crater lakes can be patchier between hills.",
    planning:
      "Kampala traffic makes timing unpredictable, so keep driver contacts offline. Download maps before park routes west of the city, confirm the travel line is selected for data at EBB, and screenshot lodge gate instructions.",
  },
  rwanda: {
    arrival:
      "Kigali International Airport (KGL) is the main arrival for Rwanda. Complete the eSIM download on home Wi‑Fi so arrivals is not a settings lesson. Keep KGL transfer details and your first Kigali address offline in case the signal is slow past immigration.",
    coverage:
      "Local data typically rides MTN and Airtel. Kigali has strong 4G across most of the city. Musanze, the lake towns, and Nyungwe forest approaches can thin between hills and canopy cover.",
    planning:
      "Gorilla-trek permits and lodge pickups are time-sensitive. Save confirmation codes and driver contacts offline before leaving Kigali, download park approach maps in advance, and keep a paper backup of your permit number.",
  },
  senegal: {
    arrival:
      "Blaise Diagne International Airport (DSS) serves Dakar and the Petite Côte. Install before the flight; the first ground transfer should not need terminal Wi‑Fi. Keep DSS transfer details and your first Dakar address offline in case the signal is slow past immigration.",
    coverage:
      "Partner access is commonly via Orange and Free. Dakar, Thiès, and Saly have usable 4G. Rural roads toward Saint-Louis and some Petite Côte stretches can be thinner between towns.",
    planning:
      "Gorée ferry schedules and Petite Côte check-ins are easier with messages ready. Save ferry times and hotel pins offline before you leave central Dakar coverage, and download maps for the coast road before night arrivals.",
  },
  tunisia: {
    arrival:
      "Tunis-Carthage International Airport (TUN) is the main arrival for the capital and coastal resorts. Finish eSIM setup on reliable Wi‑Fi at home before you reach the terminal.",
    coverage:
      "Signal on the ground usually comes from Tunisie Telecom and Ooredoo. Tunis, Sousse, Sfax, and Hammamet have good 4G. Approaches toward Tozeur, oasis towns, and desert roads can be patchier once you leave the coast.",
    planning:
      "Medina navigation and desert day trips both benefit from offline backups. Save tour contacts and train times to Sousse offline, download desert route maps before leaving Tunis, and keep your guide’s number reachable without signal.",
  },
  // ——— Wave G (staged) ———
  guatemala: {
    arrival:
      "La Aurora International Airport (GUA) serves Guatemala City and most Antigua transfers. Get the travel profile onto the phone before you leave home Wi‑Fi so the first shuttle booking is not stuck on terminal Wi‑Fi.",
    coverage:
      "Expect Tigo and Claro for day-to-day mobile data around Guatemala City and Antigua. Lake Atitlán towns and highland roads toward Quetzaltenango can thin between ridges, so save pins before you leave the capital.",
    planning:
      "Antigua cobblestones and lake boat schedules change with weather. Keep shuttle and hotel WhatsApp threads offline-ready, and confirm the travel line is selected for data before leaving GUA.",
  },
  honduras: {
    arrival:
      "Toncontín (TGU) and Palmerola (XPL) handle Tegucigalpa traffic; San Pedro Sula (SAP) and Roatán (RTB) cover the north and Bay Islands. Wrap up eSIM install before you head to the airport so island ferry messages work after immigration.",
    coverage:
      "Local data typically rides Tigo and Claro in Tegucigalpa and San Pedro Sula. Roatán and Copán have usable town coverage, while rural mountain stretches drop off between villages.",
    planning:
      "Bay Islands hops depend on ferry and flight timing. Screenshot tickets and lodge pins before leaving SAP or RTB coverage, and keep a driver contact reachable without café Wi‑Fi. Keep a paper or screenshot backup of Roatán lodging and ferry references before phone battery dips on the boat.",
  },
  belize: {
    arrival:
      "Philip S. W. Goldson International Airport (BZE) is the main gateway for Belize City and the cayes. Do the eSIM install at home — terminal Wi‑Fi is slower and more stressful when you need a water taxi.",
    coverage:
      "Digi and Smart carry most traveler traffic around Belize City and San Pedro. Caye Caulker and Placencia are fine in town; boat crossings and inland roads toward San Ignacio can pause mid-route.",
    planning:
      "Water taxi schedules shift with weather. Save the operator timetable and your San Pedro meeting point offline before leaving Belize City, and download maps for the Western Highway.",
  },
  "cayman-islands": {
    arrival:
      "Owen Roberts International Airport (GCM) serves Grand Cayman. Land with the travel line already on the phone so the first Seven Mile Beach transfer is not blocked by home-carrier roaming rates.",
    coverage:
      "Partner access is commonly via Digicel and Flow across George Town and Seven Mile Beach. West Bay is usually solid; East End and quieter coastal stretches can be thinner outside resort zones.",
    planning:
      "Dive shops and hotel desks expect WhatsApp replies. Confirm the eSIM is your data line before leaving GCM, and keep booking references offline for boat pickups. Screenshot dive-boat meeting times the night before so a weak East End signal cannot strand the morning pickup.",
  },
  uruguay: {
    arrival:
      "Carrasco International Airport (MVD) is Montevideo’s main arrival. Finish eSIM setup at home, then point mobile data at that line after landing for buses into Centro and Ciudad Vieja.",
    coverage:
      "Signal on the ground usually comes from Antel and Movistar in Montevideo and Punta del Este. Colonia and the coast road are usable in town; interior stretches toward Salto can thin between stops.",
    planning:
      "Bus terminals and ferry desks to Colonia move faster with tickets already on the phone. Save Buquebus or bus QR codes offline before you leave hotel Wi‑Fi in Montevideo. If you day-trip to Colonia, keep return ferry windows offline and the eSIM selected before leaving Montevideo Wi‑Fi.",
  },
  bolivia: {
    arrival:
      "El Alto (LPB) serves La Paz; Viru Viru (VVI) serves Santa Cruz. Leave home with the eSIM already installed so altitude-day transfers can still message a driver from arrivals.",
    coverage:
      "Entel and Tigo carry most traveler traffic in La Paz, Santa Cruz, and Cochabamba. Uyuni approaches and Altiplano roads drop coverage quickly once you leave the last town.",
    planning:
      "Salt-flat tours start early and leave signal behind. Download Uyuni maps and save guide contacts offline the night before in La Paz or Sucre, and keep lodging pins reachable without data. Carry a low-bandwidth copy of your Uyuni tour voucher; guides often confirm pickup only by message.",
  },
  cambodia: {
    arrival:
      "Phnom Penh (PNH) and Siem Reap (REP) are the usual international gateways. Install ahead of the flight so tuk-tuk and hotel chats work as soon as you clear immigration.",
    coverage:
      "Expect Smart and Cellcard for day-to-day mobile data in Phnom Penh and Siem Reap. Kampot and coastal roads are thinner between towns; temple approaches outside Siem Reap can pause uploads.",
    planning:
      "Angkor ticket timing and sunrise plans fail without maps. Download the park area offline, keep your hotel pin saved, and select the travel line for data before leaving REP or PNH. Buy or screenshot Angkor tickets while you still have solid Siem Reap coverage the evening before.",
  },
  bulgaria: {
    arrival:
      "Sofia Airport (SOF) is the main hub; Varna (VAR) and Burgas (BOJ) serve the Black Sea. Complete the eSIM download on home Wi‑Fi so arrivals is not a settings lesson before the metro into Sofia.",
    coverage:
      "A1 and Vivacom carry most traveler traffic in Sofia, Plovdiv, and Varna. Mountain passes and smaller towns toward Veliko Tarnovo can thin between valleys. Between Sofia and Plovdiv, rail corridors stay usable; expect thinner pockets once you climb toward ski or monastery roads.",
    planning:
      "Rail and bus apps need a live data line for platform changes. Keep SOF metro instructions offline as backup, and download Plovdiv old-town maps before day trips from Sofia. Save museum time slots offline for Plovdiv or Sofia so a metro dead zone cannot block entry QR codes.",
  },
  algeria: {
    arrival:
      "Houari Boumediene Airport (ALG) serves Algiers. Ready the travel line before takeoff so maps work after immigration when arranging the city transfer. Keep ALG transfer details and your first Algiers address offline in case mobile data is slow past immigration.",
    coverage:
      "Djezzy and Mobilis handle most traveler traffic in Algiers, Oran, and Constantine. Sahara-facing roads and some mountain stretches are patchier once you leave the coastal cities.",
    planning:
      "Casbah lanes confuse GPS. Pin your hotel before entering the medina, keep a driver number offline, and use the eSIM for ride apps only after you are clear of the densest alleys. Confirm cash-vs-card norms with your hotel by message before you leave airport coverage.",
  },
  bangladesh: {
    arrival:
      "Hazrat Shahjalal International Airport (DAC) is Dhaka’s main arrival. Wrap up eSIM install before you head to the airport so ride apps can run through heavy city traffic after landing.",
    coverage:
      "Local data typically rides Grameenphone and Robi across Dhaka and Chittagong. Sylhet and ferry-linked routes can thin between towns; expect denser service in central Dhaka.",
    planning:
      "Dhaka transfers take longer than maps suggest. Save hotel and driver contacts offline, confirm the travel line owns mobile data before leaving DAC, and avoid depending on café Wi‑Fi for the first hop. Build buffer into DAC-to-hotel rides at rush hour and keep an offline pin for the exact gate or landmark.",
  },
  ethiopia: {
    arrival:
      "Addis Ababa Bole International Airport (ADD) is the main gateway. Do not wait for airport Wi‑Fi to finish the eSIM — install before you fly so lodge and driver messages work from Bole.",
    coverage:
      "Ethio Telecom and Safaricom Ethiopia carry most traveler traffic in Addis Ababa. Lalibela, Gondar, and Bahir Dar have town coverage; highland roads between historic sites drop signal for long stretches.",
    planning:
      "Historic-route days leave coverage behind. Download Lalibela and Bahir Dar maps offline in Addis, save guide numbers, and keep permit or ticket screenshots available without data. Domestic flight changes to Lalibela publish late — keep the airline chat or SMS thread reachable on the travel line.",
  },
  zambia: {
    arrival:
      "Kenneth Kaunda International Airport (LUN) serves Lusaka; Harry Mwanga Nkumbula (LVI) serves Livingstone and Victoria Falls. Pre-install so the airport-to-hotel hop is not stuck on café Wi‑Fi.",
    coverage:
      "Partner access is commonly via MTN and Airtel in Lusaka and Livingstone. Park roads and rural stretches toward Chipata thin out between towns once you leave the main highways.",
    planning:
      "Falls and safari transfers run on tight lodge schedules. Save pickup pins and guide contacts offline before leaving Livingstone coverage, and keep the eSIM set for data on the drive. Victoria Falls viewpoints and border days need offline maps; save LVI lodge WhatsApp before you leave town data.",
  },
};
