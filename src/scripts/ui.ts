// Menú de celular: el <dialog> nativo atrapa el foco, cierra con Escape y lo devuelve al botón.
const menu = document.querySelector<HTMLDialogElement>('#menu-movil');
document.querySelector('[data-abre-menu]')?.addEventListener('click', () => menu?.showModal());
menu?.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t === menu || t.closest('[data-cierra-menu], a')) menu.close();
});
matchMedia('(min-width: 60rem)').addEventListener('change', (e) => { if (e.matches) menu?.close(); });

// Desplegable de servicios: se cierra con Escape, al hacer clic fuera o al salir con el teclado.
const dd = document.querySelector<HTMLDetailsElement>('[data-desplegable]');
if (dd) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dd.open) { dd.open = false; dd.querySelector('summary')?.focus(); }
  });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target as Node)) dd.open = false; });
  dd.addEventListener('focusout', (e) => { if (e.relatedTarget && !dd.contains(e.relatedTarget as Node)) dd.open = false; });
}
