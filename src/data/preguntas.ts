export type Pregunta = { q: string; a: string };
const s = (slug: string, t: string) => `<a href="/servicios/${slug}/">${t}</a>`;

export const PORTADA: Pregunta[] = [
  { q: '¿Atienden las 24 horas?', a: 'Sí. El servicio está disponible las 24 horas del día, los 365 días del año, incluidos los festivos.' },
  { q: '¿En cuánto tiempo llega el cerrajero?', a: 'En menos de 30 minutos en zonas metropolitanas. Una referencia clara de tu ubicación ayuda a cumplirlo.' },
  { q: '¿Cuánto cuesta un cerrajero a domicilio?', a: 'Depende del tipo de cerradura, del trabajo y de las piezas. El presupuesto es gratuito y el precio se acuerda contigo antes de empezar.' },
  { q: '¿Van a dañar mi puerta?', a: `La ${s('apertura-de-puertas', 'apertura de puertas')} empieza por técnicas que no dañan. Si hace falta cambiar una pieza, se te avisa antes.` },
  { q: '¿Qué pasa si no logran abrir?', a: 'Si no te abrimos, no pagas la apertura.' },
  { q: '¿Qué necesito tener a la mano?', a: 'Una identificación y algo que acredite que vives, trabajas o tienes autorización en el lugar. Para un auto, la tarjeta de circulación.' },
  { q: '¿Atienden condominios y empresas?', a: `Sí: hogares, condominios y empresas, con ${s('cambio-de-cerraduras', 'cambio de cerraduras')} y sistemas de control de acceso.` },
  { q: '¿Entregan garantía?', a: 'Sí, por escrito en todos los trabajos. Guárdala junto con tu comprobante.' },
];

export const CONTACTO: Pregunta[] = [
  { q: '¿Qué digo al llamar por una emergencia?', a: 'Tu ubicación, qué está cerrado y si hay alguien adentro. Con eso basta para empezar.' },
  { q: '¿Puedo llamar solo para pedir precio?', a: 'Sí. Describe la cerradura y el trabajo; el precio final se confirma al revisarla.' },
  { q: '¿Qué ubicación conviene dar?', a: 'Calle, número, colonia y una referencia visible. En un edificio, también torre, piso y cómo entrar.' },
  { q: '¿Cuándo debo llamar primero al 911?', a: 'Si hay una persona en riesgo, un incendio, un robo en curso o alguien encerrado que necesita ayuda médica.' },
  { q: '¿Sirve mandar una foto de la cerradura?', a: 'Sí. Toma una de frente y otra del canto de la puerta, si está abierta.' },
  { q: '¿Atienden una cita programada?', a: `Sí. Un ${s('cambio-de-cerraduras', 'cambio de cerradura')} o una instalación se pueden planear con día y hora.` },
  { q: '¿Cómo sé que el cerrajero que llegó es el correcto?', a: 'Pide su nombre al llamar, confirma el precio acordado y no dejes pasar a quien no pueda decirte qué trabajo pediste.' },
  { q: '¿Qué reviso antes de que se vaya?', a: 'Prueba la llave varias veces, cuenta las copias y pide tu garantía por escrito.' },
];
