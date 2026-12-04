export const origin = "https://www.martindicovsky.com.ar";

const whatsappPhone = "5491122528446";

export const whatsappMessages = {
  general:
    "Hola Martín, te escribo desde martindicovsky.com.ar. Quiero hacerte una consulta.",
  capacitaciones:
    "Hola Martín, te escribo desde la web. Quiero consultar por una capacitación para mi empresa.",
} as const;

export function whatsappUrl(message: string = whatsappMessages.general) {
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "Martín Dicovsky",
  role: "Coach para personas empáticas",
  claim:
    "Ayudo a personas empáticas a sanar su autoestima y construir relaciones sanas y auténticas en 90 días.",
  calendly: "https://calendly.com/coach-martindicovsky/45",
  claseGratuita: "https://guia.martindicovsky.com.ar/",
  spotify:
    "https://open.spotify.com/show/0TWe0P99qUISVhRZb7Ckyh?si=b20f5d4da8b34ac6",
  instagram: "https://www.instagram.com/coachmartin.ok/",
  tiktok: "https://www.tiktok.com/@coachmartin.ok",
  linkedin: "https://www.linkedin.com/in/martindicovsky",
  youtube: "https://www.youtube.com/@coachmartinok",
  whatsapp: whatsappUrl(),
  whatsappCapacitaciones: whatsappUrl(whatsappMessages.capacitaciones),
  whatsappLabel: "+54 9 11 2252-8446",
  email: "coach@martindicovsky.com.ar",
};

export const negocio = {
  nombre: "Martín Dicovsky",
  direccion: "Los Malvones 3953, B1669AAA Pilar, Provincia de Buenos Aires",
  calle: "Los Malvones 3953",
  localidad: "Pilar",
  provincia: "Provincia de Buenos Aires",
  codigoPostal: "B1669AAA",
  telefonoDisplay: "011 2252-8446",
  telefonoTel: "+541122528446",
  mapsUrl:
    "https://www.google.com/maps/place/Coach+Martin+Dicovsky/@-34.4292272,-58.7964666,17z/data=!3m1!4b1!4m6!3m5!1s0x8632f61b742dfb6b:0x5c28de952b9345bd!8m2!3d-34.4292272!4d-58.7938917!16s%2Fg%2F11zyp4t95s?entry=ttu&g_ep=EgoyMDI2MDkxMy4wIKXMDSoASAFQAw%3D%3D",
  geo: {
    region: "AR-B",
    placename: "Pilar, Buenos Aires",
    latitude: -34.4292272,
    longitude: -58.7938917,
  },
  horarios: [
    { dia: "Lunes", horario: "8:00 a.m. – 7:00 p.m." },
    { dia: "Martes", horario: "8:00 a.m. – 7:00 p.m." },
    { dia: "Miércoles", horario: "8:00 a.m. – 7:00 p.m." },
    { dia: "Jueves", horario: "8:00 a.m. – 7:00 p.m." },
    { dia: "Viernes", horario: "8:00 a.m. – 7:00 p.m." },
    { dia: "Sábado", horario: "Cerrado" },
    { dia: "Domingo", horario: "Cerrado" },
  ],
};

export const linkTitles = {
  home: "Inicio — Martín Dicovsky",
  coaching: "Método S.I.A.: coaching 1:1 de 90 días",
  capacitaciones: "Capacitaciones ejecutivas en Zona Norte y CABA",
  claseGratuita: "Clase gratuita para empáticos",
  sobreMi: "Sobre Martín Dicovsky",
  testimonios: "Testimonios de clientes del Método S.I.A.",
  podcast: "Podcast Protagonistas en Spotify",
  contacto: "Contacto con Martín Dicovsky",
  faq: "Preguntas frecuentes del coaching",
  calendly: "Agendar videollamada de admisión con Martín Dicovsky",
  whatsapp: "Escribir a Martín Dicovsky por WhatsApp",
  email: "Enviar email a Martín Dicovsky",
  maps: "Ver la ubicación de Martín Dicovsky en Google Maps",
  instagram: "Instagram de Martín Dicovsky",
  tiktok: "TikTok de Martín Dicovsky",
  linkedin: "LinkedIn de Martín Dicovsky",
  spotify: "Escuchar Protagonistas Podcast en Spotify",
  designer: "Sitio web de Patricio Baliña",
  joriki: "Joriki",
} as const;

export const nav = [
  { to: "/coach-para-empaticos", label: "Método S.I.A.", title: linkTitles.coaching },
  { to: "/capacitaciones", label: "Capacitaciones", title: linkTitles.capacitaciones },
  { to: "/clase-gratuita", label: "Clase gratuita", title: linkTitles.claseGratuita },
  { to: "/sobre-mi", label: "Sobre mí", title: linkTitles.sobreMi },
  { to: "/testimonios", label: "Testimonios", title: linkTitles.testimonios },
  { to: "/podcast", label: "Podcast", title: linkTitles.podcast },
  { to: "/contacto", label: "Contacto", title: linkTitles.contacto },
  {
    to: "https://joriki.martindicovsky.com.ar",
    label: "Joriki",
    title: linkTitles.joriki,
    external: true,
  },
] as const;

export const pasos = [
  {
    n: "01",
    title: "Evaluación y filtro",
    text: 'Agendamos una charla directa. No es una "llamada de regalo": en esta etapa vemos si realmente estás para comprometerte con tu cambio o si buscás que alguien te resuelva la vida. Si veo que el programa no es para vos, te lo voy a decir para evitar que ambos perdamos el tiempo. Mi compromiso es total a la hora de ayudarte, y espero lo mismo de vos.',
  },
  {
    n: "02",
    title: "Método S-I-A en acción",
    text: "Sin teoría barata ni frases motivacionales de instagram. Identificamos las verdaderas causas de que te postergues y dudes de vos, cortamos con la complacencia y desarmamos el miedo al rechazo. Ordenamos tu cabeza y tus hábitos.",
  },
  {
    n: "03",
    title: "Acción real y límites sostenidos",
    text: "Aprender herramientas y no aplicarlas es no aprenderlas. En esta etapa implementás los microhábitos, ponés los límites que venís esquivando y dejás de postergarte. Te desafío y acompaño semana a semana para que esa confianza que construimos no se caiga ante el primer conflicto.",
  },
];

export const paraQuien = [
  "Siempre estás para los demás, pero te dejás siempre para el final.",
  'Te cuesta decir "no" y después te sentís con culpa o te enojás con vos mismo/a.',
  "Evitás el conflicto a toda costa hasta que explotás o te alejás en silencio.",
  "Sostenés relaciones donde das todo y terminás recibiendo migajas.",
  "Elegís personas que al principio parecen ideales, pero terminan desgastándote y haciéndote dudar de vos.",
  "En tu trabajo sos muy responsable, pero en tus metas personales te postergás y procrastinás.",
];

export const noEsPara = [
  "Quien busca terapia clínica o tratamiento de salud mental.",
  "Quien quiere que otro le resuelva la vida sin poner acción propia.",
  "Quien busca una receta motivacional rápida en lugar de un proceso.",
];

export const testimonios = [
  {
    name: "Federico Fogel",
    quote:
      "Martín es, antes que nada, una gran persona, y además un gran profesional. Tuve el placer de que me acompañara en un proceso de coaching 1:1, donde me ayudó a destrabar desafíos que venía teniendo en el liderazgo de mi equipo. La experiencia fue tan buena que lo invitamos a trabajar conceptos de liderazgo e inteligencia emocional con el resto del equipo. Fue muy valioso para darles herramientas a todos los líderes y alinearnos en el tipo de liderazgo que queríamos para la organización. 100% recomendable.",
  },
  {
    name: "Facundo Guzzetti",
    quote:
      "Excelente profesional. Como empresario, muchas veces te encontrás tomando decisiones solo y tapado por el día a día; su acompañamiento te ordena la cabeza y te baja a tierra los objetivos. Lo que más destaco es el seguimiento real que hace: no te tira teoría suelta, sino que te ayuda a ejecutar, medir y sostener los cambios en el tiempo. Un antes y un después para mi negocio y mi forma de liderar. ¡Súper recomendable!",
  },
  {
    name: "Martín Sarmiento",
    quote:
      "Buscaba un coach ontológico y encontrar a Martín fue un gran acierto! Con un acompañamiento muy humano, me dio grandes herramientas para gestionar mejor mis hábitos y mi vida profesional.",
  },
  {
    name: "Ornella C. Grassi",
    quote:
      "Me sirvió mucho el coaching de Martín para poder desempeñarme mejor en el trabajo. Recomiendo, es un gran profesional.",
  },
  {
    name: "Marta Fernández",
    quote:
      "Mi nombre es Marta, vivo en El Calafate y hace años ya que conozco a Martín. Él es una persona excepcional, con una calidad humana enorme, comprometido, empático y con una capacidad increíble para generar confianza. Su vocación y el amor que pone en su trabajo hacen que acompañe cada proceso con una mirada humana, cercana y genuina. Le tengo un cariño y una estima enormes, porque incluso después de tantos años sigue acompañándome, sin esperar nada a cambio. Eso habla de la gran persona que es. Si estás buscando cambiar, crecer, superarte o alcanzar tus objetivos, Martín es el coach indicado. Lo recomiendo de corazón, tanto por su profesionalismo como por su calidad humana.",
  },
  {
    name: "Carla Costa",
    quote:
      "Hace tres años compartiendo un camino de aprendizaje y transformación. Un proceso en el que he crecido y en el que Martín me ha brindado herramientas para aprender a mirarme, valorarme, amarme y elegirme. Creo que invertir en nosotros es una de las mejores decisiones que podemos tomar. Por eso, recomiendo a Martín para acompañar en ese camino de crecimiento personal. Gracias, Martín, por acompañarme en este camino que seguimos construyendo. Porque siempre hay algo nuevo que aprender, descubrir y transformar. ¡Vamos por más!",
  },
  {
    name: "Micaela Bellati",
    quote:
      "¡Excelente acompañamiento en mi desarrollo personal! Me sentí muy escuchada, cómoda y con herramientas concretas que me motivaron muchísimo desde el primer día. Gracias :)",
  },
  {
    name: "Ingrid Boedo",
    quote:
      "Martín me ayudó en mi proceso personal con las herramientas que me brindó y con su acompañamiento continuo. Recomiendo la experiencia si te encuentras en el camino de conocimiento personal. ¡Gracias!",
  },
  {
    name: "Federico Marino",
    quote:
      "Quiero agradecerte Martín por acompañarme en un momento emocional y sentimental complicado. Tus herramientas y aportes me ayudaron mucho a atravesarlo con más calma y claridad. Valoro mucho tu apoyo y lo recomiendo con gratitud.",
  },
  {
    name: "Bautista Tassara",
    quote:
      "¡Muy buen profesional! Resolvimos algo que me estaba quitando paz mental en una sola sesión. Súper recomendado.",
  },
  {
    name: "Pablo Aban",
    quote:
      "¡Un genio Martín! Súper presente en el acompañamiento. ¡Recomendado!",
  },
  {
    name: "Judith Medina",
    quote:
      "Mis sesiones con martin me ayudaron a valorarme, fortalecerme, mejorar mi autoestima. Me llevo herramientas en cada sesión. Lectura agradable y sobre todo amor propio.",
  },
  {
    name: "Leandro Turco",
    quote:
      "La ayuda de Martín fue fundamental para que pudiera encontrar mi verdadero potencial y aprendiera a explotarlo, tanto en lo profesional como en lo personal. Soy hoy una mejor versión de mí mismo gracias a sus consejos, su visión, su capacidad de desafiar mis creencias limitantes y las herramientas que fue proporcionándome para cada reto que hubo que superar.",
  },
  {
    name: "Felicitas Tapia",
    quote:
      "Martin, ha sido netamente luz, en el momento q atravesaba. Con las herramientas q me dejó, me manejo cotidianamente y aunque todo lleva un proceso, entendí q había elegido bien a mi coach. A pesar q estoy muy bien, él siempre está presente, con un audio un mensaje, para saber cómo sigue mi existencia 🤗! Gracias por estar en mi vida Martín!!!!😊",
  },
  {
    name: "Antonio G. Manzano",
    quote:
      "La sesión con Martín fue muy natural. Hablamos de todo un poco, ya que en ese momento yo estaba concretando varios proyectos. Además, Martín es un profesional que te acompaña incluso fuera de la sesión. Lo recomiendo al 100%.",
  },
  {
    name: "Samira Reyes",
    quote:
      "Cuando estás atrapado en un problema, cambiar la situación parece imposible y es normal dudar antes de buscar ayuda. A mí me pasó, pero Martín desde el principio me generó una comodidad y confianza única. Vale cada peso y cada segundo del proceso. Con su guía aprendí a gestionar mis relaciones, a ver las cosas desde otra perspectiva y a frenar los pensamientos negativos. Gracias a esto, avancé en mi carrera, mejoré mis vínculos personales, y potencié mis hábitos diarios. Realmente marcó un antes y un después en mi vida. ¡Un camino de crecimiento que valió la pena cada segundo y en el que seguimos trabajando!",
  },
  {
    name: "Ariel Mataitis",
    quote:
      "Martín ha sido un necesario apoyo para la toma de decisiones claves en mi vida personal y profesional. Empático, sincero y con enorme capacidad de escucha activa, tiene la habilidad de conducirte a una profunda reflexión y análisis. No dudo en recomendarlo.",
  },
  {
    name: "Tom Elizalde",
    quote:
      "Mi experiencia con Martín ha sido y sigue siendo muy positiva. En los últimos 5 años me ha ayudado con mi desarrollo profesional, moldeando y conceptualizando mi liderazgo, la comunicación, a identificar sesgos y encontrar herramientas para lidiar con presiones, balance vida/trabajo y objetivos personales. Si estás buscando o necesitando un cambio, y no sabés por donde arrancar, llamalo.",
  },
  {
    name: "Patricio Balinia",
    quote:
      "Hacer un proceso de coaching 1 a 1 con Martín fue clave para mi día a día. Estaba mal organizado y me faltaba disciplina para sostener proyectos. Me ayudó a trabajar mis hábitos, ordenar prioridades y ganar muchísima confianza en mí mismo. Se nota su compromiso y profesionalismo!",
  },
  {
    name: "Yenny Silva",
    quote:
      "El método SIA fortaleció mi amor propio, me enseñó a poner límites con respeto y a dejar de conformarme con lo que no me hace bien. Fue una transformación profunda: reconocí mi valor y empecé a tomar decisiones más conscientes. Un antes y un después en mi vida. Gracias Martin 🙏",
  },
].map((item) => ({ ...item, rating: 5 as const }));

export const faqPrograma = [
  {
    q: "¿Cuánto dura el programa?",
    a: "Son 90 días de trabajo 1:1. En mi experiencia, cuando aplicás las herramientas con compromiso real, los resultados y las metas se alcanzan incluso antes de ese plazo. Trabajamos con sesiones individuales y seguimiento por WhatsApp entre encuentros para asegurar que nada te frene.",
  },
  {
    q: "¿Es online o presencial?",
    a: "Es 100% online vía videollamada. Podés hacer el proceso desde cualquier lugar, con total privacidad y flexibilidad de horarios para adaptarlo a tu rutina.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Saber un precio no te sirve de nada si no entendés qué vas a transformar ni cómo vamos a trabajar. En la primera charla evaluamos si el programa es para vos y te explico el valor de la inversión de forma transparente, junto con las opciones de financiación que mejor se adapten a tu situación.",
  },
  {
    q: "¿En qué se diferencia de la terapia tradicional?",
    a: "Muchas terapias se quedan analizando el pasado para entender el porqué de tus conductas. Acá no nos quedamos en la teoría: vamos a la acción. Te doy herramientas concretas para que aprendas a poner límites sin culpa, desarmes la complacencia y cambies tu forma de relacionarte con los demás.",
  },
];

export const faqHome = [
  ...faqPrograma,
  {
    q: "¿Quién es Martín Dicovsky y qué formación tiene?",
    a: "Soy Coach certificado y creador del Método S.I.A. Me formé como Certified Insight Coach (Life Coach) en The Insight Coaching Academy (programa acreditado por ACTO – Association of Coach Training Organizations) y como Coach Organizacional en la Universidad de San Andrés (UdeSA). Además, asistí al seminario internacional Unleash the Power Within (UPW) de Tony Robbins en Londres y fui incluido en los listados Top 15 Coaches in Buenos Aires de Influence Digest en 2022 y 2023. Combino esta formación con herramientas prácticas que primero apliqué en mi propia vida y hoy acompaño a implementar tanto en procesos 1:1 online como en capacitaciones ejecutivas para organizaciones.",
  },
];

export const faqGeneral = [
  ...faqHome,
  {
    q: "¿Cómo es la primera videollamada?",
    a: "Es una charla directa, sin venta agresiva. Me contás tu situación, te devuelvo una lectura honesta y, si tiene sentido, te explico cómo sería trabajar juntos con el Método S.I.A.",
  },
  {
    q: "¿Qué metodología usás?",
    a: "El Método S.I.A.: un trabajo orientado a la acción sobre autoestima, límites y vínculos, construido a partir de mi formación con referentes internacionales y de mi propio proceso.",
  },
  {
    q: "¿Lo que hablamos es confidencial?",
    a: "Sí. Todo lo que compartís en las sesiones es estrictamente confidencial.",
  },
];

export const faqCapacitaciones = [
  {
    q: "¿Para quiénes son las capacitaciones?",
    a: "Para empresas y pymes de Zona Norte y CABA, mandos medios y líderes, e instituciones u organizaciones que quieran mejorar comunicación, feedback, resolución de conflictos y liderazgo.",
  },
  {
    q: "¿Dónde se dictan?",
    a: "Son 100% presenciales, en formato in-company: vamos a tus oficinas. Zona Norte y CABA (Argentina).",
  },
  {
    q: "¿Qué duración tienen?",
    a: "La duración, la cantidad de encuentros, el tamaño del grupo y la inversión se definen después de un diagnóstico inicial donde me contás qué problema necesitan resolver.",
  },
  {
    q: "¿Es lo mismo que el coaching 1:1?",
    a: "No. El coaching 1:1 es el Método S.I.A., un proceso individual de 90 días y 100% online. Las capacitaciones son encuentros presenciales y grupales para organizaciones.",
  },
];

export const temarioCapacitaciones = [
  {
    t: "01. Comunicación clara: pedidos y acuerdos",
    d: "El 90% de los errores en una empresa ocurren porque alguien asumió algo en lugar de pedirlo claramente. Herramientas para dejar de suponer, hacer pedidos efectivos y generar acuerdos medibles.",
  },
  {
    t: "02. Feedbacks que funcionan",
    d: "Cómo corregir un mal desempeño sin destruir la motivación del empleado, y cómo reconocer el buen trabajo. El arte de dar y recibir feedback honesto sin que se vuelva personal.",
  },
  {
    t: "03. Resolución de conflictos y conversaciones difíciles",
    d: "Los problemas que se barren bajo la alfombra terminan explotando. Técnicas concretas para abordar roces en el equipo, negociar posturas y poner límites profesionales sin dañar el clima laboral.",
  },
  {
    t: "04. Estilos de liderazgo y gestión de equipos",
    d: "No existe un único modelo de líder. Cómo adaptar tu estilo a cada persona, liderando con empatía para cuidar el recurso humano, pero sin perder la firmeza, la dirección ni la exigencia.",
  },
];

export const beneficiosClase = [
  {
    t: "Entender por qué das demasiado",
    d: "El problema no es tu empatía ni que seas “demasiado buena”, sino que estás actuando desde una herida de rechazo o abandono. Vas a entender en profundidad por qué te pasa esto.",
  },
  {
    t: "El costo oculto de ser complaciente",
    d: "Vas a ver con claridad cómo la falta de límites te está arruinando sin que te des cuenta. Vas a entender que muchas veces el problema no es que tu jefe exija de más o tu pareja sea mala, sino el lugar de sumisión donde vos te estás poniendo. Te vas a dar cuenta de en qué situaciones te afecta realmente.",
  },
  {
    t: "Soluciones y pasos concretos",
    d: "No nos quedamos solo en la teoría. Te llevás herramientas exactas y pasos concretos para aplicar a partir de hoy mismo, cortar con el autosabotaje y empezar a sanar.",
  },
];
