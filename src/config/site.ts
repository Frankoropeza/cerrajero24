/** Datos del negocio y navegación: se cambian aquí y se actualizan en todas las páginas. */
export const SITE = {
  nombre: 'Cerrajero 24',
  url: 'https://cerrajero24.mx',
  frase: 'Cerrajería a domicilio en México, las 24 horas',
  descripcion: 'Servicio de cerrajería a domicilio en México las 24 horas: apertura de puertas y autos, cambio de cerraduras, cajas fuertes y duplicado de llaves.',
};
export const CONTACT = {
  telefono: '900 123 456',
  tel: 'tel:900123456',
  correo: 'info@cerrajero24.es',
  horario: '24 horas, los 365 días del año',
  zona: 'Servicio en México',
};
export const LLAMAR = `Llamar al ${CONTACT.telefono}`;

export const NAV = [
  { href: '/blog/', texto: 'Consejos de cerrajería' },
  { href: '/contacto/', texto: 'Contacto' },
];
