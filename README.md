# TOROTO-GEO WEB

<p align="center">
  <img src="https://images.teamtailor-cdn.com/images/s3/teamtailor-na-maroon/gallery_picture-v6/image_uploads/7cafb874-1bf5-4706-bd13-240103c0ef9e/original.jpeg" alt="Toroto" width="180" />
</p>

> Interfaz visual geoespacial desarrollada como prueba técnica de evaluación. No representa un producto oficial de Toroto.

**Autor:** Elis Arcia  
**Contacto:** elis.arcia@gmail.com  
**LinkedIn:** [linkedin.com/in/elisarcia](https://www.linkedin.com/in/elisarcia/)  
**Version:** 1.0 — Para efectos de evaluación

🌐 **[Ver demo → toroto-web.vercel.app](https://toroto-web.vercel.app/)**  
📖 **[Documentación técnica completa → GitHub Wiki](https://github.com/elisjetmax/toroto-geo-api/wiki)**

---

## Descripcion

TOROTO-GEO WEB es la interfaz visual desarrollada como prueba técnica de evaluación para Toroto. Permite explorar, filtrar y analizar intervenciones ambientales georreferenciadas (zanjas, bordos, terrazas, gaviones, reforestaciones, muestreos de suelo y biodiversidad) sobre un mapa interactivo, y consultar los datos en lenguaje natural a través de una IA integrada.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Estilos | Tailwind CSS v4 |
| Mapa | Leaflet + React-Leaflet |
| Estado global | Zustand |
| HTTP client | Axios |
| Iconos | Heroicons |
| Fechas | date-fns / date-fns-tz |
| Notificaciones | react-hot-toast |
| Despliegue | Vercel |

---

## Requisitos

- Node.js >= 18
- La API `toroto-api` corriendo (local o en Vercel)

---

## Instalación local

```bash
git clone https://github.com/elisjetmax/toroto-geo-web.git
cd toroto-geo-web
npm install
```

Copia y edita las variables de entorno:

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:3000/toroto-api
```

Inicia la aplicación:

```bash
npm run dev
```

La app estará disponible en `http://localhost:5173`

---

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | URL base de la API (sin `/v1`) | `https://toroto-api.vercel.app/toroto-api` |

---

## Funcionalidades

### Mapa interactivo
- Marcadores por **subtipo** (zanja, bordo, terraza, gavión, reforestación, muestreo de suelo, muestreo de biodiversidad)
- Color por **estado** (planned, in_progress, completed, validated)
- Popup con detalle completo al hacer clic en un marcador
- Clic en área vacía del mapa **copia las coordenadas** al clipboard (`lat,lon`)

### Panel de filtros
- Filtrar por región geográfica
- Filtrar por estado operativo
- Filtrar por subtipo de intervención
- Reset de filtros con un clic

### Búsqueda por proximidad
- Ingresa coordenadas (lat, lon) y radio en metros
- Resalta las intervenciones dentro del radio sobre el mapa
- Centrado automático en el punto consultado

### Chat IA — Toroto IA
- Consultas en lenguaje natural en español e inglés
- Respuestas formateadas con soporte de Markdown (negritas, listas)
- Las intervenciones mencionadas por la IA se resaltan automáticamente en el mapa
- Panel de ayuda con preguntas de ejemplo para orientar al usuario

### Estadísticas
- Conteo de intervenciones por estado
- Conteo por subtipo
- Resumen de la región activa

---

## Intenciones de IA soportadas

| Intención | Ejemplo |
|-----------|---------|
| Vecino más cercano | ¿Cuál es la intervención más cercana a 20.701, -103.321? |
| Intervenciones en radio | Intervenciones completadas en 5km desde 20.700, -103.320 |
| Intervenciones en área | ¿Qué intervenciones hay dentro de zone_b? |
| Subtipo por región | ¿Cuántas zanjas hay en la región norte? |
| Resumen por estado | Dame el resumen por estado |
| Resumen por prioridad | ¿Cuántas intervenciones hay por prioridad? |
| Rendimiento de operadores | ¿Cómo están los operadores? |
| Línea de tiempo | Muéstrame las tendencias de intervención |

---

## Estructura del proyecto

```
src/
├── components/
│   ├── layout/
│   │   └── AppHeader.tsx          # Encabezado con logo y título
│   ├── map/
│   │   └── InterventionMap.tsx    # Mapa Leaflet principal
│   └── sidebar/
│       ├── Sidebar.tsx            # Contenedor de paneles laterales
│       ├── FilterPanel.tsx        # Filtros de intervenciones
│       ├── NearbyPanel.tsx        # Búsqueda por proximidad
│       ├── StatsPanel.tsx         # Estadísticas generales
│       └── AiChat.tsx             # Chat con Toroto IA
├── interfaces/
│   ├── intervention.ts            # Tipos de dominio
│   └── api.ts                     # Tipos de respuesta de la API
├── pages/
│   └── DashboardPage.tsx          # Página principal
├── services/
│   ├── apiService.ts              # Configuración Axios
│   └── interventionService.ts     # Llamadas a la API
├── stores/
│   ├── mapStore.ts                # Estado del mapa y filtros (Zustand)
│   └── aiStore.ts                 # Estado del chat IA (Zustand)
└── utils/
    └── mapUtils.ts                # GeoJSON parser, creación de marcadores
```

---

## Demo

| | URL |
|-|-----|
| Web App | https://toroto-web.vercel.app |
| API | https://toroto-api.vercel.app/toroto-api/docs |

---

## Licencia

Para efectos de evaluación. Todos los derechos reservados © 2026 Elis Arcia.

