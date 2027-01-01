/*
 * Clío — los íconos: trazos simples que toman el color del texto (los de
 * La Via, docs/js/iconos.js de ese repo).
 *   Iconos.svg("caso")      el ícono suelto
 *   Iconos.dibujo("caso")   sus trazos, para meterlos en otro dibujo
 */
(function (root) {
  "use strict";
  var I = {
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    lamina: '<circle cx="12" cy="12" r="8.5"/><path d="M5 15.5l4-4 3 3 3.500-4 3.500 4"/><circle cx="9" cy="8" r="1"/>',
    esencial: '<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0c-.6.5-.8 1.2-.8 2h-5.400c0-.8-.2-1.5-.8-2z"/>',
    leccion: '<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.4c3.5-.3 6.5.3 8.5 1.8 2-1.5 5-2.1 8.5-1.800V4.800C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    texto: '<path d="M6 4h12v16l-3-2-3 2-3-2-3 2zM9 9h6M9 13h6"/>',
    porque: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6.5c5 .5 6 3 10 5M7 17.500c5-.5 6-3 10-5"/>',
    cambio: '<path d="M4 8h13M13.500 4.500L17 8l-3.500 3.500M20 16H7M10.500 12.500L7 16l3.500 3.500"/>',
    debate: '<path d="M4 4h11v8H9l-3.500 3V12H4zM18 9h2.500v8H19v3l-3.500-3H10v-2"/>',
    linea: '<path d="M6 3v18"/><circle cx="6" cy="7" r="2"/><circle cx="6" cy="16" r="2"/><path d="M11 7h9M11 16h6"/>',
    voces: '<circle cx="8" cy="8" r="3.200"/><path d="M2.500 20c0-4 2.500-6 5.500-6s5.500 2 5.500 6M15 5.500a3 3 0 0 1 0 5.500M16.500 14.500c3 .3 5 2.300 5 5.500"/>',
    caso: '<path d="M12 21v-8M12 13L5 6M12 13l7-7M5 11V6h5M19 11V6h-5"/>',
    conceptos: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5M8.5 13l3-6 3 6M9.5 11h4"/>',
    historia: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 8.5h7M7 12h7M7 15.5h4"/>',
    alrededor: '<path d="M3.5 6l5.5-2 6 2 5.5-2v14L15 20l-6-2-5.5 2zM9 4v14M15 6v14"/>',
    cuaderno: '<path d="M4 20c4-1 7-3 9-6l6-8a2 2 0 0 0-3-2.5l-6.5 8C7 14.5 5 17 4 20zM12 20h8"/>',
    repaso: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
    camino: '<path d="M8 21c-4-3 9-6 6-10S7 7 10 3"/><circle cx="17" cy="5" r="2"/><circle cx="6" cy="14" r="1.5"/>',
    biblio: '<path d="M4 4h4v16H4zM9 4h4v16H9zM14.5 5l3.8-1 3 15.5-3.8 1z"/>',
    buscar: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    reloj: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l3 2M9 2.5h6"/>',
    calendario: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    hilo: '<path d="M4 7c6 0 10 10 16 10M4 17c6 0 10-10 16-10M17 4l3 3-3 3M17 14l3 3-3 3"/>',
    ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h5M13 12h7"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/><circle cx="11" cy="12" r="2"/>',
    leer: '<path d="M4 5h9M4 10h6M4 15h4"/><circle cx="15" cy="14" r="4"/><path d="M18 17l3 3"/>',
    seguir: '<path d="M7 4.5l12 7.5-12 7.5z"/>'
  };
  function dibujo(k) { return I[k] || I.leccion; }
  function svg(k) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + dibujo(k) + "</svg>"; }
  root.Iconos = { svg: svg, dibujo: dibujo };
})(typeof window !== "undefined" ? window : globalThis);
