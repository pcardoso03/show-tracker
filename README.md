# 🎟 ShowTracker

Herramienta de monitoreo de shows en vivo para **USA, Canadá y Puerto Rico**.  
Detecta presales, ventas generales próximas, low ticket alerts y códigos de preventa.

---

## ✨ Funcionalidades

| Funcionalidad | Descripción |
|---|---|
| 🔴🟡🟢 Estado de venta | Preventa próxima / En presale / En venta general |
| 🔐 Códigos de presale | Detecta y muestra códigos publicados por artistas |
| ⚠ Low Ticket Alert | Alerta cuando los tickets más baratos están por agotarse |
| 🎟 Link directo al evento | URL exacta al evento en la plataforma de venta |
| 🌐 Sitio oficial del artista | Fallback al sitio oficial con sección Tour/Tickets |
| 📅 Google Calendar | Agrega el show con todos los datos al calendario |
| 📊 Google Sheets | Exportación directa con OAuth |
| 📊 CSV | Descarga todos los eventos filtrados |
| 🤖 Agente IA | Consulta en lenguaje natural sobre los eventos cargados |

---

## 🏗 Plataformas monitoreadas (26)

**APIs oficiales:**  
Ticketmaster · SeatGeek · Eventbrite

**Scraping IA:**  
AXS · Live Nation · TIXR · Etix · Prekindle · Tickets.com · ATG Tickets · Freshtix · AudienceView · Ticketera

**Venues institucionales:**  
AT&T PAC · AMT Shows · Interlochen · Wilson Center · Colorado Symphony · Westmoreland Trust · Ensemble Arts Philly · Seattle Symphony · Fox Tucson · Oregon Symphony · Salesforce Tickets · A2SF · Live at the Eccles

**Sitios oficiales de artistas (26 por defecto, ampliable):**  
Taylor Swift · Bad Bunny · Beyoncé · Coldplay · Billie Eilish · Kendrick Lamar · Bruno Mars · Post Malone · Drake · The Weeknd · Metallica · Luke Combs · Morgan Wallen · Zach Bryan · Chris Stapleton · Kevin Hart · John Mulaney · Dave Chappelle · Hamilton · Wicked · Cirque du Soleil · Monster Jam · PBR Bull Riding · Beck · U2 · Dolly Parton

---

## 🚀 Instalación y uso local

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/showtracker.git
cd showtracker

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus API keys

# 4. Iniciar en modo desarrollo
npm run dev
```

Abrí `http://localhost:3000` en tu navegador.

---

## 🔑 API Keys necesarias

| Servicio | Dónde obtenerla | Gratis |
|---|---|---|
| Ticketmaster | [developer.ticketmaster.com](https://developer.ticketmaster.com) | ✅ |
| Eventbrite | [eventbrite.com/account-settings/apps](https://www.eventbrite.com/account-settings/apps) | ✅ |
| SeatGeek | [seatgeek.com/api](https://seatgeek.com/api) | ✅ |
| Google OAuth | [console.cloud.google.com](https://console.cloud.google.com) | ✅ |
| Anthropic | [console.anthropic.com](https://console.anthropic.com) | Pago por uso |

---

## 📦 Deploy en Vercel

```bash
npm install -g vercel
vercel --prod
```

O conectá el repo directamente desde [vercel.com](https://vercel.com) y configurá las variables de entorno en el dashboard.

> ⚠️ **Importante:** La Anthropic API key no debería exponerse en el frontend en producción.  
> Se recomienda crear un backend proxy (Edge Function en Vercel, o similar) que reciba las requests y las reenvíe a Anthropic sin exponer la key al cliente.

---

## 📁 Estructura del proyecto

```
showtracker/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── ShowTracker.jsx    ← Componente principal
│   ├── main.jsx               ← Entry point React
│   └── index.css              ← Estilos globales
├── index.html
├── vite.config.js
├── package.json
├── .env.example               ← Plantilla de variables de entorno
├── .gitignore
└── README.md
```

---

## 🗺 Mapa de venues

El archivo `ShowTracker.jsx` contiene el objeto `VENUE_MAP` con más de **130 venues** mapeados a su plataforma de venta correcta. Para agregar un venue nuevo:

```js
"Nombre del Venue": "id_de_plataforma",
// Ejemplo:
"Brooklyn Steel": "ticketmaster",
"9:30 Club": "ticketsweb",
```

---

## 🎤 Agregar artistas

Desde la app: botón **🎤 Artistas** → formulario de alta.  
Los artistas se persisten en `localStorage` del navegador.

Para agregar al listado por defecto, editá `DEFAULT_ARTIST_SITES` en `ShowTracker.jsx`:

```js
{ id:"nombreid", name:"Nombre Artista", url:"sitioartista.com", tourPath:"/tour" },
```

---

## 📄 Licencia

MIT — libre para uso personal y comercial.
