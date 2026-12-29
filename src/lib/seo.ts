// Único emisor de datos estructurados: un solo @graph por página, armado con lo que la página muestra.
// El teléfono y el correo no se declaran aquí mientras sean datos de muestra.
import { SITE } from '../config/site';
import { SERVICIOS, ruta } from '../data/servicios';
import type { NombreFoto } from '../data/fotos';
import type { Pregunta } from '../data/preguntas';

export type Miga = { texto: string; href?: string };
export type Articulo = { titulo: string; descripcion: string; fecha: Date; autor: string };
const negocio = `${SITE.url}/#organization`;
const pais = { '@type': 'Country', name: 'México' };
const sinEtiquetas = (html: string) => html.replace(/<[^>]+>/g, '');

/** JSON seguro dentro de <script>: un «<» no puede cerrar la etiqueta. */
export const serializeJsonLd = (datos: unknown) => JSON.stringify(datos).replace(/</g, '\\u003c');

export function grafo(o: { url: string; titulo: string; descripcion: string; migas: Miga[]; preguntas?: Pregunta[]; servicio?: string; foto?: NombreFoto; articulo?: Articulo }) {
  const servicio = SERVICIOS.find((s) => s.slug === o.servicio);
  const imagen = o.foto && { '@type': 'ImageObject', url: `${SITE.url}/images/${o.foto}.avif`, width: 1536, height: 1024 };
  return serializeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Locksmith', 'Organization'], '@id': negocio, name: SITE.nombre, url: `${SITE.url}/`, description: SITE.descripcion, areaServed: pais,
        openingHours: 'Mo-Su 00:00-23:59',
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios de cerrajería', itemListElement: SERVICIOS.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nombre, url: SITE.url + ruta(s) } })) },
      },
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.nombre, url: `${SITE.url}/`, inLanguage: 'es-MX', publisher: { '@id': negocio } },
      { '@type': 'WebPage', '@id': `${o.url}#webpage`, url: o.url, name: o.titulo, description: o.descripcion, inLanguage: 'es-MX', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': negocio }, ...(imagen && { primaryImageOfPage: imagen }) },
      ...(o.migas.length ? [{ '@type': 'BreadcrumbList', '@id': `${o.url}#breadcrumb`, itemListElement: o.migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.texto, item: m.href ? SITE.url + m.href : o.url })) }] : []),
      ...(servicio ? [{ '@type': 'Service', '@id': `${o.url}#service`, name: servicio.nombre, serviceType: servicio.nombre, description: o.descripcion, url: o.url, provider: { '@id': negocio }, areaServed: pais }] : []),
      ...(o.articulo ? [{ '@type': 'BlogPosting', '@id': `${o.url}#article`, headline: o.articulo.titulo, description: o.articulo.descripcion, datePublished: o.articulo.fecha.toISOString(), author: { '@type': 'Organization', name: o.articulo.autor, url: `${SITE.url}/` }, publisher: { '@id': negocio }, mainEntityOfPage: { '@id': `${o.url}#webpage` }, inLanguage: 'es-MX', ...(imagen && { image: imagen }) }] : []),
      ...(o.preguntas ? [{ '@type': 'FAQPage', '@id': `${o.url}#faq`, mainEntity: o.preguntas.map((p) => ({ '@type': 'Question', name: p.q, acceptedAnswer: { '@type': 'Answer', text: sinEtiquetas(p.a) } })) }] : []),
    ],
  });
}
