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
  "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>",
  "add": "<path d=\"M12 5v14M5 12h14\"/>",
  "back": "<path d=\"m10 5-7 7 7 7M3 12h18\"/>",
  "check": "<path d=\"m4 12 5 5L20 6\"/>",
  "remove": "<path d=\"M5 12h14\"/>",
  "close": "<path d=\"m6 6 12 12M18 6 6 18\"/>",
  "trash": "<path d=\"M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7\"/>",
  "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 4 4\"/>",
  "filter": "<path d=\"M3 6h18l-7 7v5l-4 2v-7z\"/>",
  "refresh": "<path d=\"M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5\"/>",
  "download": "<path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/>",
  "upload": "<path d=\"M12 15V3m-5 5 5-5 5 5M4 16v4h16v-4\"/>",
  "save": "<path d=\"M4 3h13l3 3v15H4zM8 3v6h8V3M8 21v-7h8v7\"/>",
  "copy": "<rect x=\"8\" y=\"8\" width=\"12\" height=\"13\" rx=\"2\"/><path d=\"M16 5V3H4v14h2\"/>",
  "share": "<path d=\"M12 15V3m-4 4 4-4 4 4M7 10H4v11h16V10h-3\"/>",
  "account": "<circle cx=\"12\" cy=\"7\" r=\"4\"/><path d=\"M4 21v-2a8 8 0 0 1 16 0v2\"/>",
  "group": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v1\"/>",
  "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01\"/>",
  "play": "<path d=\"m7 4 13 8-13 8z\"/>",
  "stop": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/>",
  "print": "<path d=\"M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zm9-3h1\"/>",
  "link": "<path d=\"m10 8 3-3a4 4 0 0 1 6 6l-3 3m-2 2-3 3a4 4 0 0 1-6-6l3-3m1 5 6-6\"/>",
  "aim": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"m9 15 2-5 5-2-2 5z\"/>",
  "next": "<path d=\"m9 5 7 7-7 7\"/>",
  "pack": "<path d=\"m3 7 9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10m-5-16 9 4\"/>",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-8h.01\"/>"
};
  window.rdrIcon = (name, filled = false) => Object.hasOwn(paths,name)
    ? '<svg class="rdr-icon" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+paths[name]+'</svg>'
    : '';
  const actions = [
    ['back', /^(?:←|retour|revenir)/],
    ['close', /^(?:×|fermer|annuler|plus tard)$/],
    ['trash', /^(?:supprimer|desinstaller|vider)/],
    ['filter', /filtre/],
    ['location', /^(?:gps|position gps|utiliser ma position|ma position)/],
    ['external', /itineraire|y aller/],
    ['aim', /orienter|cadrer|cadrage|ajuster le lieu/],
    ['save', /enregistrer|sauvegarder|sauvegarde/],
    ['download', /exporter|telecharger|installer|charger le modele/],
    ['upload', /restaurer|importer/],
    ['refresh', /actualiser|reinitialiser|synchronis|coordonnees d'origine|mettre a jour/],
    ['copy', /copier|dupliquer|copie/],
    ['print', /imprimer|pdf/],
    ['share', /partager|publier/],
    ['group', /groupe prive|membres|invitation|observations partagees/],
    ['account', /compte|connexion|connecter|mot de passe|mon nom/],
    ['help', /aide/],
    ['play', /demarrer/],
    ['stop', /terminer/],
    ['link', /associer|dissocier|rapprocher|utiliser le lieu/],
    ['edit', /modifier/],
    ['remove', /retirer|effacer|enlever| ×$/],
    ['add', /ajouter|^nouvelle|^nouveau|^creer|noter une observation/],
    ['check', /confirmer|valider|appliquer/],
    ['search', /analyser|identifier|rechercher|resultats/],
    ['camera', /photo|image/],
    ['eye', /afficher|consulter|^voir/],
    ['Carte', /carte|zones a explorer/],
    ['pack', /packs?/],
    ['Mes sorties', /sortie/],
    ['Carnet', /carnet|bilan/],
    ['Espèces', /especes/],
    ['info', /nouveautes|sources/],
    ['sun', /theme/]
  ];
  const selector = 'button, a.place-route, a[data-action-icon]';
  function iconFor(label){
    const text=label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
    return actions.find(([,pattern])=>pattern.test(text))?.[0] || 'next';
  }
  function decorate(button){
    if (!button.isConnected || button.closest('#nav')) return;
    const existing = button.querySelector(':scope > [data-rdr-action]');
    if (button.querySelector('svg:not([data-rdr-action])')) { existing?.remove(); return; }
    const label = button.getAttribute('aria-label') || button.textContent;
    const name = iconFor(label);
    if (existing?.dataset.rdrAction === name) return;
    existing?.remove();
    const prefix = button.firstChild;
    if (prefix?.nodeType === 3 && button.textContent.trim().length > 2) {
      prefix.textContent = prefix.textContent.replace(/^\s*[←↗＋+☷]\s+/, '');
    }
    button.insertAdjacentHTML('afterbegin', window.rdrIcon(name).replace('<svg ', '<svg data-rdr-action="'+name+'" '));
  }
  function startButtonIcons(){
    document.querySelectorAll(selector).forEach(decorate);
    new MutationObserver(records=>{
      const buttons = new Set();
      for (const {target,addedNodes} of records) {
        const element = target.nodeType===1 ? target : target.parentElement;
        const button = element?.closest(selector);
        if (button) buttons.add(button);
        for (const node of addedNodes) {
          if (node.nodeType!==1) continue;
          if (node.matches(selector)) buttons.add(node);
          node.querySelectorAll(selector).forEach(item=>buttons.add(item));
        }
      }
      buttons.forEach(decorate);
    }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label']});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',startButtonIcons,{once:true});
  else startButtonIcons();

})();
