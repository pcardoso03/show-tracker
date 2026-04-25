import { useState, useEffect } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const TODAY      = new Date("2026-04-23");
const START_DATE = "2026-04-23";

// ─── PLATFORMS ────────────────────────────────────────────────────────────────
const PLATFORMS = [
  { id:"ticketmaster",      name:"Ticketmaster",         color:"#026CDF", hasApi:true,  tier:1, url:"ticketmaster.com" },
  { id:"seatgeek",          name:"SeatGeek",              color:"#FA5252", hasApi:true,  tier:1, url:"seatgeek.com" },
  { id:"eventbrite",        name:"Eventbrite",             color:"#F05537", hasApi:true,  tier:1, url:"eventbrite.com" },
  { id:"axs",               name:"AXS",                   color:"#E31837", hasApi:false, tier:2, url:"axs.com" },
  { id:"livenation",        name:"Live Nation",            color:"#E8001D", hasApi:false, tier:2, url:"livenation.com" },
  { id:"tixr",              name:"TIXR",                  color:"#00C2FF", hasApi:false, tier:2, url:"tixr.com" },
  { id:"etix",              name:"Etix",                  color:"#FF6B00", hasApi:false, tier:2, url:"etix.com" },
  { id:"prekindle",         name:"Prekindle",              color:"#6B35AC", hasApi:false, tier:2, url:"prekindle.com" },
  { id:"ticketsweb",        name:"Tickets.com",            color:"#2D6A4F", hasApi:false, tier:2, url:"tickets.com" },
  { id:"atgtickets",        name:"ATG Tickets",            color:"#0057A8", hasApi:false, tier:2, url:"atgtickets.com" },
  { id:"freshtix",          name:"Freshtix",               color:"#00B37E", hasApi:false, tier:2, url:"freshtix.com" },
  { id:"audienceview",      name:"AudienceView",           color:"#7C3AED", hasApi:false, tier:2, url:"audienceview.com" },
  { id:"ticketera",         name:"Ticketera",              color:"#F59E0B", hasApi:false, tier:2, url:"ticketera.com" },
  { id:"attpac",            name:"AT&T PAC",               color:"#1D4ED8", hasApi:false, tier:3, url:"attpac.org" },
  { id:"amtshows",          name:"AMT Shows",              color:"#BE185D", hasApi:false, tier:3, url:"amtshows.com" },
  { id:"interlochen",       name:"Interlochen",            color:"#065F46", hasApi:false, tier:3, url:"interlochen.org" },
  { id:"wilsoncenter",      name:"Wilson Center",          color:"#92400E", hasApi:false, tier:3, url:"wilsoncentertickets.com" },
  { id:"coloradosymphony",  name:"Colorado Symphony",      color:"#C0392B", hasApi:false, tier:3, url:"coloradosymphony.org" },
  { id:"westmoreland",      name:"Westmoreland Trust",     color:"#7D6608", hasApi:false, tier:3, url:"westmorelandculturaltrust.org" },
  { id:"ensembleartsphilly",name:"Ensemble Arts Philly",   color:"#1A5276", hasApi:false, tier:3, url:"ensembleartsphilly.org" },
  { id:"seattlesymphony",   name:"Seattle Symphony",       color:"#117A65", hasApi:false, tier:3, url:"seattlesymphony.org" },
  { id:"foxtucson",         name:"Fox Tucson",             color:"#884EA0", hasApi:false, tier:3, url:"foxtucson.com" },
  { id:"orsymphony",        name:"Oregon Symphony",        color:"#1F618D", hasApi:false, tier:3, url:"orsymphony.org" },
  { id:"salesforce",        name:"Salesforce Tickets",     color:"#0176D3", hasApi:false, tier:3, url:"my.salesforce-sites.com" },
  { id:"a2sf",              name:"A2SF",                   color:"#00838F", hasApi:false, tier:3, url:"a2sf.org" },
  { id:"liveeccles",        name:"Live at the Eccles",     color:"#D35400", hasApi:false, tier:3, url:"live-at-the-eccles.com" },
];
const P = Object.fromEntries(PLATFORMS.map(p => [p.id, p]));

const CATEGORIES = ["All","Concert","Comedy","Theater","Rodeo","Monster Truck","Sports","Family","Other"];
const REGIONS    = ["All","USA","Canada","Puerto Rico"];

// ─── VENUE → PLATFORM MAP ────────────────────────────────────────────────────
const VENUE_MAP = {
  "Coliseo de Puerto Rico":"ticketera","Coca-Cola Music Hall":"ticketera",
  "American Music Theatre":"amtshows",
  "Smart Financial Centre":"atgtickets","Majestic Theatre San Antonio":"atgtickets",
  "Kings Theatre Brooklyn":"atgtickets","Fisher Theatre Detroit":"atgtickets",
  "Charline McCombs Empire Theatre":"atgtickets","Curran Theatre":"atgtickets",
  "Saenger Theatre LA":"atgtickets","Golden Gate Theatre":"atgtickets",
  "Wilson Center for the Performing Arts":"wilsoncenter",
  "Boettcher Hall":"coloradosymphony","Buell Theatre":"coloradosymphony",
  "Red Rocks Amphitheater":"axs","Red Rocks Amphitheatre":"axs",
  "Miller High Life Theatre":"axs","The Pinnacle":"axs",
  "Riverside Theater WI":"axs","Austin City Limits Live at The Moody Theater":"axs",
  "Ryman Auditorium":"axs","Pabst Theater":"axs","Ford Amphitheater":"axs",
  "Lewis Ginter Botanical Garden":"etix","Cape Cod Melody Tent":"etix",
  "South Shore Music Circus":"etix","Minnesota State Fair":"etix",
  "Helen DeVitt Jones Theater at Buddy Holly Hall":"etix",
  "The Show - Agua Caliente Casino":"etix","Dr Pepper Park":"etix",
  "Berglund Performing Arts Center":"etix","Lowell Memorial Auditorium":"etix",
  "Plymouth Memorial Hall":"etix","Celebrity Theatre":"etix","Indian Ranch":"etix",
  "Soaring Eagle Casino and Resort":"etix","New Barn Theatre":"etix",
  "Cain Park Evans Amphitheater":"etix","Altria Theater":"etix",
  "Iowa State Fair":"etix","Buffalo County Fairgrounds":"etix",
  "Carpenter Theatre at Dominion Energy Center":"etix",
  "Koka Booth Amphitheatre at Regency Park":"etix",
  "Morris Performing Arts Center":"etix","Elkhart County Fairgrounds":"etix",
  "Great Jones County Fair":"etix","Clearfield County Fair":"etix",
  "The Strand Ballroom and Theatre":"etix","Mercer County Fairgrounds OH":"etix",
  "Elsinore Theatre":"etix","Firekeepers Casino and Hotel":"etix",
  "Crystal Grand Music Theatre":"etix","Champlain Valley Exposition":"etix",
  "McMenamins Historic Edgefield Manor":"etix","Wisconsin State Fair":"etix",
  "Casino Del Sol AVA Amphitheater":"etix","Alameda County Fair":"etix",
  "The Cove at River Spirit Casino":"etix","Douglas County Fairgrounds Colorado":"etix",
  "Pub Station Billings":"etix","The Venue at Thunder Valley Casino Resort":"etix",
  "Devon Lakeshore Amphitheater":"etix","Woodland Park Zoo":"etix","Fraze Pavilion":"etix",
  "Winspear Opera House":"attpac","Moody Performance Hall":"attpac","Majestic Theatre Dallas":"attpac",
  "Kresge Auditorium at Interlochen Center":"interlochen",
  "Palace Theatre Greensburg":"westmoreland",
  "Hard Rock Hotel and Casino Bristol":"ticketmaster","Radio City Music Hall":"ticketmaster",
  "TD Garden":"ticketmaster","Chevalier Theater":"ticketmaster",
  "Rialto Square Theatre":"ticketmaster","SAP Center":"ticketmaster",
  "Paramount Theatre Denver":"ticketmaster","Warner Theatre Washington DC":"ticketmaster",
  "5th Avenue Theatre":"ticketmaster","Kia Forum":"ticketmaster",
  "Payne Arena":"ticketmaster","Cosmopolitan of Las Vegas":"ticketmaster",
  "Blossom Music Center":"ticketmaster","Durham Performing Arts Center":"ticketmaster",
  "Lexington Opera House":"ticketmaster","Madison Square Garden":"ticketmaster",
  "Barclays Center":"ticketmaster","United Center":"ticketmaster",
  "Crypto.com Arena":"ticketmaster","Scotiabank Arena":"ticketmaster",
  "Bell Centre":"ticketmaster","Kaseya Center":"ticketmaster",
  "Chase Center":"ticketmaster","Toyota Center":"ticketmaster","Paycom Center":"ticketmaster",
  "Kimmel Center":"ensembleartsphilly",
  "Lucas Oil Live at WinStar World Casino":"seatgeek",
  "Benaroya Hall":"seattlesymphony",
  "Great Southern Bank Arena":"ticketsweb","Filene Center at Wolf Trap":"ticketsweb",
  "Van Wezel Performing Arts Hall":"ticketsweb","Amarillo Civic Center":"ticketsweb",
  "Warner Theatre - PA":"ticketsweb","Templeton-Blackburn Alumni Memorial Auditorium":"ticketsweb",
  "Criterion Theatre - ME":"tixr","The Caverns":"tixr",
  "Timber Rock Amphitheater":"tixr","Walworth County Fairgrounds":"tixr",
  "Ramova Theatre":"tixr","KOH - Johnson Valley":"tixr","Sturgis Buffalo Chip":"tixr",
  "State Theatre Ithaca":"tixr","The Egg Hart Theatre":"tixr",
  "Bakersfield Fox Theater":"tixr","Bowl in the Pines":"tixr",
  "Fox Theatre Tucson":"foxtucson",
  "Arlene Schnitzer Concert Hall":"orsymphony",
  "Granada Theater Dallas":"prekindle","The Heights Theater":"prekindle",
  "Longhorn Ballroom":"prekindle","The Criterion OKC":"prekindle",
  "John T. Floores Country Store":"prekindle",
  "The Univest Performance Center":"eventbrite","Cocoa Riverfront Park":"eventbrite",
  "Round Rock Amphitheatre":"eventbrite","College Street Music Hall":"eventbrite",
  "Frederick Brown Jr. Amphitheater":"freshtix","Sweetland Amphitheatre":"freshtix",
  "Historic Brushy Mountain State Penitentiary":"freshtix",
  "Anderson Music Hall Georgia Mountain Fairgrounds":"freshtix","Forum River Center":"freshtix",
  "Garde Arts Center":"salesforce","Capitol Center for the Arts":"salesforce",
  "Hill Auditorium":"a2sf","Power Center":"a2sf",
  "Eccles Theater - Salt Lake City":"liveeccles","Kingsbury Hall":"liveeccles",
};

function resolveVenue(v) {
  if (!v) return null;
  if (VENUE_MAP[v]) return VENUE_MAP[v];
  const low = v.toLowerCase();
  for (const [k, s] of Object.entries(VENUE_MAP)) {
    if (low.includes(k.toLowerCase()) || k.toLowerCase().includes(low)) return s;
  }
  return null;
}

// ─── PLATFORM EVENT PAGE URLs ────────────────────────────────────────────────
const PLATFORM_URL = {
  ticketmaster:      n => `https://www.ticketmaster.com/search?q=${encodeURIComponent(n)}`,
  seatgeek:          n => `https://seatgeek.com/search?q=${encodeURIComponent(n)}`,
  eventbrite:        n => `https://www.eventbrite.com/d/united-states/${encodeURIComponent(n)}/`,
  axs:               n => `https://www.axs.com/events?q=${encodeURIComponent(n)}`,
  livenation:        n => `https://www.livenation.com/search?q=${encodeURIComponent(n)}`,
  tixr:              n => `https://tixr.com/groups/search?q=${encodeURIComponent(n)}`,
  etix:              n => `https://www.etix.com/ticket/o/search?query=${encodeURIComponent(n)}`,
  prekindle:         n => `https://www.prekindle.com/events?q=${encodeURIComponent(n)}`,
  ticketsweb:        n => `https://www.tickets.com/en-us/event/search?q=${encodeURIComponent(n)}`,
  atgtickets:        n => `https://www.atgtickets.com/shows/?filter[search]=${encodeURIComponent(n)}`,
  freshtix:          n => `https://www.freshtix.com/events?search=${encodeURIComponent(n)}`,
  audienceview:      n => `https://www.audienceview.com/events/?q=${encodeURIComponent(n)}`,
  ticketera:         n => `https://ticketera.com/events?search=${encodeURIComponent(n)}`,
  attpac:            n => `https://www.attpac.org/on/demandware.store/Sites-ATTPAC-Site/en_US/Search-Show?q=${encodeURIComponent(n)}`,
  amtshows:          n => `https://www.amtshows.com/events?q=${encodeURIComponent(n)}`,
  interlochen:       _ => `https://tickets.interlochen.org/events`,
  wilsoncenter:      n => `https://www.wilsoncentertickets.com/events?search=${encodeURIComponent(n)}`,
  coloradosymphony:  _ => `https://www.coloradosymphony.org/events`,
  westmoreland:      _ => `https://www.westmorelandculturaltrust.org/events`,
  ensembleartsphilly:_ => `https://www.ensembleartsphilly.org/events`,
  seattlesymphony:   _ => `https://www.seattlesymphony.org/concerts-events`,
  foxtucson:         n => `https://www.foxtucson.com/events/${n.toLowerCase().replace(/\s+/g,"-")}`,
  orsymphony:        _ => `https://www.orsymphony.org/concerts-events`,
  salesforce:        _ => `https://my.salesforce-sites.com/events`,
  a2sf:              _ => `https://www.a2sf.org/events`,
  liveeccles:        n => `https://www.live-at-the-eccles.com/shows?q=${encodeURIComponent(n)}`,
};

function getPlatformUrl(platformId, name = "") {
  const fn = PLATFORM_URL[platformId];
  if (fn) return fn(name);
  const pl = P[platformId];
  return pl ? `https://www.${pl.url}` : "#";
}

function isRealEventUrl(url, platformId) {
  if (!url || url === "#" || url.length < 25) return false;
  const pl = P[platformId];
  if (!pl) return true;
  const stripped = url.replace("https://", "").replace("http://", "").replace("www.", "");
  const after = stripped.replace(pl.url, "").replace(/^\/+/, "");
  return after.length > 5;
}

function artistSearchUrl(name) {
  return `https://www.google.com/search?q=${encodeURIComponent(name + " official tour tickets 2026")}`;
}

// ─── SALE STATUS ──────────────────────────────────────────────────────────────
// Returns: "upcoming" (presale not open) | "presale" (in presale) | "onsale" (general sale open)
function saleStatus(ev) {
  if (ev.presaleDate && ev.presaleDate > TODAY) return "upcoming";
  if (ev.onSaleDate && ev.onSaleDate > TODAY)   return "presale";
  return "onsale";
}

// ─── SIGNAL (urgency of presale date) ─────────────────────────────────────────
function getSignal(d) {
  if (!d) return { color:"#34C759", dot:"🟢" };
  const n = Math.ceil((d - TODAY) / 86400000);
  if (n <= 0)  return { color:"#34C759", dot:"✅" };
  if (n <= 7)  return { color:"#FF3B30", dot:"🔴" };
  if (n <= 30) return { color:"#FF9F0A", dot:"🟡" };
  return             { color:"#34C759", dot:"🟢" };
}

const fmtDate = d => d instanceof Date && !isNaN(d)
  ? d.toLocaleDateString("es-ES", { day:"2-digit", month:"short", year:"numeric" }) : "—";
const daysUntil = d => d ? Math.ceil((d - TODAY) / 86400000) : 999;

const buildGCalUrl = ev => {
  const f = d => d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const end = new Date(ev.eventDate); end.setHours(end.getHours()+3);
  const det = [
    `Plataforma: ${P[ev.source]?.name || ev.source}`,
    ev.presaleDate ? `Preventa: ${fmtDate(ev.presaleDate)}${ev.presaleCode ? " (código: "+ev.presaleCode+")" : ""}` : "",
    `Venta general: ${fmtDate(ev.onSaleDate)}`,
    ev.minPrice > 0 ? `Precios: $${ev.minPrice}–$${ev.maxPrice}` : "",
    ev.url && ev.url !== "#" ? ev.url : "",
  ].filter(Boolean).join("\n");
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.name)}&dates=${f(ev.eventDate)}/${f(end)}&location=${encodeURIComponent(ev.venue+", "+ev.city)}&details=${encodeURIComponent(det)}`;
};

const exportCSV = events => {
  const H = ["Evento","Cat.","Venue","Ciudad","Estado","Región","Estado Venta","Preventa","Cód. Preventa","Venta Gral","Fecha Show","Precio Mín","Precio Máx","Low Ticket","Plataforma","URL Evento","URL Artista"];
  const R = events.map(e => [
    e.name, e.category, e.venue, e.city, e.state, e.region,
    saleStatus(e).toUpperCase(),
    fmtDate(e.presaleDate), e.presaleCode||"",
    fmtDate(e.onSaleDate), fmtDate(e.eventDate),
    e.minPrice>0?`$${e.minPrice}`:"N/D", e.maxPrice>0?`$${e.maxPrice}`:"N/D",
    e.lowTicketAlert?"⚠ SÍ":"No",
    P[e.source]?.name||e.source, e.url||"", e.artistUrl||"",
  ]);
  const csv = [H,...R].map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"}));
  a.download = `showtracker-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
};

// ─── ARTIST SITES ────────────────────────────────────────────────────────────
const DEFAULT_ARTIST_SITES = [
  { id:"taylorswift",   name:"Taylor Swift",      url:"taylorswift.com",        tourPath:"/music/eras-tour" },
  { id:"badbunny",      name:"Bad Bunny",          url:"badbunnypr.com",          tourPath:"/tour" },
  { id:"beyonce",       name:"Beyoncé",            url:"beyonce.com",             tourPath:"/tour" },
  { id:"coldplay",      name:"Coldplay",           url:"coldplay.com",            tourPath:"/shows" },
  { id:"billieeilish",  name:"Billie Eilish",      url:"billieeilish.com",        tourPath:"/tour" },
  { id:"kendricklamar", name:"Kendrick Lamar",     url:"kendricklamar.com",       tourPath:"/tour" },
  { id:"brunomars",     name:"Bruno Mars",         url:"brunomars.com",           tourPath:"/tour" },
  { id:"postmalone",    name:"Post Malone",        url:"postmalone.com",          tourPath:"/tour" },
  { id:"drake",         name:"Drake",              url:"drakeofficial.com",       tourPath:"/tour" },
  { id:"theweeknd",     name:"The Weeknd",         url:"theweeknd.com",           tourPath:"/tour" },
  { id:"metallica",     name:"Metallica",          url:"metallica.com",           tourPath:"/live" },
  { id:"lukecombs",     name:"Luke Combs",         url:"lukecombs.com",           tourPath:"/shows" },
  { id:"morganwallen",  name:"Morgan Wallen",      url:"morganwallen.com",        tourPath:"/tour" },
  { id:"zachbryan",     name:"Zach Bryan",         url:"zachbryan.com",           tourPath:"/tour" },
  { id:"chrisstapleton",name:"Chris Stapleton",    url:"chrisstapleton.com",      tourPath:"/tour" },
  { id:"kevinhart",     name:"Kevin Hart",         url:"kevinhart4real.com",      tourPath:"/tour" },
  { id:"johnmulaney",   name:"John Mulaney",       url:"johnmulaney.com",         tourPath:"/tour" },
  { id:"davechappelle", name:"Dave Chappelle",     url:"davechappelle.com",       tourPath:"/tour" },
  { id:"hamiltonshow",  name:"Hamilton",           url:"hamiltonmusical.com",     tourPath:"/tickets" },
  { id:"wickedshow",    name:"Wicked",             url:"wickedthemusical.com",    tourPath:"/tickets" },
  { id:"cirquesoleil",  name:"Cirque du Soleil",   url:"cirquedusoleil.com",      tourPath:"/en/shows" },
  { id:"monsterjam",    name:"Monster Jam",        url:"monsterjam.com",          tourPath:"/events" },
  { id:"pbrrodeo",      name:"PBR Bull Riding",    url:"pbr.com",                 tourPath:"/events" },
  { id:"beck",          name:"Beck",               url:"beck.com",                tourPath:"/tour" },
  { id:"u2",            name:"U2",                 url:"u2.com",                  tourPath:"/tour" },
  { id:"dollyparton",   name:"Dolly Parton",       url:"dollyparton.com",         tourPath:"/tour" },
];

const ARTIST_STORAGE_KEY = "showtracker-artist-sites-v2";
const KEYS_STORAGE_KEY   = "showtracker-api-keys";

async function loadArtistSites() {
  try {
    const r = await window.storage.get(ARTIST_STORAGE_KEY);
    if (r?.value) return JSON.parse(r.value);
  } catch {}
  return DEFAULT_ARTIST_SITES;
}
async function saveArtistSites(sites) {
  try { await window.storage.set(ARTIST_STORAGE_KEY, JSON.stringify(sites)); } catch {}
}

// ─── UK FILTER ───────────────────────────────────────────────────────────────
const UK_KW = ["london","birmingham","manchester","edinburgh","glasgow","bristol","leeds","cardiff","england","scotland","wales"];
const ATG_USA = ["Smart Financial Centre","Majestic Theatre San Antonio","Kings Theatre Brooklyn","Fisher Theatre Detroit","Charline McCombs Empire Theatre","Curran Theatre","Saenger Theatre LA","Golden Gate Theatre"];

function isUK(e) {
  const c = (e.city||"").toLowerCase(), v = (e.venue||"").toLowerCase();
  return UK_KW.some(k => c.includes(k) || v.includes(k));
}

// ─── NORMALIZE EVENT ─────────────────────────────────────────────────────────
function normalizeEvent(raw, fallbackSourceId, extra = {}) {
  if (!raw.name || !raw.eventDate) return null;
  const eventDate  = new Date(raw.eventDate);
  const onSaleDate = raw.onSaleDate  ? new Date(raw.onSaleDate)  : eventDate;
  const presaleDate= raw.presaleDate ? new Date(raw.presaleDate) : null;
  if (isNaN(eventDate) || eventDate < TODAY) return null;
  const resolvedSrc = resolveVenue(raw.venue) || fallbackSourceId;
  const agentUrl = isRealEventUrl(raw.url, resolvedSrc) ? raw.url : null;
  const artistUrl = (raw.artistUrl && raw.artistUrl.length > 10) ? raw.artistUrl : artistSearchUrl(raw.name);
  return {
    id: extra.id || `${resolvedSrc}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,
    name:         raw.name.trim(),
    category:     raw.category || "Other",
    venue:        raw.venue    || "TBD",
    city:         raw.city     || "",
    state:        raw.state    || "",
    region:       raw.region   || "USA",
    eventDate,
    presaleDate,
    onSaleDate,
    source:       resolvedSrc,
    minPrice:     raw.minPrice || 0,
    maxPrice:     raw.maxPrice || 0,
    presaleCode:  raw.presaleCode || null,
    lowTicketAlert: raw.lowTicketAlert || false,
    url:          agentUrl || getPlatformUrl(resolvedSrc, raw.name),
    artistUrl,
    ...extra,
  };
}

// ─── TICKETMASTER API ─────────────────────────────────────────────────────────
async function fetchTicketmaster(apiKey) {
  const params = new URLSearchParams({
    apikey: apiKey, startDateTime: `${START_DATE}T00:00:00Z`,
    size:"100", sort:"date,asc", countryCode:"US",
    segmentId:"KZFzniwnSyZfZ7v7nJ,KZFzniwnSyZfZ7v7nE,KZFzniwnSyZfZ7v7na,KZFzniwnSyZfZ7v7nn",
  });
  const res = await fetch(`https://app.ticketmaster.com/discovery/v2/events.json?${params}`);
  if (!res.ok) throw new Error(`TM ${res.status}`);
  const data = await res.json();
  const SEG = {"KZFzniwnSyZfZ7v7nJ":"Concert","KZFzniwnSyZfZ7v7nE":"Sports","KZFzniwnSyZfZ7v7na":"Theater","KZFzniwnSyZfZ7v7nn":"Family"};
  return (data._embedded?.events||[]).map(e => {
    const venue  = e._embedded?.venues?.[0];
    const pr     = e.priceRanges?.[0];
    const sales  = e.sales?.public;
    const presales = e.sales?.presales||[];
    const nextPresale = presales.map(p=>new Date(p.startDateTime)).filter(d=>d>=TODAY).sort((a,b)=>a-b)[0];
    const onSaleDate  = sales?.startDateTime ? new Date(sales.startDateTime) : null;
    const presaleDate = nextPresale || null;
    const eventDate   = new Date(e.dates?.start?.dateTime||e.dates?.start?.localDate);
    if (isNaN(eventDate)||eventDate<TODAY) return null;
    const cc = venue?.country?.countryCode||"US";
    const genre = (e.classifications?.[0]?.genre?.name||"").toLowerCase();
    let category = SEG[e.classifications?.[0]?.segment?.id]||"Other";
    if (genre.includes("rodeo")||genre.includes("bull")) category="Rodeo";
    else if (genre.includes("monster")) category="Monster Truck";
    else if (genre.includes("comedy")||genre.includes("stand")) category="Comedy";
    const venueName = venue?.name||"TBD";
    const resolvedSrc = resolveVenue(venueName)||"ticketmaster";
    const presaleCode = presales.find(p=>p.name&&new Date(p.startDateTime)>=TODAY)?.name||null;
    return {
      id:`tm_${e.id}`, name:e.name, category, venue:venueName,
      city:venue?.city?.name||"", state:venue?.state?.stateCode||cc,
      region:cc==="CA"?"Canada":cc==="PR"?"Puerto Rico":"USA",
      eventDate, presaleDate, onSaleDate:onSaleDate||eventDate,
      source:resolvedSrc, minPrice:pr?.min||0, maxPrice:pr?.max||0,
      presaleCode, lowTicketAlert:e.dates?.status?.code==="offsale",
      url:(e.url&&isRealEventUrl(e.url,resolvedSrc))?e.url:getPlatformUrl(resolvedSrc,e.name),
      artistUrl:artistSearchUrl(e.name),
    };
  }).filter(Boolean);
}

// ─── EVENTBRITE API ───────────────────────────────────────────────────────────
async function fetchEventbrite(token) {
  const params = new URLSearchParams({
    "start_date.range_start":`${START_DATE}T00:00:00Z`,
    expand:"venue,ticket_availability,category",
    "location.address":"United States", page_size:"50", sort_by:"date",
  });
  const res = await fetch(`https://www.eventbriteapi.com/v3/events/search/?${params}`,{headers:{Authorization:`Bearer ${token}`}});
  if (!res.ok) throw new Error(`EB ${res.status}`);
  const data = await res.json();
  return (data.events||[]).map(e => {
    const venue=e.venue, avail=e.ticket_availability;
    const eventDate=new Date(e.start?.utc||e.start?.local);
    if (isNaN(eventDate)||eventDate<TODAY) return null;
    const onSaleDate=e.sales_start?new Date(e.sales_start):eventDate;
    const minPrice=avail?.minimum_ticket_price?.major_value?parseFloat(avail.minimum_ticket_price.major_value):0;
    const maxPrice=avail?.maximum_ticket_price?.major_value?parseFloat(avail.maximum_ticket_price.major_value):0;
    const remaining=avail?.remaining_attendee_capacity??null;
    const total=avail?.attendee_capacity??null;
    const remainingPct=total&&remaining!==null?(remaining/total)*100:null;
    const country=venue?.country||"US";
    const region=country==="CA"?"Canada":venue?.region==="PR"?"Puerto Rico":"USA";
    const catName=(e.category?.name||"").toLowerCase();
    let category="Other";
    if(catName.includes("music")) category="Concert";
    else if(catName.includes("comedy")) category="Comedy";
    else if(catName.includes("perform")||catName.includes("theater")) category="Theater";
    const venueName=venue?.name||"TBD";
    const resolvedSrc=resolveVenue(venueName)||"eventbrite";
    return {
      id:`eb_${e.id}`, name:e.name?.text||"Untitled", category,
      venue:venueName, city:venue?.city||"", state:venue?.region||"", region,
      eventDate, presaleDate:null, onSaleDate,
      source:resolvedSrc, minPrice, maxPrice, presaleCode:null,
      lowTicketAlert:remainingPct!==null?remainingPct<15:false,
      url:(e.url&&isRealEventUrl(e.url,resolvedSrc))?e.url:getPlatformUrl(resolvedSrc,e.name?.text||""),
      artistUrl:artistSearchUrl(e.name?.text||""),
    };
  }).filter(Boolean);
}

// ─── AI SCRAPING AGENT ────────────────────────────────────────────────────────
async function callAgent(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model:"claude-sonnet-4-20250514", max_tokens:4000,
      tools:[{type:"web_search_20250305",name:"web_search"}],
      system:"Sos un agente de verificación de eventos en vivo. Buscá datos reales en la web. Retorná SOLO JSON válido, sin markdown ni texto extra. Nunca inventes fechas, venues ni URLs.",
      messages:[{role:"user",content:prompt}],
    }),
  });
  if (!res.ok) throw new Error(`Agent HTTP ${res.status}`);
  const d = await res.json();
  const text = (d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
  const clean = text.replace(/```json|```/g,"").trim();
  const si=clean.indexOf("["), ei=clean.lastIndexOf("]");
  if (si===-1||ei===-1) return [];
  return JSON.parse(clean.slice(si,ei+1));
}

async function scrapePlatform(src) {
  const venues = Object.entries(VENUE_MAP).filter(([,v])=>v===src.id).map(([k])=>k).join(", ");
  const atgNote = src.id==="atgtickets"
    ? `\nCRÍTICO: Incluí SOLO venues USA: ${ATG_USA.join(", ")}. Excluí cualquier venue en UK.` : "";
  const prompt = `Buscá en ${src.name} (${src.url}) eventos REALES confirmados:
- País: USA, Canadá o Puerto Rico ÚNICAMENTE
- Fecha show: desde ${START_DATE} en adelante, hasta fin de 2027
- Tipos: conciertos, comedy, teatro, rodeo, monster truck, espectáculos en vivo${atgNote}
${venues?`- Venues conocidos: ${venues}`:""}
Para cada evento verificá:
1. Nombre exacto del artista/show y fecha del show
2. Venue exacto, ciudad y estado
3. Fecha de presale (si existe) y código de presale si está publicado
4. Fecha de venta general
5. Rango de precios real
6. URL DIRECTA al evento (no la homepage) — buscá "site:${src.url} [artista] 2026"
7. Si hay "low ticket" o "selling fast" en los tickets más baratos
8. URL del sitio oficial del artista (sección tour)
Retorná SOLO JSON (sin markdown):
[{"name":"","category":"Concert|Comedy|Theater|Rodeo|Monster Truck|Sports|Family|Other","venue":"","city":"","state":"","region":"USA|Canada|Puerto Rico","eventDate":"YYYY-MM-DD","presaleDate":"YYYY-MM-DD","onSaleDate":"YYYY-MM-DD","minPrice":0,"maxPrice":0,"presaleCode":null,"lowTicketAlert":false,"url":"URL directa al evento","artistUrl":"URL sitio oficial artista"}]
Si no hay eventos reales futuros en USA/Canadá/PR retorná [].`;
  const parsed = await callAgent(prompt);
  return parsed
    .filter(e => !isUK(e) && ["USA","Canada","Puerto Rico"].includes(e.region||"USA"))
    .map(e => normalizeEvent(e, src.id, { isScraped:true }))
    .filter(Boolean);
}

async function scrapeArtistSite(artist) {
  const prompt = `Buscá en el sitio oficial de ${artist.name} (${artist.url}${artist.tourPath}) anuncios de shows y giras.
Condiciones:
- Solo shows en USA, Canadá o Puerto Rico
- Fecha del show: desde ${START_DATE} en adelante
- Solo muestra cuya venta (presale o general) aún no comenzó, o está en curso hoy (${START_DATE})
- Buscá también en redes sociales y comunicados recientes de ${artist.name}
Para cada show verificá fecha exacta, venue, ciudad, plataforma de venta, URL directa al evento, código de presale si existe, y rango de precios.
Retorná SOLO JSON (sin markdown):
[{"name":"${artist.name}","category":"Concert|Comedy|Theater|Rodeo|Monster Truck|Sports|Family|Other","venue":"","city":"","state":"","region":"USA|Canada|Puerto Rico","eventDate":"YYYY-MM-DD","presaleDate":"YYYY-MM-DD","onSaleDate":"YYYY-MM-DD","minPrice":0,"maxPrice":0,"presaleCode":null,"lowTicketAlert":false,"ticketPlatform":"nombre plataforma","url":"URL directa al evento en la plataforma","artistUrl":"https://${artist.url}${artist.tourPath}"}]
Si no hay shows confirmados en USA/Canadá/PR con venta próxima retorná [].`;
  const parsed = await callAgent(prompt);
  return parsed
    .filter(e => !isUK(e) && ["USA","Canada","Puerto Rico"].includes(e.region||"USA"))
    .map(e => {
      const platformName = (e.ticketPlatform||"").toLowerCase();
      let fallbackSrc = resolveVenue(e.venue);
      if (!fallbackSrc) {
        if (platformName.includes("ticketmaster")) fallbackSrc="ticketmaster";
        else if (platformName.includes("axs")) fallbackSrc="axs";
        else if (platformName.includes("ticketera")) fallbackSrc="ticketera";
        else if (platformName.includes("live nation")) fallbackSrc="livenation";
        else if (platformName.includes("eventbrite")) fallbackSrc="eventbrite";
        else fallbackSrc="ticketmaster";
      }
      return normalizeEvent(e, fallbackSrc, { fromArtistSite:true, artistSiteId:artist.id });
    })
    .filter(Boolean);
}

async function scrapeAll(artistSites, onProgress) {
  const platforms = PLATFORMS.filter(p=>!p.hasApi);
  const total = platforms.length + artistSites.length;
  const all = [];

  for (let i=0; i<platforms.length; i++) {
    const src = platforms[i];
    onProgress({ label:src.name, i, total, status:"loading" });
    try {
      const evs = await scrapePlatform(src);
      all.push(...evs);
      onProgress({ label:src.name, i, total, status:evs.length>0?"ok":"empty", count:evs.length });
    } catch(err) {
      console.error(src.name, err);
      onProgress({ label:src.name, i, total, status:"error" });
    }
    await new Promise(r=>setTimeout(r,500));
  }

  for (let j=0; j<artistSites.length; j++) {
    const artist = artistSites[j];
    const i = platforms.length+j;
    onProgress({ label:`🎤 ${artist.name}`, i, total, status:"loading" });
    try {
      const evs = await scrapeArtistSite(artist);
      all.push(...evs);
      onProgress({ label:`🎤 ${artist.name}`, i, total, status:evs.length>0?"ok":"empty", count:evs.length });
    } catch(err) {
      console.error(artist.name, err);
      onProgress({ label:`🎤 ${artist.name}`, i, total, status:"error" });
    }
    await new Promise(r=>setTimeout(r,500));
  }

  return all;
}

// ─── GOOGLE OAUTH + SHEETS ────────────────────────────────────────────────────
function buildOAuthUrl(cid) {
  return `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
    client_id:cid, redirect_uri:window.location.origin+window.location.pathname,
    response_type:"token", scope:"https://www.googleapis.com/auth/spreadsheets",
    state:"showtracker_oauth",
  })}`;
}
function parseOAuthToken() {
  const h = window.location.hash.slice(1);
  if (!h) return null;
  const p = new URLSearchParams(h);
  if (p.get("state")!=="showtracker_oauth") return null;
  const t = p.get("access_token");
  if (!t) return null;
  window.history.replaceState(null,"",window.location.pathname);
  return { token:t, expiresAt:Date.now()+parseInt(p.get("expires_in")||"3600")*1000 };
}
async function pushToSheets(token, events, sheetId=null) {
  const H=["Evento","Cat.","Venue","Ciudad","Estado","Región","Estado Venta","Preventa","Cód. Preventa","Venta Gral","Fecha Show","Precio Mín","Precio Máx","Low Ticket","Plataforma","URL"];
  const rows=events.map(e=>[
    e.name,e.category,e.venue,e.city,e.state,e.region,
    saleStatus(e).toUpperCase(),
    fmtDate(e.presaleDate),e.presaleCode||"",fmtDate(e.onSaleDate),fmtDate(e.eventDate),
    e.minPrice>0?`$${e.minPrice}`:"N/D",e.maxPrice>0?`$${e.maxPrice}`:"N/D",
    e.lowTicketAlert?"⚠ SÍ":"No",P[e.source]?.name||e.source,e.url||"",
  ]);
  if (!sheetId) {
    const r=await fetch("https://sheets.googleapis.com/v4/spreadsheets",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({properties:{title:`ShowTracker ${new Date().toLocaleDateString("es-ES")}`},sheets:[{properties:{title:"Eventos",gridProperties:{frozenRowCount:1}}}]})});
    if(!r.ok) throw new Error(`Create ${r.status}`);
    sheetId=(await r.json()).spreadsheetId;
  }
  const wr=await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Eventos!A1:P${rows.length+1}?valueInputOption=RAW`,{method:"PUT",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({values:[H,...rows]})});
  if(!wr.ok) throw new Error(`Write ${wr.status}`);
  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}:batchUpdate`,{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({requests:[{repeatCell:{range:{sheetId:0,startRowIndex:0,endRowIndex:1},cell:{userEnteredFormat:{textFormat:{bold:true}}},fields:"userEnteredFormat(textFormat)"}},{autoResizeDimensions:{dimensions:{sheetId:0,dimension:"COLUMNS",startIndex:0,endIndex:16}}}]})});
  return `https://docs.google.com/spreadsheets/d/${sheetId}`;
}

// ─── UI ATOMS ────────────────────────────────────────────────────────────────
const SourceBadge = ({sid}) => {
  const s=P[sid]; if(!s) return null;
  return <span title={s.url} style={{background:s.color+"22",color:s.color,border:`1px solid ${s.color}44`,borderRadius:4,padding:"1px 7px",fontSize:11,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>
    {s.hasApi?"⚡":s.tier===3?"🏛":"🌐"} {s.name}
  </span>;
};

function SaleStatusBadge({ev}) {
  const st = saleStatus(ev);
  if (st==="upcoming") return <span style={{background:"rgba(96,165,250,0.1)",color:"#60a5fa",border:"1px solid rgba(96,165,250,0.25)",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:800}}>⏳ PREVENTA PRÓXIMA</span>;
  if (st==="presale")  return <span style={{background:"rgba(255,159,10,0.12)",color:"#FF9F0A",border:"1px solid rgba(255,159,10,0.3)",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:800,animation:"pulse 2s infinite"}}>🟡 EN PRESALE</span>;
  return <span style={{background:"rgba(52,199,89,0.1)",color:"#34C759",border:"1px solid rgba(52,199,89,0.25)",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:800}}>✅ EN VENTA</span>;
}

const LowBadge = () => (
  <span style={{background:"rgba(255,59,48,0.12)",color:"#FF3B30",border:"1px solid rgba(255,59,48,0.35)",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:800,animation:"pulse 2s infinite"}}>⚠ LOW TICKETS</span>
);

// ─── EVENT CARD ───────────────────────────────────────────────────────────────
function EventCard({ev, onCal}) {
  const [open, setOpen]       = useState(false);
  const [hovered, setHovered] = useState(false);
  const sig = getSignal(ev.presaleDate || ev.onSaleDate);
  const src = P[ev.source];
  const eventLink  = ev.url && ev.url !== "#" ? ev.url : getPlatformUrl(ev.source, ev.name);
  const artistLink = ev.artistUrl || artistSearchUrl(ev.name);
  const urgencyDate = ev.presaleDate || ev.onSaleDate;
  const days = urgencyDate ? daysUntil(urgencyDate) : daysUntil(ev.eventDate);

  return (
    <div
      onClick={()=>setOpen(o=>!o)}
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>setHovered(false)}
      style={{
        background:hovered?"#0f1118":"#0B0D12",
        border:`1px solid ${hovered?sig.color+"55":sig.color+"28"}`,
        borderLeft:`3px solid ${sig.color}`,
        borderRadius:10, padding:"12px 16px", marginBottom:7,
        cursor:"pointer", position:"relative",
        boxShadow:open?`0 4px 20px ${sig.color}18`:hovered?`0 2px 10px ${sig.color}10`:"none",
        transition:"all .15s",
      }}>

      {/* Hover pills */}
      {hovered && (
        <div style={{position:"absolute",top:10,right:12,display:"flex",gap:5,zIndex:10}}>
          <a href={eventLink} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{background:(src?.color||"#026CDF")+"22",color:src?.color||"#60a5fa",border:`1px solid ${(src?.color||"#026CDF")}44`,borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:700,textDecoration:"none",display:"flex",alignItems:"center",gap:3,whiteSpace:"nowrap"}}>
            🎟 {src?.name||"Tickets"}
          </a>
          <a href={artistLink} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{background:"rgba(251,191,36,0.1)",color:"#FBBF24",border:"1px solid rgba(251,191,36,0.3)",borderRadius:20,padding:"3px 10px",fontSize:10,fontWeight:700,textDecoration:"none",display:"flex",alignItems:"center",gap:3,whiteSpace:"nowrap"}}>
            🌐 Artista
          </a>
        </div>
      )}

      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
        <div style={{flex:1,minWidth:0,paddingRight:hovered?160:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3}}>
            <span style={{color:"#eee",fontWeight:700,fontSize:14,fontFamily:"'Syne',sans-serif"}}>{ev.name}</span>
            {ev.lowTicketAlert && <LowBadge/>}
            {ev.fromArtistSite && <span style={{background:"rgba(251,191,36,0.08)",color:"#FBBF24",border:"1px solid rgba(251,191,36,0.2)",borderRadius:4,padding:"1px 5px",fontSize:9,fontWeight:700}}>🎤 ARTISTA</span>}
            {ev.isScraped && !ev.fromArtistSite && <span style={{background:"rgba(0,194,255,0.06)",color:"#00C2FF",border:"1px solid rgba(0,194,255,0.15)",borderRadius:4,padding:"1px 5px",fontSize:9,fontWeight:700}}>IA</span>}
          </div>
          <div style={{color:"#555",fontSize:11}}>📍 {ev.venue} · {ev.city}{ev.state?`, ${ev.state}`:""} · <span style={{color:"#444"}}>{ev.region}</span></div>
          <div style={{color:"#444",fontSize:11,marginTop:2}}>
            📅 <span style={{color:"#888",fontWeight:600}}>{fmtDate(ev.eventDate)}</span>
            {ev.presaleDate && ev.presaleDate > TODAY && (
              <span style={{marginLeft:10,color:"#FF9F0A"}}>· Presale: <span style={{fontWeight:600}}>{fmtDate(ev.presaleDate)}</span></span>
            )}
            {ev.onSaleDate && ev.onSaleDate > TODAY && (
              <span style={{marginLeft:10,color:"#34C759"}}>· Venta gral: <span style={{fontWeight:600}}>{fmtDate(ev.onSaleDate)}</span></span>
            )}
          </div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <div style={{color:sig.color,fontWeight:800,fontSize:13,fontFamily:"monospace"}}>{sig.dot} {days<=0?"HOY":`${days}d`}</div>
          <div style={{color:"#333",fontSize:10}}>
            {ev.presaleDate&&ev.presaleDate>TODAY?"para preventa":ev.onSaleDate&&ev.onSaleDate>TODAY?"para venta gral":"para el show"}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginTop:8,alignItems:"center"}}>
        <SaleStatusBadge ev={ev}/>
        <SourceBadge sid={ev.source}/>
        <span style={{background:"#13151c",color:"#555",borderRadius:4,padding:"2px 6px",fontSize:11,border:"1px solid #1e202e"}}>{ev.category}</span>
        {ev.presaleCode && (
          <span style={{background:"rgba(167,139,250,0.1)",color:"#a78bfa",border:"1px solid rgba(167,139,250,0.3)",borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700}}>
            🔐 {ev.presaleCode}
          </span>
        )}
        {ev.minPrice>0 && <span style={{color:"#4ade80",fontSize:12,fontWeight:700,marginLeft:"auto"}}>desde ${ev.minPrice}</span>}
      </div>

      {/* Expanded */}
      {open && (
        <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid #161820"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:12}}>
            {[
              {label:"PREVENTA",       val:fmtDate(ev.presaleDate)||"—",  col:"#FF9F0A"},
              {label:"VENTA GENERAL",  val:fmtDate(ev.onSaleDate),        col:"#34C759"},
              {label:"FECHA SHOW",     val:fmtDate(ev.eventDate),         col:"#eee"},
              {label:"PRECIOS",        val:ev.minPrice>0?`$${ev.minPrice} – $${ev.maxPrice}`:"N/D", col:"#eee"},
              {label:"CÓD. PREVENTA",  val:ev.presaleCode||"No disponible", col:ev.presaleCode?"#a78bfa":"#444"},
              {label:"ESTADO",         val:saleStatus(ev)==="upcoming"?"Preventa próxima ⏳":saleStatus(ev)==="presale"?"En presale 🟡":"En venta ✅", col:"#888"},
            ].map(r=>(
              <div key={r.label}>
                <div style={{color:"#333",fontSize:9,letterSpacing:1,marginBottom:2}}>{r.label}</div>
                <div style={{color:r.col,fontSize:12,fontWeight:600}}>{r.val}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <button onClick={e=>{e.stopPropagation();onCal(ev);}} style={{background:"#0f1f40",color:"#60a5fa",border:"1px solid #1a3060",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer"}}>📅 Google Calendar</button>
            <a href={eventLink} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{background:"#0d1f0d",color:"#4ade80",border:"1px solid #1a3a1a",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,textDecoration:"none"}}>🎟 Ver tickets en {src?.name}</a>
            <a href={artistLink} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{background:"rgba(251,191,36,0.06)",color:"#FBBF24",border:"1px solid rgba(251,191,36,0.2)",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,textDecoration:"none"}}>🌐 Sitio oficial artista</a>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STATS BAR ────────────────────────────────────────────────────────────────
function StatsBar({events}) {
  const upcoming  = events.filter(e=>saleStatus(e)==="upcoming").length;
  const inPresale = events.filter(e=>saleStatus(e)==="presale").length;
  const onSale    = events.filter(e=>saleStatus(e)==="onsale").length;
  const low       = events.filter(e=>e.lowTicketAlert).length;
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:16}}>
      {[
        {label:"PREVENTA PRÓXIMA", val:upcoming,  color:"#60a5fa", icon:"⏳"},
        {label:"EN PRESALE",       val:inPresale, color:"#FF9F0A", icon:"🟡"},
        {label:"EN VENTA",         val:onSale,    color:"#34C759", icon:"✅"},
        {label:"LOW TICKETS",      val:low,       color:"#FF3B30", icon:"⚠"},
      ].map(s=>(
        <div key={s.label} style={{background:"#0B0D12",border:`1px solid ${s.color}20`,borderRadius:10,padding:"11px 14px",textAlign:"center"}}>
          <div style={{fontSize:22,fontWeight:900,color:s.color,fontFamily:"'Syne',sans-serif"}}>{s.icon} {s.val}</div>
          <div style={{fontSize:9,color:"#333",letterSpacing:1.2,marginTop:2}}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────
function EmptyState({onSearch, loading, progress, hasKeys}) {
  const pct = progress.total>0 ? Math.round((progress.i/progress.total)*100) : 0;
  return (
    <div style={{textAlign:"center",padding:"50px 20px"}}>
      {loading ? (
        <>
          <div style={{fontSize:32,marginBottom:14,display:"inline-block",animation:"spin 2s linear infinite"}}>⟳</div>
          <div style={{color:"#eee",fontWeight:700,fontSize:16,marginBottom:6,fontFamily:"'Syne',sans-serif"}}>Buscando eventos reales...</div>
          <div style={{color:"#555",fontSize:12,marginBottom:14}}>{progress.label ? `Verificando ${progress.label} (${progress.i+1}/${progress.total})` : "Iniciando..."}</div>
          <div style={{width:"100%",maxWidth:420,margin:"0 auto 14px",background:"#1a1a28",borderRadius:6,height:5,overflow:"hidden"}}>
            <div style={{width:`${pct}%`,height:"100%",background:"linear-gradient(90deg,#6B35AC,#026CDF)",transition:"width .3s",borderRadius:6}}/>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,justifyContent:"center",maxWidth:560,margin:"0 auto"}}>
            {(progress.log||[]).map((l,i)=>(
              <span key={i} style={{background:l.status==="ok"?"rgba(52,199,89,0.1)":l.status==="error"?"rgba(255,59,48,0.1)":"rgba(85,85,85,0.08)",color:l.status==="ok"?"#34C759":l.status==="error"?"#FF3B30":l.status==="empty"?"#444":"#FF9F0A",border:"1px solid currentColor",borderRadius:5,padding:"2px 8px",fontSize:10,fontWeight:600,opacity:.7}}>
                {l.status==="ok"?"✓":l.status==="error"?"✗":l.status==="empty"?"—":"⟳"} {l.label}{l.count!=null?` (${l.count})`:""}
              </span>
            ))}
          </div>
        </>
      ) : (
        <>
          <div style={{fontSize:48,marginBottom:18}}>🎟</div>
          <div style={{color:"#eee",fontWeight:800,fontSize:22,marginBottom:6,fontFamily:"'Syne',sans-serif"}}>Show<span style={{color:"#6B35AC"}}>Tracker</span></div>
          <div style={{color:"#444",fontSize:13,marginBottom:4}}>USA · Canadá · Puerto Rico · Shows desde {START_DATE}</div>
          <div style={{color:"#333",fontSize:12,marginBottom:28}}>Presales · Próximas ventas · Low ticket alerts · Códigos de preventa</div>
          <button onClick={onSearch} style={{background:"linear-gradient(135deg,#6B35AC,#026CDF)",color:"#fff",border:"none",borderRadius:12,padding:"14px 36px",fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:"'Syne',sans-serif",boxShadow:"0 4px 24px rgba(107,53,172,0.4)",letterSpacing:.5}}>
            🔍 Buscar eventos reales
          </button>
          {!hasKeys && (
            <div style={{color:"#333",fontSize:11,marginTop:14}}>
              💡 Para datos de Ticketmaster en tiempo real, ingresá tu API key en ⚙ Keys
            </div>
          )}
          <div style={{color:"#1e1e2e",fontSize:10,marginTop:8}}>{PLATFORMS.length} plataformas + sitios oficiales de artistas</div>
        </>
      )}
    </div>
  );
}

// ─── ARTIST SITES PANEL ───────────────────────────────────────────────────────
function ArtistSitesPanel({sites, onSave}) {
  const [list, setList]     = useState(sites);
  const [newName, setNN]    = useState("");
  const [newUrl, setNU]     = useState("");
  const [newPath, setNP]    = useState("/tour");
  const [search, setSearch] = useState("");
  const [saved, setSaved]   = useState(false);

  useEffect(()=>{ setList(sites); }, [sites]);

  const add = () => {
    if (!newName.trim()||!newUrl.trim()) return;
    const id = newName.toLowerCase().replace(/[^a-z0-9]/g,"");
    const url = newUrl.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"");
    const path = newPath.startsWith("/")?newPath:"/"+newPath;
    setList(l=>[...l,{id,name:newName.trim(),url,tourPath:path}]);
    setNN(""); setNU(""); setNP("/tour");
  };

  const save = () => { onSave(list); setSaved(true); setTimeout(()=>setSaved(false),2000); };
  const filtered = list.filter(s=>!search||s.name.toLowerCase().includes(search.toLowerCase())||s.url.includes(search));

  return (
    <div style={{background:"#0B0D12",border:"1px solid #1a1530",borderRadius:12,padding:18,marginBottom:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div style={{color:"#FBBF24",fontWeight:700,fontSize:13,fontFamily:"'Syne',sans-serif"}}>🎤 Sitios Oficiales de Artistas — {list.length} cargados</div>
        <button onClick={save} style={{background:saved?"#0d2010":"linear-gradient(135deg,#92400E,#d97706)",color:saved?"#34C759":"#000",border:"none",borderRadius:7,padding:"6px 14px",cursor:"pointer",fontSize:11,fontWeight:800}}>
          {saved?"✓ Guardado":"💾 Guardar"}
        </button>
      </div>
      <div style={{background:"#0e0c14",border:"1px solid #1e1a2e",borderRadius:9,padding:12,marginBottom:12}}>
        <div style={{color:"#444",fontSize:10,letterSpacing:.8,marginBottom:8}}>AGREGAR ARTISTA</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 100px 80px",gap:8,alignItems:"end"}}>
          <div>
            <div style={{color:"#444",fontSize:10,marginBottom:3}}>Nombre</div>
            <input value={newName} onChange={e=>setNN(e.target.value)} placeholder="Beck" style={{width:"100%",background:"#14161e",border:"1px solid #252535",borderRadius:6,padding:"7px 10px",color:"#fff",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div>
            <div style={{color:"#444",fontSize:10,marginBottom:3}}>URL (sin https://)</div>
            <input value={newUrl} onChange={e=>setNU(e.target.value)} placeholder="beck.com" style={{width:"100%",background:"#14161e",border:"1px solid #252535",borderRadius:6,padding:"7px 10px",color:"#fff",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div>
            <div style={{color:"#444",fontSize:10,marginBottom:3}}>Sección</div>
            <input value={newPath} onChange={e=>setNP(e.target.value)} placeholder="/tour" style={{width:"100%",background:"#14161e",border:"1px solid #252535",borderRadius:6,padding:"7px 10px",color:"#aaa",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <button onClick={add} disabled={!newName||!newUrl} style={{background:(!newName||!newUrl)?"#1a1a1a":"linear-gradient(135deg,#92400E,#d97706)",color:(!newName||!newUrl)?"#333":"#000",border:"none",borderRadius:7,padding:"7px 0",cursor:(!newName||!newUrl)?"default":"pointer",fontSize:12,fontWeight:700,height:34}}>+ Add</button>
        </div>
      </div>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Buscar artista..." style={{width:"100%",background:"#0e0e16",border:"1px solid #181820",borderRadius:7,padding:"7px 11px",color:"#fff",fontSize:12,outline:"none",boxSizing:"border-box",marginBottom:10}}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:6,maxHeight:260,overflowY:"auto"}}>
        {filtered.map(s=>(
          <div key={s.id} style={{background:"#0e0c14",border:"1px solid rgba(251,191,36,0.12)",borderRadius:8,padding:"8px 10px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{minWidth:0}}>
              <div style={{color:"#FBBF24",fontWeight:700,fontSize:12,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>🎤 {s.name}</div>
              <div style={{color:"#2a2a3a",fontSize:10}}>{s.url}{s.tourPath}</div>
            </div>
            <button onClick={()=>setList(l=>l.filter(x=>x.id!==s.id))} style={{background:"rgba(255,59,48,0.1)",color:"#FF3B30",border:"1px solid rgba(255,59,48,0.2)",borderRadius:5,padding:"2px 8px",cursor:"pointer",fontSize:11,fontWeight:700,marginLeft:6}}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CONFIG + SHEETS PANELS ──────────────────────────────────────────────────
function ConfigPanel({keys, onSave}) {
  const [local,setLocal]=useState(keys);
  const [vis,setVis]=useState({});
  const fields=[
    {id:"ticketmaster",label:"Ticketmaster API Key",hint:"developer.ticketmaster.com"},
    {id:"eventbrite",label:"Eventbrite Private Token",hint:"eventbrite.com/account-settings/apps"},
    {id:"seatgeek_id",label:"SeatGeek Client ID",hint:"seatgeek.com/api"},
    {id:"seatgeek_secret",label:"SeatGeek Client Secret",hint:"seatgeek.com/api"},
    {id:"google_calendar",label:"Google Calendar API Key",hint:"console.cloud.google.com"},
  ];
  return (
    <div style={{background:"#0B0D12",border:"1px solid #181820",borderRadius:12,padding:18,marginBottom:14}}>
      <div style={{color:"#fff",fontWeight:700,fontSize:13,marginBottom:14,fontFamily:"'Syne',sans-serif"}}>🔑 API Keys</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {fields.map(f=>(
          <div key={f.id}>
            <div style={{color:"#444",fontSize:10,marginBottom:3}}>{f.label} <span style={{color:"#252535",fontSize:9}}>· {f.hint}</span></div>
            <div style={{position:"relative"}}>
              <input type={vis[f.id]?"text":"password"} placeholder="••••••••••" value={local[f.id]||""} onChange={e=>setLocal(k=>({...k,[f.id]:e.target.value}))} style={{width:"100%",background:"#14161e",border:"1px solid #222230",borderRadius:6,padding:"7px 34px 7px 10px",color:local[f.id]?"#a78bfa":"#aaa",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
              <button onClick={()=>setVis(v=>({...v,[f.id]:!v[f.id]}))} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#333",cursor:"pointer",fontSize:12}}>{vis[f.id]?"🙈":"👁"}</button>
            </div>
          </div>
        ))}
      </div>
      <button onClick={()=>onSave(local)} style={{marginTop:14,background:"linear-gradient(135deg,#6B35AC,#026CDF)",color:"#fff",border:"none",borderRadius:8,padding:"8px 22px",fontSize:12,fontWeight:700,cursor:"pointer"}}>💾 Guardar y reconectar</button>
    </div>
  );
}

function SheetsPanel({events}) {
  const [cid,setCid]=useState(""); const [tok,setTok]=useState(null); const [url,setUrl]=useState(""); const [sid,setSid]=useState(""); const [st,setSt]=useState("idle"); const [msg,setMsg]=useState("");
  useEffect(()=>{ const p=parseOAuthToken(); if(p){setTok(p);setMsg("✅ Google autorizado.");} },[]);
  const valid=tok&&tok.expiresAt>Date.now();
  const auth=()=>{
    if(!cid.trim()){setMsg("⚠ Ingresá tu OAuth Client ID.");return;}
    const popup=window.open(buildOAuthUrl(cid.trim()),"goauth","width=500,height=650");
    const poll=setInterval(()=>{try{if(!popup||popup.closed){clearInterval(poll);return;}const h=popup.location.hash;if(h&&h.includes("access_token")){const p=new URLSearchParams(h.slice(1));const t=p.get("access_token");if(t){setTok({token:t,expiresAt:Date.now()+parseInt(p.get("expires_in")||"3600")*1000});setMsg("✅ Autorizado.");popup.close();}clearInterval(poll);}}catch{}},500);
  };
  const push=async()=>{if(!valid){setMsg("⚠ Token expirado.");return;}setSt("pushing");setMsg("⟳ Exportando...");try{const u=await pushToSheets(tok.token,events,sid.trim()||null);setUrl(u);setSt("ok");setMsg(`✅ ${events.length} eventos exportados.`);}catch(e){setSt("error");setMsg(`✗ ${e.message}`);}};
  return (
    <div style={{background:"#0B0D12",border:"1px solid #0d2010",borderRadius:12,padding:16,marginBottom:14}}>
      <div style={{color:"#34C759",fontWeight:700,fontSize:13,marginBottom:12,fontFamily:"'Syne',sans-serif"}}>📊 Google Sheets</div>
      <div style={{display:"flex",gap:8,marginBottom:8}}>
        <input type="text" placeholder="OAuth Client ID" value={cid} onChange={e=>setCid(e.target.value)} style={{flex:1,background:"#12141c",border:`1px solid ${cid?"#1a3a1a":"#1e2028"}`,borderRadius:7,padding:"7px 11px",color:cid?"#4ade80":"#aaa",fontSize:11,outline:"none"}}/>
        <button onClick={auth} style={{background:valid?"#0d2010":"linear-gradient(135deg,#0a8a3a,#065f28)",color:valid?"#34C759":"#fff",border:"none",borderRadius:7,padding:"7px 14px",cursor:"pointer",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{valid?"✓ Autorizado":"🔐 Autorizar"}</button>
      </div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        <input type="text" placeholder="ID hoja existente (opcional)" value={sid} onChange={e=>setSid(e.target.value)} style={{flex:1,background:"#12141c",border:"1px solid #1e2028",borderRadius:7,padding:"7px 11px",color:sid?"#a78bfa":"#aaa",fontSize:11,outline:"none"}}/>
        <button onClick={push} disabled={!valid||st==="pushing"} style={{background:!valid?"#111":"linear-gradient(135deg,#34C759,#059669)",color:!valid?"#333":"#fff",border:"none",borderRadius:8,padding:"7px 16px",cursor:!valid?"default":"pointer",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{st==="pushing"?"⟳...":` 📤 ${events.length}`}</button>
        {url&&<a href={url} target="_blank" rel="noreferrer" style={{color:"#60a5fa",fontSize:11,fontWeight:700}}>🔗</a>}
      </div>
      {msg&&<div style={{marginTop:8,fontSize:11,color:st==="error"?"#FF3B30":"#34C759"}}>{msg}</div>}
    </div>
  );
}

// ─── AI AGENT PANEL ───────────────────────────────────────────────────────────
function AgentPanel({events}) {
  const [q,setQ]=useState(""); const [loading,setL]=useState(false); const [result,setR]=useState("");
  const run=async()=>{
    if(!q.trim()) return; setL(true); setR("");
    const sample=events.slice(0,25).map(e=>({nombre:e.name,cat:e.category,venue:e.venue,ciudad:`${e.city}, ${e.state}`,región:e.region,estadoVenta:saleStatus(e),preventa:fmtDate(e.presaleDate),ventaGral:fmtDate(e.onSaleDate),show:fmtDate(e.eventDate),precioMin:`$${e.minPrice}`,código:e.presaleCode||null,lowTicket:e.lowTicketAlert,plataforma:P[e.source]?.name||e.source}));
    try{const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:`Sos un agente experto en shows en vivo en USA, Canadá y Puerto Rico. Respondé en español, brevemente y con emojis. Hoy es ${START_DATE}. Destacá: preventa próxima, presales activos, low tickets, códigos disponibles.`,messages:[{role:"user",content:`${events.length} eventos cargados. Top 25:\n${JSON.stringify(sample,null,2)}\n\nPregunta: ${q}`}]})});const d=await res.json();setR(d.content?.[0]?.text||"Sin respuesta.");}
    catch{setR("⚠ Error conectando.");}
    setL(false);
  };
  return (
    <div style={{background:"#0B0D12",border:"1px solid #17102a",borderRadius:12,padding:14,marginBottom:14}}>
      <div style={{color:"#a78bfa",fontWeight:700,fontSize:12,marginBottom:9,fontFamily:"'Syne',sans-serif"}}>🤖 Agente IA</div>
      <div style={{display:"flex",gap:8}}>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&run()} placeholder="¿Presales esta semana? ¿Códigos disponibles? ¿Shows en PR?" style={{flex:1,background:"#12141c",border:"1px solid #201530",borderRadius:8,padding:"8px 12px",color:"#fff",fontSize:12,outline:"none"}}/>
        <button onClick={run} disabled={loading} style={{background:loading?"#1a1a1a":"linear-gradient(135deg,#6B35AC,#4f46e5)",color:loading?"#444":"#fff",border:"none",borderRadius:8,padding:"8px 16px",cursor:loading?"default":"pointer",fontWeight:700,fontSize:12,whiteSpace:"nowrap"}}>{loading?"⏳...":"Consultar →"}</button>
      </div>
      {result&&<div style={{marginTop:10,background:"#0e0c1a",border:"1px solid #1e1030",borderRadius:8,padding:12,color:"#ccc",fontSize:12,lineHeight:1.65,whiteSpace:"pre-wrap"}}>{result}</div>}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
function dedup(arr) {
  const seen = new Set();
  return arr.filter(e => {
    const k = `${(e.name||"").toLowerCase()}|${(e.venue||"").toLowerCase()}|${e.eventDate?.toDateString()}`;
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
}

export default function ShowTracker() {
  const [events, setEvents]           = useState([]);
  const [apiKeys, setApiKeys]         = useState({});
  const [artistSites, setArtistSites] = useState(DEFAULT_ARTIST_SITES);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading]         = useState(false);
  const [progress, setProgress]       = useState({label:"",i:0,total:0,log:[]});
  const [showCfg, setShowCfg]         = useState(false);
  const [showSheets, setShowSheets]   = useState(false);
  const [showArtists, setShowArtists] = useState(false);
  const [calMsg, setCalMsg]           = useState("");
  const [search, setSearch]           = useState("");
  const [category, setCategory]       = useState("All");
  const [region, setRegion]           = useState("All");
  const [source, setSource]           = useState("All");
  const [sortBy, setSortBy]           = useState("urgency");
  const [filterStatus, setFilterStatus] = useState("all");
  const [onlyLow, setOnlyLow]         = useState(false);
  const [onlyCode, setOnlyCode]       = useState(false);

  // Load persisted artist sites on mount
  useEffect(() => {
    loadArtistSites().then(sites => setArtistSites(sites));
  }, []);

  const runSearch = async (keys, artists) => {
    const k = keys || apiKeys;
    const a = artists || artistSites;
    setLoading(true);
    setHasSearched(true);
    setEvents([]);
    setProgress({label:"",i:0,total:PLATFORMS.filter(p=>!p.hasApi).length+a.length,log:[]});

    let all = [];

    // 1. Ticketmaster API — fastest, show results immediately
    if (k.ticketmaster) {
      try {
        const tm = await fetchTicketmaster(k.ticketmaster);
        all = [...all, ...tm];
        setEvents(dedup([...all]).sort((a,b)=>a.eventDate-b.eventDate));
      } catch(e) { console.error("TM:", e); }
    }

    // 2. Eventbrite API
    if (k.eventbrite) {
      try {
        const eb = await fetchEventbrite(k.eventbrite);
        all = [...all, ...eb];
        setEvents(dedup([...all]).sort((a,b)=>a.eventDate-b.eventDate));
      } catch(e) { console.error("EB:", e); }
    }

    // 3. Scraping all other platforms + artist sites
    const scraped = await scrapeAll(a, (prog) => {
      setProgress(prev => {
        const log = [...(prev.log||[])];
        const idx = log.findIndex(l=>l.label===prog.label);
        if (idx>=0) log[idx]=prog; else log.push(prog);
        return {...prog, log};
      });
      // Stream results as they arrive
      if (prog.status==="ok") {
        setEvents(prev => dedup([...prev]).sort((a,b)=>a.eventDate-b.eventDate));
      }
    });

    all = [...all, ...scraped];
    setEvents(dedup(all).sort((a,b) => a.eventDate - b.eventDate));
    setLoading(false);
  };

  const saveKeys = k => {
    setApiKeys(k);
    setShowCfg(false);
    runSearch(k, artistSites);
  };

  const saveArtists = async sites => {
    setArtistSites(sites);
    await saveArtistSites(sites);
  };

  const handleCal = ev => {
    window.open(buildGCalUrl(ev), "_blank");
    setCalMsg(`✅ "${ev.name}" guardado en Google Calendar`);
    setTimeout(()=>setCalMsg(""), 3500);
  };

  // Filter: show all future events, grouped/filtered by sale status
  const filtered = events.filter(e => {
    if (!e.eventDate || e.eventDate < TODAY) return false;
    const q = search.toLowerCase();
    const st = saleStatus(e);
    return (filterStatus==="all" || st===filterStatus)
      && (!q || e.name.toLowerCase().includes(q) || e.city.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q))
      && (category==="All" || e.category===category)
      && (region==="All"   || e.region===region)
      && (source==="All"   || e.source===source)
      && (!onlyLow  || e.lowTicketAlert)
      && (!onlyCode || e.presaleCode);
  }).sort((a,b) => {
    if (sortBy==="urgency") {
      // Sort by: presale upcoming first, then presale active, then onsale, within each by date
      const order = {upcoming:0, presale:1, onsale:2};
      const diff = order[saleStatus(a)] - order[saleStatus(b)];
      if (diff!==0) return diff;
      return (a.presaleDate||a.onSaleDate||a.eventDate) - (b.presaleDate||b.onSaleDate||b.eventDate);
    }
    if (sortBy==="presale")  return (a.presaleDate||a.onSaleDate||a.eventDate)-(b.presaleDate||b.onSaleDate||b.eventDate);
    if (sortBy==="onsale")   return (a.onSaleDate||a.eventDate)-(b.onSaleDate||b.eventDate);
    if (sortBy==="event")    return a.eventDate-b.eventDate;
    if (sortBy==="price")    return a.minPrice-b.minPrice;
    return 0;
  });

  const hasKeys = !!(apiKeys.ticketmaster || apiKeys.eventbrite);

  return (
    <div style={{minHeight:"100vh",background:"#080A0F",color:"#fff",fontFamily:"'Inter',sans-serif",padding:20}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Inter:wght@400;500;600&display=swap');
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        @keyframes spin{to{transform:rotate(360deg)}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#080A0F}
        ::-webkit-scrollbar-thumb{background:#181828;border-radius:3px}
        input::placeholder{color:#2a2a3a} select option{background:#0B0D12}
      `}</style>

      {/* HEADER */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div>
          <div style={{fontSize:24,fontWeight:900,fontFamily:"'Syne',sans-serif",letterSpacing:-1,display:"flex",alignItems:"center",gap:8}}>
            🎟 Show<span style={{color:"#6B35AC"}}>Tracker</span>
            {loading&&<span style={{fontSize:12,display:"inline-block",animation:"spin 1s linear infinite",color:"#6B35AC"}}>⟳</span>}
          </div>
          <div style={{color:"#333",fontSize:11,marginTop:1}}>
            USA · Canadá · Puerto Rico ·{" "}
            {hasSearched
              ? <span style={{color:"#34C759"}}>{events.length} eventos encontrados</span>
              : <span>listo · <span style={{color:"#FBBF24"}}>{artistSites.length} artistas</span> · {PLATFORMS.length} plataformas</span>}
          </div>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"flex-end"}}>
          {hasSearched&&!loading&&(
            <button onClick={()=>runSearch()} style={{background:"linear-gradient(135deg,#6B35AC,#026CDF)",color:"#fff",border:"none",borderRadius:8,padding:"7px 13px",cursor:"pointer",fontSize:11,fontWeight:700}}>🔄 Actualizar</button>
          )}
          {events.length>0&&(
            <>
              <button onClick={()=>exportCSV(filtered)} style={{background:"#0a180a",color:"#34C759",border:"1px solid #1a341a",borderRadius:8,padding:"7px 12px",cursor:"pointer",fontSize:11,fontWeight:700}}>📊 CSV</button>
              <button onClick={()=>setShowSheets(s=>!s)} style={{background:showSheets?"#0d2010":"#0a180a",color:"#34C759",border:`1px solid ${showSheets?"#1a5020":"#1a341a"}`,borderRadius:8,padding:"7px 12px",cursor:"pointer",fontSize:11,fontWeight:700}}>📋 Sheets</button>
            </>
          )}
          <button onClick={()=>setShowArtists(s=>!s)} style={{background:showArtists?"#1a1208":"#100e08",color:"#FBBF24",border:`1px solid ${showArtists?"#92400E":"#2a1e08"}`,borderRadius:8,padding:"7px 12px",cursor:"pointer",fontSize:11,fontWeight:700}}>🎤 Artistas</button>
          <button onClick={()=>setShowCfg(c=>!c)} style={{background:showCfg?"#17123a":"#0e0e18",color:showCfg?"#a78bfa":"#555",border:`1px solid ${showCfg?"#4f46e5":"#1c1c28"}`,borderRadius:8,padding:"7px 12px",cursor:"pointer",fontSize:11,fontWeight:700}}>⚙ Keys</button>
        </div>
      </div>

      {showCfg    && <ConfigPanel keys={apiKeys} onSave={saveKeys}/>}
      {showArtists && <ArtistSitesPanel sites={artistSites} onSave={saveArtists}/>}
      {showSheets && events.length>0 && <SheetsPanel events={filtered}/>}

      {calMsg && <div style={{background:"#0a180a",border:"1px solid #1a341a",borderRadius:8,padding:"9px 14px",marginBottom:12,color:"#34C759",fontSize:12}}>{calMsg}</div>}

      {!hasSearched || (loading && events.length===0) ? (
        <EmptyState onSearch={()=>runSearch()} loading={loading} progress={progress} hasKeys={hasKeys}/>
      ) : (
        <>
          <StatsBar events={events}/>
          {events.length>0 && <AgentPanel events={filtered}/>}

          {/* LEGEND */}
          <div style={{display:"flex",gap:12,marginBottom:10,fontSize:10,color:"#333",flexWrap:"wrap"}}>
            <span>⏳ Preventa próxima</span>
            <span style={{color:"#FF9F0A"}}>🟡 En presale ahora</span>
            <span style={{color:"#34C759"}}>✅ Venta general abierta</span>
            <span style={{color:"#FF3B30"}}>⚠ Low tickets</span>
            <span style={{color:"#a78bfa"}}>🔐 Código presale</span>
            <span style={{color:"#FBBF24",marginLeft:"auto"}}>🎤 Sitio oficial artista</span>
          </div>

          {/* FILTERS */}
          <div style={{display:"flex",gap:7,marginBottom:11,flexWrap:"wrap",alignItems:"center"}}>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Artista, venue, ciudad..." style={{flex:1,minWidth:150,background:"#0B0D12",border:"1px solid #181820",borderRadius:8,padding:"7px 11px",color:"#fff",fontSize:12,outline:"none"}}/>
            {/* Sale status quick filter */}
            <div style={{display:"flex",gap:4}}>
              {[["all","Todos"],["upcoming","⏳ Próximos"],["presale","🟡 Presale"],["onsale","✅ En venta"]].map(([v,l])=>(
                <button key={v} onClick={()=>setFilterStatus(v)} style={{background:filterStatus===v?"#1a1a2e":"transparent",color:filterStatus===v?"#eee":"#444",border:`1px solid ${filterStatus===v?"#2a2a4e":"#181820"}`,borderRadius:6,padding:"5px 10px",cursor:"pointer",fontSize:10,fontWeight:600,whiteSpace:"nowrap"}}>{l}</button>
              ))}
            </div>
            {[
              {v:category,s:setCategory,opts:CATEGORIES,             fn:o=>o==="All"?"Categoría":o},
              {v:region,  s:setRegion,  opts:REGIONS,                fn:o=>o==="All"?"Región":o},
              {v:source,  s:setSource,  opts:["All",...PLATFORMS.map(p=>p.id)], fn:o=>o==="All"?"Plataforma":P[o]?.name||o},
              {v:sortBy,  s:setSortBy,  opts:["urgency","presale","onsale","event","price"],
               fn:o=>({urgency:"↑ Urgencia",presale:"↑ Preventa",onsale:"↑ Venta Gral",event:"↑ Fecha Show",price:"↑ Precio"})[o]},
            ].map((f,i)=>(
              <select key={i} value={f.v} onChange={e=>f.s(e.target.value)} style={{background:"#0B0D12",border:"1px solid #181820",borderRadius:8,padding:"7px 9px",color:"#666",fontSize:11,outline:"none",cursor:"pointer"}}>
                {f.opts.map(o=><option key={o} value={o}>{f.fn(o)}</option>)}
              </select>
            ))}
            <label style={{display:"flex",alignItems:"center",gap:4,cursor:"pointer",color:"#FF3B30",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>
              <input type="checkbox" checked={onlyLow} onChange={e=>setOnlyLow(e.target.checked)} style={{accentColor:"#FF3B30"}}/>⚠
            </label>
            <label style={{display:"flex",alignItems:"center",gap:4,cursor:"pointer",color:"#a78bfa",fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>
              <input type="checkbox" checked={onlyCode} onChange={e=>setOnlyCode(e.target.checked)} style={{accentColor:"#a78bfa"}}/>🔐
            </label>
          </div>

          {/* COUNT */}
          <div style={{color:"#1e2030",fontSize:10,marginBottom:10,display:"flex",justifyContent:"space-between"}}>
            <span>{filtered.length} eventos · {filtered.filter(e=>e.fromArtistSite).length} de artistas · {filtered.filter(e=>e.presaleCode).length} con código</span>
            <span>{PLATFORMS.length} plataformas · {artistSites.length} artistas · {Object.keys(VENUE_MAP).length} venues</span>
          </div>

          {/* LIST */}
          {loading && events.length>0 && (
            <div style={{textAlign:"center",color:"#444",fontSize:11,marginBottom:10,padding:"8px",background:"#0B0D12",borderRadius:8,border:"1px solid #181820"}}>
              ⟳ Cargando más eventos... ({progress.label||"buscando"})
            </div>
          )}
          {filtered.length===0
            ? <div style={{textAlign:"center",color:"#252535",padding:40}}>Sin eventos con esos filtros.</div>
            : filtered.map(e=><EventCard key={e.id} ev={e} onCal={handleCal}/>)
          }

          <div style={{marginTop:24,textAlign:"center",color:"#141420",fontSize:10,lineHeight:2}}>
            ShowTracker · {PLATFORMS.length} plataformas · {artistSites.length} artistas · {Object.keys(VENUE_MAP).length} venues
          </div>
        </>
      )}
    </div>
  );
}
