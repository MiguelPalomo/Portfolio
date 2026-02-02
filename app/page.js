import PortfolioClient from "./PortfolioClient";

export const metadata = {
  title: "Miguel | Portfolio",
  description: "Showcasing my latest work and projects.",
};

const projects = [
  {
    id: 3,
    name: "TuCita",
    description: "Plataforma B2B2C integral de gestión de reservas y SaaS empresarial. Combina un marketplace en tiempo real con herramientas avanzadas para la administración de negocios premium.",
    features: [
      "Reserva Segura: Bloqueo temporal y protección anti 'No-Show' con cobros automáticos vía Stripe.",
      "Gestión de Equipos: Agendas independientes, delegación de acceso y control de recursos humanos.",
      "Marketplace Inteligente: Geolocalización, listas de espera automatizadas y descubrimiento visual.",
      "Configuración Granular: Servicios con modificadores, excepciones de horario y niveles de suscripción."
    ],
    stack: ["React Native", "Expo", "Django", "Python", "PostgreSQL", "Docker", "Stripe", "Cloudinary"],
    images: ["/tuCita/tuCita3.jpeg", "/tuCita/tuCita2.jpeg", "/tuCita/tuCita1.jpeg"],
  },
  {
    id: 1,
    name: "Pixel Heads",
    description: "Juego de mesa social y digital estilo 'Charadas' o 'Heads Up!'. Diseñado para animar reuniones con amigos y familia, gestionando reglas, tiempos y puntuaciones automáticamente.",
    features: [
      "Modos de Juego: Competitivo por equipos (hasta 4) o Individual (Todos contra todos).",
      "Organización Inteligente: Gestión de jugadores, creación de equipos aleatorios y guardado de amigos.",
      "Contenido Personalizable: Colecciones predefinidas y editor para crear tus propios packs de palabras.",
      "Mecánicas de Juego: Cronómetro tenso, sistema de 'Pasar/Acertar' y prevención de repeticiones.",
      "Multilingüe: Soporte para Español, Inglés, Francés, adaptando el contenido."
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "AsyncStorage"], // Inferred stack based on user profile
    images: [
      "/pixelheads/ConfigGame.jpeg",
      "/pixelheads/EndGame.jpeg",
      "/pixelheads/GuessWord.jpeg",
      "/pixelheads/TeamSetUp.jpeg",
      "/pixelheads/TurnGame.jpeg",
      "/pixelheads/Features.png",
    ],
  },
  {
    id: 2,
    name: "Lock In",
    description: "Aplicación móvil integral de Gestión Personal y Fitness. Combina la organización de tareas diarias con un seguimiento exhaustivo de salud (entrenamientos, nutrición, agua, peso).",
    features: [
      "Gestión de Rutinas: Tareas diarias, mensuales o puntuales con reinicio automático.",
      "Módulo de Nutrición: Registro de comidas, calculadora de macros y base de datos de alimentos.",
      "Entrenamientos Inteligentes: Generador de rutinas personalizado y modo entrenamiento en tiempo real.",
      "Seguimiento de Salud: Trackers integrados de agua, peso y pasos (podómetro)."
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "AsyncStorage", "Reanimated", "Jest"],
    images: [
      "/lockIn/Screenshot_20260202_131557.png",
      "/lockIn/Screenshot_20260202_131607.png",
      "/lockIn/Screenshot_20260202_131638.png",
      "/lockIn/Screenshot_20260202_131751.png",
      "/lockIn/Screenshot_20260202_131826.png",
      "/lockIn/Screenshot_20260202_131925.png",
      "/lockIn/Screenshot_20260202_131932.png",
      "/lockIn/Screenshot_20260202_131947.png"
    ],
  },
];

export default function Home() {
  return <PortfolioClient projects={projects} />;
}
