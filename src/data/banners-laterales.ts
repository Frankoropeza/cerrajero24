// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'puertas', titular: '¿Te quedaste afuera?', apoyo: 'Primero se intenta abrir por el mecanismo.', ancla: 'Apertura de puertas', href: '/servicios/apertura-de-puertas/', alt: 'Un cerrajero entrega las llaves junto a una puerta abierta', producto: /(?:^|-)(?:cajas|bienvenida)/ },
  { id: 'autos', titular: 'Las llaves, dentro del auto', apoyo: 'Se abre con cuñas y varillas, sin romper vidrios.', ancla: 'Apertura de autos', href: '/servicios/apertura-de-autos/', alt: 'Un cerrajero abre un auto mientras la dueña espera', producto: /(?:^|-)(?:duplicado)/ },
  { id: 'cajas', titular: 'La caja que no abre', apoyo: 'Se revisa la marca y el cierre antes de perforar.', ancla: 'Apertura de cajas fuertes', href: '/servicios/cajas-fuertes/', alt: 'Un cerrajero gira la perilla de una caja fuerte', producto: /(?:^|-)(?:cambio)/ },
  { id: 'cambio', titular: 'Deja fuera las llaves viejas', apoyo: 'A veces basta con cambiar el cilindro.', ancla: 'Cambio de cerraduras', href: '/servicios/cambio-de-cerraduras/', alt: 'Cerradura de seguridad con los pernos salidos', producto: /(?:^|-)(?:puertas)/ },
  { id: 'duplicado', titular: 'Una copia que sí gira', apoyo: 'Llaves, controles y tarjetas.', ancla: 'Duplicado de llaves', href: '/servicios/duplicado-de-llaves/', alt: 'Máquina que corta la copia de una llave', producto: /(?:^|-)(?:autos)/ },
];

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
