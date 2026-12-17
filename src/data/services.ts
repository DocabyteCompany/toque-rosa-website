// Catálogo de servicios de Toque Rosa.
// Fuente: cuestionario de actualización de la clienta (dic 2026) y su hoja de confirmación.
// Precios en cabina; a domicilio el costo varía y se informa antes de confirmar.

export type Lang = 'es' | 'en';
export type Localized = { es: string; en: string };
export type ServiceCategory = 'massage' | 'facial' | 'body' | 'nursing';

export interface Service {
  id: string;
  category: ServiceCategory;
  name: Localized;
  /** Precio en MXN. Si es null, se muestra priceLabel. */
  price: number | null;
  /** Texto de precio cuando no es un número fijo ("Desde $500 por zona"). */
  priceLabel?: Localized;
  duration: Localized;
  image?: string;
  description: Localized;
  includes?: { es: string[]; en: string[] };
  benefits: { es: string[]; en: string[] };
  featured?: boolean;
}

export const WHATSAPP_NUMBER = '525549186534';
export const PHONE_DISPLAY = '+52 55 4918 6534';

export const categories: { id: ServiceCategory; name: Localized }[] = [
  { id: 'massage', name: { es: 'Masajes terapéuticos y relajantes', en: 'Therapeutic & relaxing massages' } },
  { id: 'facial', name: { es: 'Tratamientos faciales', en: 'Facial treatments' } },
  { id: 'body', name: { es: 'Tratamientos corporales', en: 'Body treatments' } },
  { id: 'nursing', name: { es: 'Servicios de enfermería', en: 'Nursing services' } },
];

export const services: Service[] = [
  // ── Masajes terapéuticos y relajantes ──────────────────────────────
  {
    id: 'relajante',
    category: 'massage',
    name: { es: 'Masaje relajante', en: 'Relaxing massage' },
    price: 500,
    duration: { es: '45 min', en: '45 min' },
    image: '/imgs/harmony.webp',
    description: {
      es: 'Maniobras manuales suaves con aceite o crema en las zonas que acordemos. Ideal si vives con estrés o cansancio cotidiano.',
      en: 'Gentle manual strokes with oil or cream on the areas we agree on. Ideal for everyday stress and tiredness.',
    },
    benefits: {
      es: ['Relajación profunda', 'Alivio de la tensión percibida'],
      en: ['Deep relaxation', 'Relief from perceived tension'],
    },
  },
  {
    id: 'descontracturante',
    category: 'massage',
    name: { es: 'Masaje descontracturante', en: 'Deep tissue massage' },
    price: 550,
    duration: { es: '60 min', en: '60 min' },
    image: '/imgs/miofascial.webp',
    description: {
      es: 'Trabajo manual localizado en cuello, hombros y espalda, con presión adaptada a ti. Para tensión por posturas o esfuerzo.',
      en: 'Focused manual work on neck, shoulders and back, with pressure adapted to you. For tension from posture or effort.',
    },
    benefits: {
      es: ['Alivia rigidez y tensión muscular', 'Presión ajustada a tu tolerancia'],
      en: ['Eases stiffness and muscle tension', 'Pressure adjusted to your comfort'],
    },
  },
  {
    id: 'mixto',
    category: 'massage',
    name: { es: 'Masaje mixto', en: 'Combined massage' },
    price: 600,
    duration: { es: '60 min', en: '60 min' },
    image: '/imgs/mixto.webp',
    description: {
      es: 'Combinación de maniobras relajantes y descontracturantes, para quien busca descanso y trabajo muscular en la misma sesión.',
      en: 'A blend of relaxing and deep tissue techniques, for when you want rest and muscle work in the same session.',
    },
    benefits: {
      es: ['Bienestar general', 'Menos tensión localizada'],
      en: ['Overall well-being', 'Less localized tension'],
    },
  },
  {
    id: 'corporal-completo',
    category: 'massage',
    name: { es: 'Masaje corporal completo', en: 'Full body massage' },
    price: 700,
    duration: { es: '90 min', en: '90 min' },
    image: '/imgs/drenage_linfatico.webp',
    description: {
      es: 'Una sesión prolongada de espalda, cuello, brazos, piernas y pies, según tus preferencias.',
      en: 'A longer session covering back, neck, arms, legs and feet, as you prefer.',
    },
    benefits: {
      es: ['Relajación integral', 'Menor sensación de fatiga'],
      en: ['Whole-body relaxation', 'Less feeling of fatigue'],
    },
  },
  {
    id: 'descarga-muscular',
    category: 'massage',
    name: { es: 'Masaje de descarga muscular', en: 'Muscle recovery massage' },
    price: 600,
    duration: { es: '80 min', en: '80 min' },
    image: '/imgs/masage-deportivo.webp',
    description: {
      es: 'Masaje dirigido a los grupos musculares que usas al hacer ejercicio. Para personas físicamente activas.',
      en: 'Massage aimed at the muscle groups you use when you exercise. For physically active people.',
    },
    benefits: {
      es: ['Reduce la tensión y fatiga muscular', 'Intensidad adaptada a tus músculos'],
      en: ['Reduces muscle tension and fatigue', 'Intensity adapted to your muscles'],
    },
  },
  {
    id: 'piernas-cansadas',
    category: 'massage',
    name: { es: 'Masaje para piernas cansadas', en: 'Tired legs massage' },
    price: 450,
    duration: { es: '90 min', en: '90 min' },
    image: '/imgs/package-3.webp',
    description: {
      es: 'Técnicas suaves en piernas y pies. Para quien pasa mucho tiempo de pie o sentado.',
      en: 'Gentle techniques on legs and feet. For people who spend long hours standing or sitting.',
    },
    benefits: {
      es: ['Descanso para tus piernas', 'Alivio de la sensación de pesadez'],
      en: ['Rest for your legs', 'Relief from the feeling of heaviness'],
    },
  },
  {
    id: 'infantil',
    image: '/imgs/servicios/infantil.webp',
    category: 'massage',
    name: { es: 'Masaje infantil', en: "Children's massage" },
    price: 350,
    duration: { es: '40 min', en: '40 min' },
    description: {
      es: 'Masaje suave con técnicas y productos adaptados a la piel infantil. De 5 a 12 años, con mamá, papá o tutor presente toda la sesión.',
      en: "Gentle massage with techniques and products suited to children's skin. Ages 5 to 12, with a parent or guardian present the whole session.",
    },
    benefits: {
      es: ['Relajación y bienestar corporal', 'Conciencia corporal y conexión emocional'],
      en: ['Relaxation and body well-being', 'Body awareness and emotional connection'],
    },
  },

  // ── Tratamientos faciales ──────────────────────────────────────────
  {
    id: 'facial-toque-rosa',
    image: '/imgs/servicios/facial-toque-rosa.webp',
    category: 'facial',
    featured: true,
    name: { es: 'Facial Toque Rosa', en: 'Toque Rosa Facial' },
    price: 1000,
    duration: { es: '90 min', en: '90 min' },
    description: {
      es: 'Nuestro tratamiento distintivo: un cuidado facial integral para piel opaca, deshidratada o con primeras líneas de expresión. Cada paso se adapta según tu valoración.',
      en: 'Our signature treatment: complete facial care for dull or dehydrated skin, or first expression lines. Every step is adapted after your assessment.',
    },
    includes: {
      es: ['Limpieza profunda', 'Exfoliación', 'Ampolleta de colágeno', 'Mascarilla de algas marinas', 'Ultrasonido facial', 'Radiofrecuencia', 'Terapia LED', 'Hidratación y protector solar'],
      en: ['Deep cleansing', 'Exfoliation', 'Collagen ampoule', 'Seaweed mask', 'Facial ultrasound', 'Radiofrequency', 'LED therapy', 'Hydration and sunscreen'],
    },
    benefits: {
      es: ['Piel más hidratada, suave y luminosa', 'Mejora gradual en la apariencia de firmeza'],
      en: ['More hydrated, softer, brighter skin', 'Gradual improvement in the look of firmness'],
    },
  },
  {
    id: 'facial-limpieza-profunda',
    image: '/imgs/servicios/facial-limpieza-profunda.webp',
    category: 'facial',
    name: { es: 'Limpieza facial profunda', en: 'Deep cleansing facial' },
    price: 550,
    duration: { es: '60–75 min', en: '60–75 min' },
    description: {
      es: 'Valoración, limpieza, exfoliación según tu tipo de piel, extracción de comedones cuando conviene, mascarilla, hidratación y protector solar.',
      en: 'Assessment, cleansing, exfoliation for your skin type, blackhead extraction when appropriate, mask, hydration and sunscreen.',
    },
    benefits: {
      es: ['Retira impurezas y células muertas', 'Piel más suave'],
      en: ['Removes impurities and dead cells', 'Smoother skin'],
    },
  },
  {
    id: 'facial-acne',
    image: '/imgs/servicios/facial-acne.webp',
    category: 'facial',
    name: { es: 'Facial para piel con tendencia al acné', en: 'Facial for acne-prone skin' },
    price: 600,
    duration: { es: '60–75 min', en: '60–75 min' },
    description: {
      es: 'Limpieza suave, exfoliación si tu piel la tolera, mascarilla adecuada, hidratación no comedogénica y protector solar. Complementa, no sustituye, al dermatólogo.',
      en: "Gentle cleansing, exfoliation if your skin tolerates it, a suitable mask, non-comedogenic hydration and sunscreen. It complements, not replaces, your dermatologist's care.",
    },
    benefits: {
      es: ['Retira exceso de grasa e impurezas', 'Mejora la textura de la piel'],
      en: ['Removes excess oil and impurities', 'Improves skin texture'],
    },
  },
  {
    id: 'facial-hidratante',
    image: '/imgs/servicios/facial-hidratante.webp',
    category: 'facial',
    name: { es: 'Facial hidratante', en: 'Hydrating facial' },
    price: 600,
    duration: { es: '50–60 min', en: '50–60 min' },
    description: {
      es: 'Limpieza suave, sérum y mascarilla hidratantes, crema y protector solar. Para piel seca, deshidratada u opaca.',
      en: 'Gentle cleansing, hydrating serum and mask, moisturizer and sunscreen. For dry, dehydrated or dull skin.',
    },
    benefits: {
      es: ['Más hidratación y suavidad', 'Menos sensación de tirantez'],
      en: ['More hydration and softness', 'Less tightness'],
    },
  },
  {
    id: 'facial-despigmentante',
    image: '/imgs/servicios/facial-despigmentante.webp',
    category: 'facial',
    name: { es: 'Facial despigmentante', en: 'Brightening facial' },
    price: 600,
    duration: { es: '60 min', en: '60 min' },
    description: {
      es: 'Limpieza suave, exfoliación si tu piel es apta, cosméticos para tono desigual, mascarilla, hidratación y protector solar.',
      en: 'Gentle cleansing, exfoliation if your skin is suitable, products for uneven tone, mask, hydration and sunscreen.',
    },
    benefits: {
      es: ['Más luminosidad', 'Mejor apariencia del tono desigual'],
      en: ['More radiance', 'More even-looking skin tone'],
    },
  },
  {
    id: 'facial-antiedad',
    image: '/imgs/servicios/facial-antiedad.webp',
    category: 'facial',
    name: { es: 'Facial antiedad', en: 'Anti-aging facial' },
    price: 800,
    duration: { es: '60–75 min', en: '60–75 min' },
    description: {
      es: 'Limpieza suave, exfoliación según tolerancia, sérum hidratante o antioxidante, masaje facial, mascarilla, crema y protector solar.',
      en: 'Gentle cleansing, exfoliation as tolerated, hydrating or antioxidant serum, facial massage, mask, moisturizer and sunscreen.',
    },
    benefits: {
      es: ['Piel más hidratada y luminosa', 'Atenúa líneas finas por deshidratación'],
      en: ['More hydrated, radiant skin', 'Softens fine lines from dehydration'],
    },
  },

  // ── Tratamientos corporales ────────────────────────────────────────
  {
    id: 'body-sculpt-cold',
    category: 'body',
    name: { es: 'Body Sculpt & Cold', en: 'Body Sculpt & Cold' },
    price: null,
    priceLabel: { es: 'Desde $500 por zona', en: 'From $500 per area' },
    duration: { es: '60–90 min', en: '60–90 min' },
    image: '/imgs/package-4.webp',
    description: {
      es: 'Tratamiento personalizado que combina radiofrecuencia corporal, masaje reductivo y moldeador, vendas frías y envoltura corporal. Zonas: abdomen, espalda, brazos, piernas, muslos, caderas y glúteos. Requiere valoración.',
      en: 'A personalized treatment combining body radiofrequency, sculpting massage, cold wraps and body wrap. Areas: abdomen, back, arms, legs, thighs, hips and glutes. Assessment required.',
    },
    benefits: {
      es: ['Sensación de frescura y relajación', 'Mejora temporal en la apariencia de la zona'],
      en: ['Fresh, relaxing feeling', 'Temporary improvement in how the area looks'],
    },
  },
  {
    id: 'gimnasia-pasiva',
    category: 'body',
    name: { es: 'Gimnasia pasiva', en: 'Passive gymnastics (EMS)' },
    price: 500,
    duration: { es: '45 min', en: '45 min' },
    image: '/imgs/gimnasia_pasiva.webp',
    description: {
      es: 'Electroestimulación muscular para complementar tu ejercicio y tu cuidado corporal. No sustituye la actividad física.',
      en: 'Electrical muscle stimulation to complement your exercise and body care. It does not replace physical activity.',
    },
    benefits: {
      es: ['Favorece la activación muscular', 'Trabaja grupos musculares específicos'],
      en: ['Supports muscle activation', 'Targets specific muscle groups'],
    },
  },
  {
    id: 'presoterapia',
    category: 'body',
    name: { es: 'Presoterapia', en: 'Pressotherapy' },
    price: 500,
    duration: { es: '50 min', en: '50 min' },
    image: '/imgs/presoterapia.webp',
    description: {
      es: 'Botas de compresión neumática con revisión inicial, ajuste del programa y supervisión durante toda la sesión.',
      en: 'Pneumatic compression boots with an initial check, a tailored program and supervision throughout the session.',
    },
    benefits: {
      es: ['Favorece el retorno venoso y linfático', 'Menos sensación de piernas pesadas'],
      en: ['Supports venous and lymphatic return', 'Less feeling of heavy legs'],
    },
  },

  // ── Servicios de enfermería ────────────────────────────────────────
  {
    id: 'enfermeria',
    image: '/imgs/servicios/enfermeria.webp',
    category: 'nursing',
    name: { es: 'Servicios de enfermería', en: 'Nursing services' },
    price: null,
    priceLabel: { es: 'Precio según el servicio', en: 'Price depends on the service' },
    duration: { es: 'Variable', en: 'Varies' },
    description: {
      es: 'Aplicación de inyecciones, curaciones, canalización intravenosa y administración de tratamientos bajo indicación médica.',
      en: 'Injections, wound care, IV line placement and administration of treatments prescribed by a doctor.',
    },
    benefits: {
      es: ['Siempre bajo indicación médica', 'En cabina o a domicilio'],
      en: ['Always under medical prescription', 'In clinic or at home'],
    },
  },
];

export const featuredService = services.find((s) => s.featured)!;

export function priceText(service: Service, lang: Lang): string {
  if (service.price == null) return service.priceLabel?.[lang] ?? '';
  return `$${service.price.toLocaleString('es-MX')}`;
}

export function whatsappUrl(lang: Lang, serviceName?: string): string {
  const text =
    lang === 'es'
      ? `Hola, quiero agendar una cita 🌸\n\nNombre:\nServicio que me interesa: ${serviceName ?? ''}\nDía y hora de preferencia:\n¿En cabina o a domicilio?`
      : `Hi, I'd like to book an appointment 🌸\n\nName:\nService I'm interested in: ${serviceName ?? ''}\nPreferred day and time:\nIn clinic or at home?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
