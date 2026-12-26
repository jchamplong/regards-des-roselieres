(() => {
  'use strict';
  const paths = {
  "Accueil": "<path d=\"M3 10 12 3l9 7v11h-6v-7H9v7H3z\"/>",
  "Espèces": "<path d=\"M3 16c6 0 5-10 12-10 4 0 5 4 3 7-2 4-7 6-12 5l-3 3m15-12 4 1-4 2\"/>",
  "Carte": "<path d=\"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16\"/>",
  "Mes sorties": "<circle cx=\"7\" cy=\"15\" r=\"5\"/><circle cx=\"17\" cy=\"15\" r=\"5\"/><path d=\"m2 14 3-9h4l3 9 3-9h4l3 9\"/>",
  "Carnet": "<rect x=\"5\" y=\"3\" width=\"15\" height=\"18\" rx=\"2\"/><path d=\"M3 7h4M3 12h4M3 17h4m4-9h6m-6 4h6\"/>",
  "camera": "<path d=\"M3 7h4l2-3h6l2 3h4v13H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>",
  "eye": "<path d=\"M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/>",
  "pin": "<path d=\"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z\"/><circle cx=\"12\" cy=\"10\" r=\"2\"/>",
  "water": "<path d=\"M12 3s-6 6-6 11a6 6 0 0 0 12 0c0-5-6-11-6-11z\"/>",
  "plant": "<path d=\"M5 19C5 9 10 5 20 4c0 10-5 15-15 15zm0 0 10-9\"/>",
  "tree": "<path d=\"m12 3 6 7h-3l5 7H4l5-7H6zM12 17v4\"/>",
  "parking": "<path d=\"M8 20V4h5a4 4 0 1 1 0 8H8\"/>",
  "walk": "<circle cx=\"14\" cy=\"4\" r=\"2\"/><path d=\"m4 10 5-2 4 1 3 4h4m-7-4-2 6 4 3v3m-4-6-3 3H4\"/>",
  "star": "<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z\"/>",
  "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>",
  "location": "<circle cx=\"12\" cy=\"12\" r=\"7\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
  "edit": "<path d=\"m5 16-1 4 4-1L20 7l-4-4zM14 5l4 4\"/>",
  "external": "<path d=\"M13 4h7v7m0-7-9 9m7 1v6H4V6h6\"/>",
  "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>"
};
  window.rdrIcon = (name, filled = false) => Object.hasOwn(paths,name)
    ? '<svg class="rdr-icon" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+paths[name]+'</svg>'
    : '';
})();
