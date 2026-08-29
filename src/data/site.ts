import { pick } from './images';

export const site = {
  name: 'Juan Esteban López',
  shortName: 'J. E. López',
  role: 'Estudiante de Arquitectura',
  university: 'Universidad Católica de Pereira',
  tagline: 'Portafolio académico',
  city: 'Pereira, Colombia',
  description:
    'Portafolio académico de Juan Esteban López, estudiante de Arquitectura de la Universidad Católica de Pereira. Ocho proyectos de taller: del manejo de la forma al tejido de ciudad.',
  email: 'juan8.lopez@ucp.edu.co',
  phone: '315 720 2037',
  phoneLink: '+573157202037',
  whatsapp: 'https://wa.me/573157202037',
  currentSemester: 'VIII',
};

/** Crédito de autoría del sitio. */
export const developer = {
  name: 'Nicolás Carreño Tascón',
  role: 'Diseño y desarrollo WEB',
  email: 'nicolasct0627@gmail.com',
  phone: '310 329 8402',
  whatsapp: 'https://wa.me/573103298402',
};

export const portrait = pick('inicio', '03');
export const desk = pick('inicio', '02');

/** Ficha de presentación — texto del portafolio original. */
export const presentation = [
  'Hola, mi nombre es Juan López, soy estudiante de Arquitectura en la Universidad Católica de Pereira. Estoy en busca de oportunidades para aplicar mis conocimientos académicos y, al mismo tiempo, fortalecerlos a través de la realización de mis prácticas profesionales.',
  'Mi objetivo es acercarme al modelado de información en construcción, además de adquirir experiencia y aprender más sobre el campo laboral. Me interesa especialmente el área de diseño y estoy dispuesto a aprender todo lo necesario para crecer profesionalmente.',
  'Soy una persona comprometida y estoy dispuesto a aportar al máximo en el ámbito de la construcción y el diseño.',
];

/** Perfil profesional — texto del portafolio original. */
export const profile = [
  'Actualmente curso el séptimo semestre de mi formación académica. Estoy interesado en realizar prácticas en una constructora, para desarrollar mis habilidades y adquirir experiencia práctica.',
  'He adquirido conocimientos en modelado 3D, diseño y elaboración de planos. Aún no he participado en proyectos profesionales donde aplicar lo aprendido en el aula, y es justamente la experiencia que estoy buscando.',
  'Poseo habilidades en modelado 3D, diseño y ambientación de planos y diagramación de láminas, y estoy continuamente buscando oportunidades para mejorar y aprender.',
  'Mis intereses profesionales incluyen conseguir conocimiento profesional de cara a la arquitectura y empezar a comprender cómo funciona el entorno laboral. Estoy ansioso por contribuir y aprender en un escenario profesional.',
];

export const skills = [
  { name: 'Modelado 3D', level: 'Avanzado' },
  { name: 'Diseño arquitectónico', level: 'Avanzado' },
  { name: 'Elaboración de planos', level: 'Avanzado' },
  { name: 'Ambientación de planos', level: 'Avanzado' },
  { name: 'Diagramación de láminas', level: 'Avanzado' },
  { name: 'Análisis urbano', level: 'Intermedio' },
  { name: 'Maquetería', level: 'Intermedio' },
  { name: 'BIM · Modelado de información', level: 'En formación' },
];

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B2' },
];

export const interests = [
  'Modelado de información para la construcción (BIM)',
  'Diseño arquitectónico y representación',
  'Prácticas profesionales en constructora',
  'Espacio público y tejido urbano',
];

export const stats = [
  { value: '08', label: 'Proyectos de taller' },
  { value: 'VIII', label: 'Semestre en curso' },
  { value: '03', label: 'Municipios intervenidos' },
  { value: 'B2', label: 'Nivel de inglés' },
];

export const marquee = [
  'Modelado 3D',
  'Diseño',
  'Planos técnicos',
  'Diagramación',
  'Maquetería',
  'Análisis urbano',
  'Espacio público',
  'BIM',
];
