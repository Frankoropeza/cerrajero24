import type { NombreFoto } from './fotos';
import type { Pregunta } from './preguntas';

export type Servicio = {
  slug: string; nombre: string; ancla: string; texto: string; foto: NombreFoto; foto2: NombreFoto;
  titulo: string; descripcion: string; h1: string; entrada: string;
  secciones: { h: string; p: string[]; li?: string[] }[];
  tabla: { titulo: string; cab: [string, string, string]; filas: [string, string, string][] };
  pasos: { t: string; d: string }[];
  faq: Pregunta[];
};
export const ruta = (s: { slug: string }) => `/servicios/${s.slug}/`;
const a = (slug: string, t: string) => `<a href="/servicios/${slug}/">${t}</a>`;

export const SERVICIOS: Servicio[] = [
  {
    slug: 'apertura-de-puertas', nombre: 'Apertura de puertas', ancla: 'Apertura de puertas sin daños',
    texto: 'Abrimos tu puerta sin daños en menos de 30 minutos. Técnicas no destructivas para todo tipo de cerraduras.',
    foto: 'puerta-abierta-entrega-de-llaves', foto2: 'revision-de-cerradura-linterna',
    titulo: 'Cerrajero para abrir puertas de casa y oficina',
    descripcion: 'Apertura de puertas de casa, departamento y oficina las 24 horas: qué revisar antes de llamar, cómo se abre sin dañar y cuándo conviene cambiar el cilindro.',
    h1: 'Apertura de puertas de casa, departamento y oficina',
    entrada: 'Te quedaste afuera, la llave se rompió o la chapa dejó de girar. Primero se intenta abrir por el mecanismo, para conservar la puerta y, si se puede, también la cerradura.',
    secciones: [
      { h: 'Qué cambia entre una puerta cerrada y una con llave', p: ['Si la puerta solo se cerró de golpe, la detiene el resbalón, la pieza inclinada que entra sola en el marco. Suele ser la apertura más sencilla. Si además le diste vuelta a la llave, los pernos están dentro del marco y hay que trabajar el cilindro.', 'Por eso, al llamar, lo primero que ayuda es decir si la cerraste con llave o solo la jalaste.'] },
      { h: 'Qué tener a la mano', p: ['Abrir una puerta ajena es un problema serio, así que es normal que te pidan demostrar que vives o trabajas ahí.'], li: ['Una identificación. Si se quedó adentro, puedes mostrarla en cuanto se abra la puerta.', 'Un recibo, contrato o el apoyo de un vecino o del administrador.', 'El tipo de puerta: madera, metal, multipunto o reja con candado.', 'Una foto de la cerradura, si puedes tomarla.'] },
      { h: 'Qué no conviene hacer mientras esperas', p: ['No metas alambres, cuchillos ni pegamento en el cilindro, y no fuerces una llave atorada: si se rompe adentro, el trabajo se complica. Si hay una persona menor de edad o alguien que necesita ayuda médica del otro lado, llama primero al 911.'] },
    ],
    tabla: { titulo: 'Situaciones comunes y qué se revisa', cab: ['Situación', 'Qué se revisa', 'Qué puede seguir'], filas: [
      ['Puerta cerrada de golpe', 'Resbalón y espacio del marco', 'Normalmente se conserva la cerradura'],
      ['Puerta con doble vuelta', 'Tipo de cilindro', 'Se conserva o se cambia el cilindro'],
      ['Llave rota adentro', 'Profundidad del pedazo', 'Extracción y copia de la llave'],
      ['Llave que gira sin abrir', 'Leva y mecanismo', 'Reparación o cambio de cerradura'],
    ] },
    pasos: [
      { t: 'Cuéntanos qué pasó', d: 'Di si la puerta tiene llave, de qué material es y si hay otra entrada.' },
      { t: 'Precio antes de empezar', d: 'Al revisar la cerradura se define el trabajo y se acuerda el precio.' },
      { t: 'Apertura por el mecanismo', d: 'Se empieza por la técnica que no daña. Si no es posible, se te explica antes de tocar el cilindro.' },
      { t: 'Prueba con la puerta abierta', d: 'Se prueba la llave varias veces antes de volver a cerrar.' },
    ],
    faq: [
      { q: '¿Pueden abrir mi puerta sin romper la chapa?', a: 'En muchos casos sí, sobre todo si la puerta solo se cerró de golpe. Cuando la cerradura está dañada puede ser necesario cambiar el cilindro, y se te avisa antes de hacerlo.' },
      { q: '¿Cuánto tardan en llegar?', a: 'El tiempo depende de tu zona y del tránsito: pide un estimado al llamar. Da una referencia clara de tu calle para que te encuentren más rápido.' },
      { q: '¿Atienden de madrugada y en días festivos?', a: 'Sí. El servicio funciona las 24 horas, los 365 días del año.' },
      { q: '¿Qué pasa si mi identificación está adentro?', a: 'Dilo al llamar. Puedes mostrarla cuando se abra la puerta o apoyarte en un vecino o en el administrador del edificio.' },
      { q: '¿Hay que cambiar la cerradura después de abrir?', a: `Solo si quedó dañada o si perdiste las llaves en la calle. En ese caso conviene un ${a('cambio-de-cerraduras', 'cambio de cerradura o cilindro')}.` },
      { q: '¿Sacan una llave rota de la cerradura?', a: 'Sí, es un trabajo común. Guarda la otra parte de la llave: sirve para sacar la copia.' },
      { q: '¿Abren puertas de oficinas y locales?', a: 'Sí. Conviene que esté presente quien administra el lugar o alguien con autorización del negocio.' },
      { q: '¿Qué hago si un niño se quedó encerrado?', a: 'Llama al 911 primero si hay algún riesgo. Habla con el niño con calma y pídele que se aleje de la puerta.' },
    ],
  },
  {
    slug: 'cambio-de-cerraduras', nombre: 'Cambio de cerraduras', ancla: 'Cambio de cerraduras de alta seguridad',
    texto: 'Instalación de cerraduras de alta seguridad. Cilindros antibumping y antiextracción de las mejores marcas.',
    foto: 'cambio-de-cerraduras-instalacion', foto2: 'cilindros-y-llaves-mesa-de-trabajo',
    titulo: 'Cambio de cerraduras y chapas de puerta a domicilio',
    descripcion: 'Cambio de cerraduras y cilindros en casa u oficina: cuándo basta con el cilindro, qué es antibumping y qué medir antes de elegir tu cerradura nueva.',
    h1: 'Cambio de cerraduras y cilindros de seguridad',
    entrada: 'Perdiste las llaves, te acabas de mudar o la chapa ya falla. A veces basta con cambiar el cilindro; otras conviene poner una cerradura completa. Aquí ves la diferencia.',
    secciones: [
      { h: 'Cilindro, combinación o cerradura completa', p: ['El cilindro es la pieza donde entra la llave. Si el resto de la cerradura funciona, cambiar solo esa pieza deja sin efecto las llaves anteriores y toca menos la puerta. En algunos modelos también se puede cambiar la combinación interna y conservar el cuerpo.', 'La cerradura completa se cambia cuando el mecanismo está gastado, la puerta se cerró mal durante años o quieres pasar a un modelo con más puntos de cierre.'] },
      { h: 'Qué significa antibumping y antiextracción', p: ['El bumping es abrir golpeando una llave preparada; un cilindro antibumping lleva pernos que lo dificultan. La extracción es arrancar el cilindro con pinzas; los modelos antiextracción se rompen por un punto previsto y dejan protegida la parte interna. Ninguna cerradura es invulnerable: lo que hacen es pedir más tiempo, más ruido y más herramienta.'] },
      { h: 'Qué medir antes de elegir', p: ['Una cerradura nueva que no coincide con la puerta obliga a hacer más perforaciones.'], li: ['Grosor de la puerta y material.', 'Distancia del canto al centro del cilindro.', 'Largo del cilindro por cada lado: no debe sobresalir de la placa.', 'Lado hacia el que abre la puerta.'] },
    ],
    tabla: { titulo: 'Qué cambiar según tu caso', cab: ['Tu caso', 'Opción que se revisa primero', 'Por qué'], filas: [
      ['Perdiste las llaves', 'Cambio de cilindro', 'Las llaves anteriores dejan de servir'],
      ['Te acabas de mudar', 'Cambio de cilindro o combinación', 'No sabes cuántas copias existen'],
      ['La llave se atora', 'Limpieza y revisión', 'Puede ser desgaste o suciedad'],
      ['Intentaron forzarla', 'Cerradura completa', 'El daño interno no siempre se ve'],
    ] },
    pasos: [
      { t: 'Revisión de la puerta', d: 'Se mide el grosor, el canto y el estado del marco.' },
      { t: 'Elección de la cerradura', d: 'Comparas opciones según el uso, el nivel de seguridad y el precio acordado.' },
      { t: 'Instalación y ajuste', d: 'Se monta la pieza y se alinea la contra para que cierre sin empujar.' },
      { t: 'Entrega de llaves', d: 'Pruebas cada llave por dentro y por fuera, con la puerta abierta y cerrada.' },
    ],
    faq: [
      { q: '¿Es mejor cambiar la cerradura o solo el cilindro?', a: 'Si el mecanismo funciona bien, el cilindro basta. Si está gastado o lo forzaron, conviene la cerradura completa.' },
      { q: '¿Cuándo debo cambiar la chapa de mi casa?', a: 'Al mudarte, al perder un juego de llaves, después de un intento de robo o cuando la llave ya no gira con suavidad.' },
      { q: '¿Con qué marcas trabajan?', a: 'Entre otras, con Mul-T-Lock, EVVA, Keso y Mottura. La disponibilidad del modelo se confirma al cotizar.' },
      { q: '¿Una cerradura de alta seguridad queda en cualquier puerta?', a: 'No siempre. Una puerta hueca o un marco débil limita lo que aporta la cerradura; por eso se revisan juntos.' },
      { q: '¿Se dañará mi puerta con el cambio?', a: 'Un cilindro del mismo tamaño entra en el hueco que ya existe. Una cerradura distinta puede necesitar nuevas perforaciones, y se te dice antes.' },
      { q: '¿Cuántas llaves me entregan?', a: 'Depende del modelo. Cuenta las llaves al recibirlas y guarda la tarjeta de propiedad si tu cerradura la incluye.' },
      { q: '¿Pueden usar la misma llave en varias puertas?', a: 'Sí, si los cilindros son compatibles se pueden igualar. Dilo desde la cotización para elegir las piezas correctas.' },
      { q: '¿El trabajo tiene garantía?', a: `Sí, se entrega por escrito. Si necesitas más copias, revisa el ${a('duplicado-de-llaves', 'duplicado de llaves de seguridad')}.` },
    ],
  },
  {
    slug: 'apertura-de-autos', nombre: 'Apertura de autos', ancla: 'Apertura de autos con llaves adentro',
    texto: '¿Dejaste las llaves dentro del auto? Abrimos cualquier vehículo sin dañar la cerradura ni la carrocería.',
    foto: 'apertura-de-autos-cerrajero', foto2: 'llamar-cerrajero-celular-llaves',
    titulo: 'Cerrajero automotriz: abrir auto con las llaves adentro',
    descripcion: 'Apertura de autos con las llaves adentro, las 24 horas: qué datos dar al llamar, cómo se abre sin rayar la pintura y qué documentos tener a la mano.',
    h1: 'Apertura de autos con las llaves adentro',
    entrada: 'Se cerró el auto con las llaves en el asiento o en la cajuela. Con cuñas y varillas se abre un espacio pequeño para llegar al seguro sin romper vidrios.',
    secciones: [
      { h: 'Qué decir cuando llames', p: ['Cada auto cierra distinto. Con estos datos el cerrajero sabe qué herramienta llevar.'], li: ['Marca, modelo y año.', 'Dónde quedaron las llaves: cabina, cajuela o perdidas.', 'Tu ubicación, con nivel y zona si es un estacionamiento.', 'Si el auto está encendido o si la batería se descargó.'] },
      { h: 'Cómo se abre sin dañarlo', p: ['Se protege la pintura, se separa apenas la puerta con una cuña de aire y se acciona el seguro o la manija con una varilla. En otros modelos se trabaja la cerradura de la puerta. Romper un vidrio casi nunca es la salida más barata: hay que reponerlo y limpiar los restos.'] },
      { h: 'Si hay una persona o una mascota adentro', p: ['Con sol, la temperatura dentro de un auto cerrado sube en minutos. Llama al 911 de inmediato y no esperes a nadie más.'] },
    ],
    tabla: { titulo: 'Qué se necesita según el caso', cab: ['Caso', 'Trabajo', 'Dato que ayuda'], filas: [
      ['Llaves en el asiento', 'Apertura de la puerta', 'Modelo y año'],
      ['Llaves en la cajuela', 'Apertura y acceso desde la cabina', 'Si los asientos se abaten'],
      ['Llave perdida', 'Apertura y llave nueva', 'Si tu llave tenía chip'],
      ['Llave rota en el switch', 'Extracción', 'Si conservas la otra parte'],
    ] },
    pasos: [
      { t: 'Datos del auto', d: 'Das modelo, año y ubicación exacta.' },
      { t: 'Comprobación', d: 'Muestras la tarjeta de circulación o tu identificación; si están adentro, al abrir.' },
      { t: 'Apertura con cuña y varilla', d: 'Se protege la pintura y se acciona el seguro.' },
      { t: 'Revisión final', d: 'Se comprueba que la puerta cierre y que el sello quede en su lugar.' },
    ],
    faq: [
      { q: '¿Abren cualquier marca de auto?', a: 'Sí, se atienden vehículos de todo tipo. El modelo y el año definen la técnica, por eso se preguntan al llamar.' },
      { q: '¿Se puede rayar la pintura?', a: 'El trabajo se hace con protección entre la herramienta y la carrocería. Revisa el auto con el cerrajero antes y después.' },
      { q: '¿Qué documentos me van a pedir?', a: 'Ten a la mano la tarjeta de circulación y una identificación. Si están dentro del auto, avisa y muéstralas al abrir.' },
      { q: '¿Pueden abrir la cajuela?', a: 'Sí. En muchos autos se llega desde la cabina; en otros se trabaja la cerradura de la cajuela.' },
      { q: '¿Hacen llaves de auto con chip?', a: `Sí. Es parte del ${a('duplicado-de-llaves', 'duplicado de llaves con chip')}; confirma tu modelo antes de la visita.` },
      { q: '¿Conviene romper un vidrio?', a: 'Solo en una emergencia con una persona adentro. Fuera de eso, reponer el vidrio suele costar tiempo y dinero.' },
      { q: '¿Me atienden en un estacionamiento?', a: 'Sí. Avisa al personal del lugar y comparte nivel, zona y una referencia.' },
      { q: '¿Qué hago si el auto quedó encendido?', a: 'Dilo de inmediato al llamar. Si está en un lugar cerrado, aléjate y abre la ventilación si puedes.' },
    ],
  },
  {
    slug: 'cajas-fuertes', nombre: 'Cajas fuertes', ancla: 'Apertura y reparación de cajas fuertes',
    texto: 'Apertura, reparación e instalación de cajas fuertes de todas las marcas y niveles de seguridad.',
    foto: 'apertura-cajas-fuertes-cerrajero', foto2: 'herramientas-de-cerrajero-maletin',
    titulo: 'Abrir caja fuerte: apertura, reparación e instalación',
    descripcion: 'Apertura, reparación e instalación de cajas fuertes: qué revisar si olvidaste la combinación, si falla el teclado o si vas a fijar una caja nueva.',
    h1: 'Apertura, reparación e instalación de cajas fuertes',
    entrada: 'Olvidaste la combinación, el teclado no responde o la puerta no abre. Antes de perforar se revisa la marca, el tipo de cierre y las causas sencillas.',
    secciones: [
      { h: 'Revisa esto antes de llamar', p: ['Varias cajas «descompuestas» solo necesitan un cambio de pila o un poco de paciencia.'], li: ['Cambia las pilas del teclado por unas nuevas, no recargables.', 'Si pusiste mal la clave varias veces, espera: muchas se bloquean unos minutos.', 'Empuja la puerta mientras giras la manija; puede haber algo que presiona los pernos.', 'Busca la llave de emergencia y el manual.'] },
      { h: 'Cómo se decide la apertura', p: ['Se identifica el cierre: disco mecánico, teclado electrónico, llave o combinación de dos. Cuando la clave no se puede recuperar, se valora perforar en un punto preciso y después reparar. Se te explica qué queda utilizable antes de autorizarlo.'] },
      { h: 'Instalación de una caja nueva', p: ['Una caja ligera sin fijar se puede cargar completa. Por eso se ancla a piso o muro, en un lugar seco y poco visible, con espacio para que abra la puerta. Mide también pasillos y escaleras: una caja pesada tiene que poder llegar.'] },
    ],
    tabla: { titulo: 'Fallas comunes en cajas fuertes', cab: ['Síntoma', 'Causa probable', 'Qué se hace'], filas: [
      ['El teclado no enciende', 'Pilas o contacto', 'Cambio de pilas y revisión'],
      ['Marca error', 'Clave o bloqueo temporal', 'Espera y recuperación de clave'],
      ['Acepta la clave y no abre', 'Pernos presionados o cerradura', 'Ajuste o apertura técnica'],
      ['El disco patina', 'Desgaste del mecanismo', 'Reparación o cambio'],
    ] },
    pasos: [
      { t: 'Identificación de la caja', d: 'Compartes marca, tamaño, tipo de cierre y qué hace al intentar abrir.' },
      { t: 'Comprobación', d: 'Acreditas que la caja es tuya o que tienes autorización de la empresa.' },
      { t: 'Apertura', d: 'Se empieza por lo que no daña y se acuerda contigo cualquier perforación.' },
      { t: 'Clave nueva', d: 'Se repara, se prueba con la puerta abierta y eliges tú la combinación.' },
    ],
    faq: [
      { q: '¿Pueden abrir mi caja fuerte si olvidé la clave?', a: 'Sí. Primero se intenta recuperar o restablecer; si no es posible, se valora una apertura técnica.' },
      { q: '¿La caja sirve después de abrirla?', a: 'Muchas veces sí. Depende del cierre y de si hubo que perforar. Se te dice antes de empezar.' },
      { q: '¿Con qué marcas trabajan?', a: 'Se atienden cajas de todas las marcas y niveles de seguridad. Una foto de la puerta y de la placa ayuda a preparar el trabajo.' },
      { q: '¿Qué necesito para comprobar que es mía?', a: 'Identificación y, si la tienes, la factura. En una empresa, la autorización de la persona responsable.' },
      { q: '¿El cerrajero conocerá mi nueva combinación?', a: 'No hace falta. Pide que te enseñen a cambiarla y hazlo sin nadie enfrente.' },
      { q: '¿Se puede fijar una caja en un departamento?', a: 'Sí, si el piso o el muro lo permite. En renta, pide permiso al propietario antes de perforar.' },
      { q: '¿Cada cuánto se cambian las pilas?', a: 'Una vez al año es una buena costumbre, aunque todavía funcionen.' },
      { q: '¿También cambian la cerradura de la puerta de la oficina?', a: `Sí. Consulta el ${a('cambio-de-cerraduras', 'cambio de cerraduras para oficina')}.` },
    ],
  },
  {
    slug: 'duplicado-de-llaves', nombre: 'Duplicado de llaves', ancla: 'Duplicado de llaves de seguridad y con chip',
    texto: 'Copias de llaves de seguridad, llaves de auto con chip, controles de portón y tarjetas de proximidad.',
    foto: 'duplicado-de-llaves-maquina', foto2: 'prueba-de-llave-nueva-puerta',
    titulo: 'Duplicado de llaves de casa y llaves con chip para auto',
    descripcion: 'Duplicado de llaves de seguridad, llaves de auto con chip, controles de portón y tarjetas: qué llevar, cómo se prueba la copia y qué puede impedirla.',
    h1: 'Duplicado de llaves, controles y tarjetas',
    entrada: 'Una copia bien cortada entra y gira igual que la original. Las llaves de seguridad, las de chip y las tarjetas piden además un dato o una programación.',
    secciones: [
      { h: 'Copia desde la llave original', p: ['Lleva la llave más nueva que tengas. Una copia de otra copia arrastra el desgaste y termina por atorarse. Si solo queda una llave gastada, dilo: a veces conviene trabajar a partir de la cerradura.'] },
      { h: 'Llaves con tarjeta de propiedad', p: ['Algunas llaves de alta seguridad se copian solo con la tarjeta que venía con la cerradura. Ese requisito lo pone el fabricante y dificulta las copias sin permiso. Guarda la tarjeta en un lugar distinto al de las llaves.'] },
      { h: 'Llaves de auto, controles y tarjetas', p: ['La llave de auto con chip necesita corte y programación; sin la segunda parte, abre la puerta pero el motor no enciende. En controles de portón y tarjetas de proximidad se revisa si el código se puede copiar o si lo tiene que dar de alta el administrador.'] },
    ],
    tabla: { titulo: 'Qué llevar para cada copia', cab: ['Tipo', 'Qué se necesita', 'Cómo se prueba'], filas: [
      ['Llave plana', 'Llave original', 'En la cerradura, sin forzar'],
      ['Llave de seguridad', 'Original y tarjeta, si la tiene', 'Por dentro y por fuera'],
      ['Llave de auto con chip', 'Original y datos del auto', 'Puerta y encendido'],
      ['Control o tarjeta', 'Control o tarjeta que funcione', 'En el acceso real'],
    ] },
    pasos: [
      { t: 'Identificación de la llave', d: 'Se revisa el perfil, el desgaste y si lleva chip o tarjeta.' },
      { t: 'Precio de la copia', d: 'Se confirma antes de cortar, según el tipo de llave.' },
      { t: 'Corte y programación', d: 'Se copia el perfil, se quitan rebabas y se programa si hace falta.' },
      { t: 'Prueba en la cerradura', d: 'Prueba cada copia con la puerta abierta antes de guardarla.' },
    ],
    faq: [
      { q: '¿Copian llaves que dicen «no duplicar»?', a: 'Depende del sistema. Puede hacer falta la tarjeta de propiedad o la autorización de quien administra el inmueble.' },
      { q: '¿Pueden hacer una llave si perdí la original?', a: `A veces se obtiene a partir de la cerradura. Si la perdiste en la calle, es más seguro un ${a('cambio-de-cerraduras', 'cambio de cilindro')}.` },
      { q: '¿Por qué mi copia se atora?', a: 'Suele venir de una llave gastada o tener rebabas. No la fuerces: compárala con la original y pide que la corrijan.' },
      { q: '¿Hacen llaves de auto con chip?', a: 'Sí. Comparte marca, modelo y año para confirmar si se puede programar.' },
      { q: '¿Cuántas copias conviene tener?', a: 'Una por persona y una de respaldo con alguien de confianza, fuera de tu casa.' },
      { q: '¿Se pueden copiar las tarjetas del edificio?', a: 'Algunas sí. Otras tienen un código que solo da de alta la administración.' },
      { q: '¿Copian controles de portón?', a: 'Sí, cuando el equipo lo permite. Lleva un control que funcione y anota la marca del motor.' },
      { q: '¿Dónde guardo la llave de repuesto?', a: 'Con un familiar o vecino de confianza. Evita el tapete, la maceta y el medidor: son los primeros lugares donde se busca.' },
    ],
  },
];
