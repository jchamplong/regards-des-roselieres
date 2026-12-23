(() => {
  'use strict';
  const config = window.rozelieresCloudConfig;
  const sessionKey = 'reedCloudSession';
  const anchorKey = 'reedCloudAnchor';
  let session;
  let busy = false;
  let syncWork = '';
  let conflict;
  let notice = '';
  let membersFeed = [];
  let authorProfiles = [];
  let sharedFeed = [];
  let sharedNotice = '';
  let sharedLoaded = false;
  const expandedAuthors = new Set();
  let member = false;
  let roster = null;
  let rosterNotice = '';
  let generatedInvite = '';
  let staleTab = false;
  const readStored = (storage, key) => {
    try { return JSON.parse(storage.getItem(key)); } catch { return null; }
  };
  if (config?.url && config?.key) session = readStored(sessionStorage, sessionKey);
  const local = () => window.rozelieresCloudLocal;
  const snapshot = () => JSON.stringify(local().read());
  const empty = data => !data.logs.length && !data.trips.length && !data.sites.length && !Object.keys(data.details).length;
  async function digest(value) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
    return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }
  async function request(path, { method = 'GET', body, token, prefer } = {}) {
    const headers = { apikey: config.key, 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    if (prefer) headers.Prefer = prefer;
    const response = await fetch(config.url.replace(/\/$/, '') + path, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store'
    });
    if (!response.ok) {
      const error = new Error('Requête refusée');
      error.status = response.status;
      throw error;
    }
    const payload = await response.text();
    return payload ? JSON.parse(payload) : null;
  }
  function keepSession(value) {
    sessionStorage.setItem(sessionKey, JSON.stringify(value));
    session = value;
  }
  async function token() {
    if (session.expires_at * 1000 > Date.now() + 60000) return session.access_token;
    try {
      const refreshed = await request('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST', body: { refresh_token: session.refresh_token }
      });
      keepSession(refreshed);
      return session.access_token;
    } catch (error) {
      if ([400, 401, 403].includes(error.status)) {
        sessionStorage.removeItem(sessionKey);
        session = null; roster = null; rosterNotice = '';
      }
      throw error;
    }
  }
  const api = async (path, options) => request('/rest/v1/' + path, { ...options, token: await token() });
  const notebook = async () => (await api('private_notebooks?select=revision,snapshot&limit=1'))[0] ?? null;
  function setAnchor(revision, hash) {
    localStorage.setItem(anchorKey, JSON.stringify({ owner: session.user.id, revision, hash }));
  }
  function mergeNotebook(base, device, remote, decisions = []) {
    const merged = {...remote};
    const conflicts = [];
    function mergeEntries(before, here, there, label) {
      const result = [];
      for (const key of new Set([...here.keys(), ...there.keys(), ...before.keys()])) {
        const previous = before.get(key), localValue = here.get(key), remoteValue = there.get(key);
        const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
        let value = localValue;
        if (same(localValue, previous)) value = remoteValue;
        else if (!same(localValue, remoteValue) && !same(remoteValue, previous)) {
          const index = conflicts.length;
          conflicts.push({label, localValue, remoteValue});
          value = decisions[index] === 'remote' ? remoteValue : localValue;
        }
        if (value !== undefined) result.push([key, value]);
      }
      return result;
    }
    const collections = [
      ['logs', item => item.id, 'Observation'],
      ['trips', item => item.id, 'Sortie'],
      ['sites', item => item[5] || JSON.stringify(item.slice(0, 2)), 'Lieu personnel']
    ];
    for (const [field, key, label] of collections) {
      const maps = [base, device, remote].map(data => new Map(data[field].map(item => [key(item), item])));
      if (maps.some((map, index) => map.has(undefined) || map.size !== [base, device, remote][index][field].length)) return null;
      merged[field] = mergeEntries(...maps, label).map(([, value]) => value);
    }
    merged.details = Object.fromEntries(mergeEntries(...[base, device, remote].map(data => new Map(Object.entries(data.details))), 'Fiche de lieu'));
    return {merged, conflicts};
  }
  function rememberNotebook(revision, hash, value) {
    const previous = readStored(localStorage, anchorKey);
    setAnchor(revision, hash);
    try {
      localStorage.setItem(anchorKey + 'Base', JSON.stringify({owner: session.user.id, revision, value,
        at: previous?.revision === revision ? readStored(localStorage, anchorKey + 'Base')?.at || Date.now() : Date.now()}));
    } catch { /* The existing revision check remains available if storage is full. */ }
  }
  function identifyLogs(value) {
    const data = JSON.parse(value);
    if (data.logs.every(log => log.id)) return value;
    data.logs = data.logs.map(log => log.id ? log : {...log, id: crypto.randomUUID()});
    return JSON.stringify(data);
  }
  async function upload(value, row) {
    const payload = { revision: (row?.revision ?? 0) + 1, snapshot: value };
    const saved = await api('private_notebooks' + (row ? '?revision=eq.' + row.revision : ''), {
      method: row ? 'PATCH' : 'POST', body: payload, prefer: 'return=representation'
    });
    if (saved.length !== 1) throw new Error('Le carnet distant vient de changer.');
    return saved[0].revision;
  }
  async function saveNotebook(input, remote, original) {
    const value = identifyLogs(input);
    const hash = await digest(value);
    if (snapshot() !== original || local().editing() || staleTab) return false;
    const revision = remote?.snapshot === value ? remote.revision : await upload(value, remote);
    if (snapshot() !== original || local().editing() || staleTab) return false;
    if (value !== original) local().apply(JSON.parse(value));
    rememberNotebook(revision, hash, value);
    return true;
  }
  async function sync() {
    if (staleTab || local().editing() || conflict) return;
    const anchor = readStored(localStorage, anchorKey);
    if (anchor && anchor.owner !== session.user.id) throw new Error('Ce carnet est associé à un autre compte.');
    const value = snapshot();
    const [remote, hash] = await Promise.all([notebook(), digest(value)]);
    if (snapshot() !== value || local().editing() || staleTab) return;
    if (!remote && !anchor) {
      conflict = {remote, value, first: true};
    } else if (remote?.snapshot === value || remote && (!anchor && empty(JSON.parse(value)) || anchor?.hash === hash)) {
      if (!await saveNotebook(remote.snapshot, remote, value)) return;
    } else if (anchor && remote?.revision === anchor.revision) {
      if (!await saveNotebook(value, remote, value)) return;
    } else {
      const base = readStored(localStorage, anchorKey + 'Base');
      const result = remote && base?.owner === session.user.id && base.revision === anchor?.revision
        ? mergeNotebook(JSON.parse(base.value), JSON.parse(value), JSON.parse(remote.snapshot)) : null;
      if (!result || result.conflicts.length) conflict = {remote, value, base:result?base.value:null, items:result?.conflicts};
      else if (!await saveNotebook(JSON.stringify(result.merged), remote, value)) return;
    }
    notice = conflict ? '' : 'Carnet synchronisé.';
  }
  async function resolve(useDevice, decisions) {
    const pending = conflict;
    if (!pending || staleTab || local().editing()) return;
    const remote = await notebook();
    if (remote?.revision !== pending.remote?.revision || snapshot() !== pending.value) {
      conflict = null;
      await sync();
      return;
    }
    const value = decisions
      ? JSON.stringify(mergeNotebook(JSON.parse(pending.base), JSON.parse(pending.value), JSON.parse(remote.snapshot), decisions).merged)
      : useDevice ? pending.value : remote.snapshot;
    if (!await saveNotebook(value, remote, pending.value)) return;
    conflict = null;
    notice = 'Carnet synchronisé.';
  }
  function updateSyncIndicator() {
    const indicator = document.getElementById('cloudSyncWork');
    if (!indicator) return;
    indicator.hidden = !syncWork;
    indicator.querySelector('span').textContent = syncWork;
  }
  async function run(action, failure, refresh = true, work = '') {
    if (busy) return;
    busy = true;
    syncWork = work;
    updateSyncIndicator();
    try { await action(); }
    catch (error) {
      notice = failure;
      if (error.status === 409) notice = 'Une autre machine vient de modifier le carnet. Relance la synchronisation.';
    } finally {
      busy = false;
      syncWork = '';
      updateSyncIndicator();
      if (refresh === true || typeof refresh === 'function' && refresh()) draw();
    }
  }
  async function loadFeed() {
    const membership = await api('pilot_members?select=member');
    member = membership.length > 0;
    membersFeed = await api('pilot_observations?select=id,owner,species,observed_on,sector&order=created_at.desc&limit=100');
  }
  const photoKey = 'reedCloudPhotos';
  let photoConflict = null;
  let photoNotice = '';
  const photoState = () => readStored(localStorage, photoKey);
  const photoSnapshot = () => JSON.stringify(local().photos());
  function savePhotoState(revision, hash) {
    localStorage.setItem(photoKey, JSON.stringify({owner: session.user.id, revision, hash}));
  }
  async function photoRemote(includeImage = false) {
    const fields = includeImage ? 'revision,snapshot' : 'revision';
    return (await api('private_place_photos?select=' + fields + '&limit=1'))[0] ?? null;
  }
  async function pushPhotos(value, remote, hash) {
    const saved = await api('private_place_photos' + (remote ? '?revision=eq.' + remote.revision : ''), {
      method: remote ? 'PATCH' : 'POST',
      body: {revision: (remote?.revision ?? 0) + 1, snapshot: value},
      prefer: 'return=representation'
    });
    if (saved.length !== 1) throw Error('Les photos distantes ont changé.');
    savePhotoState(saved[0].revision, hash);
  }
  async function pullPhotos(expectedRevision, previous) {
    const remote = await photoRemote(true);
    if (!remote || remote.revision !== expectedRevision) throw Error('Les photos distantes ont changé.');
    const hash = await digest(remote.snapshot);
    if (staleTab || local().editing() || photoSnapshot() !== previous) return false;
    local().applyPhotos(JSON.parse(remote.snapshot));
    savePhotoState(remote.revision, hash);
    return true;
  }
  async function syncPhotos(enable = false) {
    const state = photoState();
    if ((!enable && !state) || staleTab || local().editing() || photoConflict) return;
    if (state && state.owner !== session.user.id) throw Error('Photos associées à un autre compte.');
    const value = photoSnapshot();
    const [remote, hash] = await Promise.all([photoRemote(), digest(value)]);
    if (staleTab || local().editing() || photoSnapshot() !== value) return;
    if (!remote && !state?.revision) {
      await pushPhotos(value, null, hash);
    } else if (remote && state?.revision === remote.revision) {
      if (hash !== state.hash) await pushPhotos(value, remote, hash);
    } else if (remote && (state?.hash === hash || !state && value === '{}')) {
      if (!await pullPhotos(remote.revision, value)) return;
    } else {
      photoConflict = {remote, value};
      photoNotice = 'Les photos du compte et de cet appareil diffèrent.';
      return;
    }
    photoNotice = 'Photos synchronisées.';
  }
  async function resolvePhotos(useDevice) {
    const pending = photoConflict;
    if (!pending || staleTab || local().editing()) return;
    const remote = await photoRemote();
    if (photoSnapshot() !== pending.value || remote?.revision !== pending.remote?.revision) {
      photoConflict = null;
      await syncPhotos(true);
      return;
    }
    if (useDevice) {
      const hash = await digest(pending.value);
      if (staleTab || local().editing() || photoSnapshot() !== pending.value) return;
      await pushPhotos(pending.value, remote, hash);
    } else if (!await pullPhotos(remote.revision, pending.value)) return;
    photoConflict = null;
    photoNotice = 'Photos synchronisées.';
  }
  async function syncPrivate() {
    await sync();
    try { await syncPhotos(); }
    catch { photoNotice = 'Photos en attente de synchronisation.'; }
  }
  let authMode = 'login';
  let recoveryToken;
  const redirect = new URL('./', location.href).href;
  const fragment = new URLSearchParams(location.hash.slice(1));
  let acceptingInvite = false;
  if (['recovery','invite'].includes(fragment.get('type')) && fragment.has('access_token')) {
    acceptingInvite = fragment.get('type') === 'invite';
    recoveryToken = fragment.get('access_token');
    authMode = 'newPassword';
    history.replaceState(null, '', location.pathname + location.search);
  } else if (fragment.get('type') === 'signup' && fragment.has('access_token')) {
    history.replaceState(null, '', location.pathname + location.search);
    notice = 'Adresse confirmée. Connecte-toi pour ouvrir ton carnet.';
  }
  function drawAuth(view, status) {
    const mode = authMode;
    const hasEmail = mode !== 'newPassword';
    const hasPassword = mode !== 'recover';
    const needsDisplayName = mode === 'signup' || (mode === 'newPassword' && acceptingInvite);
    const labels = {login:'Se connecter', signup:'Créer mon compte', recover:'Envoyer le lien', newPassword:'Enregistrer le mot de passe'};
    view.innerHTML = status + (acceptingInvite && mode === 'newPassword' ? '<h3>Finaliser mon invitation</h3><p>Choisis le nom ou le pseudonyme visible dans le groupe, puis ton mot de passe.</p>' : '') + '<form>' +
      (hasEmail ? '<label>Adresse e-mail<input name="email" required type="email" autocomplete="username"></label>' : '') +
      (needsDisplayName ? '<label>Nom ou pseudonyme<input name="displayName" required maxlength="60" autocomplete="nickname" pattern=".*\\S.*" title="Saisis un nom ou un pseudonyme" placeholder="Visible dans le groupe privé"></label>' : '') +
      (hasPassword ? '<label>Mot de passe<input name="password" required type="password" '+
        (mode === 'login' ? 'autocomplete="current-password"' : 'minlength="8" autocomplete="new-password"') + '></label>' : '') +
      '<button>' + labels[mode] + '</button></form><div class="settings-actions">' +
      (mode === 'login' ? (config.signupEnabled?'<button data-mode="signup">Créer un compte</button> ':'')+'<button data-mode="recover">Mot de passe oublié</button>' :
        '<button data-mode="login">Revenir à la connexion</button>') + '</div>';
    view.querySelectorAll('[data-mode]').forEach(button => button.onclick = () => {
      if (busy) return;
      authMode = button.dataset.mode; recoveryToken = null; notice = ''; draw();
    });
    view.querySelector('form').onsubmit = event => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      const displayName = fields.get('displayName')?.trim();
      if (needsDisplayName && !displayName) {
        notice = 'Indique un nom ou un pseudonyme.';
        draw();
        return;
      }
      event.currentTarget.reset();
      const email = fields.get('email')?.trim();
      const password = fields.get('password');
      run(async () => {
        if (mode === 'signup') {
          await request('/auth/v1/signup?redirect_to=' + encodeURIComponent(redirect), {
            method:'POST', body:{email,password,data:{roselieres_display_name:displayName}}
          });
          authMode = 'login';
          notice = 'Consulte tes e-mails pour confirmer ton adresse si ton inscription a été autorisée.';
        } else if (mode === 'recover') {
          await request('/auth/v1/recover?redirect_to=' + encodeURIComponent(redirect), {
            method:'POST', body:{email}
          });
          authMode = 'login';
          notice = 'Si ce compte existe, un lien de récupération te sera envoyé.';
        } else if (mode === 'newPassword') {
          const body = acceptingInvite ? {password, data:{roselieres_display_name:displayName}} : {password};
          await request('/auth/v1/user', {method:'PUT', token:recoveryToken, body});
          recoveryToken = null;
          acceptingInvite = false;
          sessionStorage.removeItem(sessionKey);
          session = null; roster = null; rosterNotice = '';
          authMode = 'login';
          notice = 'Mot de passe mis à jour. Connecte-toi avec ton nouveau mot de passe.';
        } else {
          const value = await request('/auth/v1/token?grant_type=password', {
            method:'POST', body:{email,password}
          });
          const anchor = readStored(localStorage, anchorKey);
          if ([anchor, photoState()].some(state=>state && state.owner !== value.user.id)) {
            notice = 'Ce carnet est associé à un autre compte. Utilise un profil de navigateur distinct.';
            return;
          }
          keepSession(value);
          notice = 'Compte connecté.';
          await syncPrivate();
        }
      }, mode === 'signup' ? 'Inscription indisponible. Vérifie ton adresse invitée et réessaie.' :
        mode === 'newPassword' ? 'Lien expiré ou mot de passe refusé. Demande un nouveau lien de récupération.' :
        'Action indisponible. Vérifie le réseau et tes identifiants.');
    };
  }
  const installHiddenKey = 'reedInstallPromptDismissed';
  let installPrompt;
  let installHidden = readStored(localStorage, installHiddenKey) === true;
  let installRequested = false;
  function isStandalone() {
    return navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  }
  function hideInstallOffer() {
    installHidden = true;
    try { localStorage.setItem(installHiddenKey, 'true'); } catch {}
    updateInstallOffer();
  }
  function updateInstallOffer() {
    const offer = document.getElementById('cloudInstallOffer');
    if (!offer) return;
    offer.hidden = installHidden || isStandalone();
    if (offer.hidden) return;
    const action = offer.querySelector('[data-install-app]');
    action.hidden = !installPrompt;
    offer.querySelector('[data-install-help]').hidden = Boolean(installPrompt);
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    updateInstallOffer();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    hideInstallOffer();
  });
  function renderRoster(escape) {
    if (!roster?.length) return '';
    const formatDate = new Intl.DateTimeFormat('fr-FR', {dateStyle: 'medium'});
    const rows = roster.map(({display_name, joined_at, is_recent, is_me}) => {
      const name = display_name || (is_me ? 'Moi' : 'Membre sans nom');
      return '<li><strong>' + escape(name) + '</strong>' +
        (is_me && display_name ? ' (moi)' : '') +
        (joined_at ? ' · A rejoint le ' + escape(formatDate.format(new Date(joined_at))) : '') +
        (is_recent ? ' · <strong>Nouveau</strong>' : '') + '</li>';
    });
    return '<ul class="cloud-feed">' + rows.join('') + '</ul>';
  }
  function draw() {
    const shared = document.getElementById('sharedObservationsPanel');
    if (shared) { drawShared(shared); return; }
    const view = document.getElementById('cloudPanel');
    if (!view) return;
    const esc = local().escape;
    const status = '<p role="status">' + esc(notice) + '</p>';
    if (!config?.url || !config?.key) {
      view.innerHTML = '<p>La synchronisation et le partage seront disponibles après activation du service du pilote.</p>';
      return;
    }
    if (!session || authMode === 'newPassword') { drawAuth(view, status); return; }
    const localNotes = local().shares();
    const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const installOffer = '<article id="cloudInstallOffer" hidden><h3>Installer l’application</h3>' +
      '<p>Ouvre Regards des roselières depuis son icône sur cet appareil.</p>' +
      '<p data-install-help>' + (appleMobile
        ? 'Dans Safari, touche Partager, puis Sur l’écran d’accueil.'
        : 'Dans le menu du navigateur, cherche Installer l’application ou Ajouter à l’écran d’accueil.') + '</p>' +
      '<button type="button" id="cloudInstallApp" data-install-app hidden>Installer</button> ' +
      '<button type="button" id="cloudInstallLater">Plus tard</button></article>';
    const canInvite = session.user.app_metadata?.roselieres_inviter === true
      && location.origin === 'https://jchamplong.github.io'
      && location.pathname.startsWith('/regards-des-roselieres/');
    const synced = readStored(localStorage, anchorKey + 'Base');
    view.innerHTML = '<div class="cloud-layout"><article class="cloud-section cloud-identity" aria-labelledby="cloudIdentityTitle">' +
      '<div><h3 id="cloudIdentityTitle">Mon compte</h3><p>' + esc(session.user.email) + '</p></div>' +
      '<button type="button" id="cloudLogout">Se déconnecter</button></article>' + installOffer +
      '<article class="cloud-section" aria-labelledby="cloudNotebookTitle"><h3 id="cloudNotebookTitle">Carnet et lieux personnels</h3>' +
      '<p class="muted">Retrouve tes observations, tes sorties et tes lieux personnels sur tes appareils.</p>' +
      '<p id="cloudSyncWork" role="status" hidden><progress aria-label="Synchronisation en cours"></progress> <span></span></p>' + status + (synced?.owner === session.user.id ? '<p>Dernière synchronisation du carnet le ' + esc(new Date(synced.at).toLocaleString('fr-FR')) + ' · Révision ' + esc(synced.revision) + '</p>' : '') +
      (staleTab ? '<p>Un autre onglet a modifié le carnet. Recharge cette page pour reprendre la synchronisation.</p>' : '') +
      '<button type="button" class="primary" id="cloudSync">Synchroniser mes données</button>' +
      (conflict?.items ? '<form id="cloudResolveItems"><h3>Modifications à départager</h3><p>Choisis une version pour chaque élément ci-dessous. Les autres modifications seront conservées.</p>' +
        conflict.items.map(({label, localValue, remoteValue}, i) => {
          const describe = value => {
            if (value === undefined) return 'Supprimé';
            if (Array.isArray(value)) return [value[0],value[1],value[4],value[2] === null ? '' : value.slice(2,4).join(', ')].filter(Boolean).join(' · ');
            if (label === 'Observation') return [value.date,value.place,value.dept,local().observationTitle(value),value.notes].filter(Boolean).join('\n');
            if (label === 'Sortie') return [value.name,value.date,value.site,value.status,value.notes,value.review].filter(Boolean).join('\n');
            return Object.entries(value).map(([field, content]) => field + ' : ' + (typeof content === 'string' ? content : JSON.stringify(content))).join('\n');
          };
          return '<fieldset><legend>' + esc(label) + '</legend>' +
            [['device','Cet appareil',localValue],['remote','Le compte',remoteValue]].map(([key,title,value]) =>
              '<label><input type="radio" style="width:auto" name="choice'+i+'" value="'+key+'" required> '+title+'</label><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(describe(value))+'</pre>').join('') + '</fieldset>';
        }).join('') + '<button>Appliquer mes choix</button></form>' :
      conflict ? '<article><p>' + (conflict.first
        ? 'Premier envoi. Souhaites-tu copier le carnet de cet appareil vers ton compte ?'
        : 'Les carnets de cet appareil et du compte diffèrent. Sauvegarde le carnet local avant de choisir la copie à conserver.') +
        '</p><button id="cloudKeepDevice">Utiliser le carnet de cet appareil</button>' +
        (conflict.remote ? ' <button id="cloudKeepRemote">Utiliser le carnet du compte</button>' : '') + '</article>' : '') +
      '</article><article class="cloud-section" aria-labelledby="cloudPhotosTitle"><h3 id="cloudPhotosTitle">Photos de lieux</h3>' +
      '<p class="muted">' + (photoState() ? 'La synchronisation des photos est activée sur cet appareil.' : 'Active la synchronisation pour retrouver tes photos de lieux sur tes autres appareils.') + '</p>' +
      (photoNotice ? '<p role="status">'+esc(photoNotice)+'</p>' : '') +
      '<button id="cloudPhotos">'+(photoState()?'Synchroniser les photos':'Activer la synchronisation des photos')+'</button>'+
      (photoConflict ? '<p>Exporte une sauvegarde JSON si tu souhaites conserver une copie avant de choisir.</p>'+
        '<button id="cloudKeepPhotoDevice">Garder les photos de cet appareil</button>'+
        (photoConflict.remote?' <button id="cloudKeepPhotoRemote">Garder les photos du compte</button>':'') : '')+
      '</article><article class="cloud-section" aria-labelledby="cloudGroupTitle"><h3 id="cloudGroupTitle">Groupe privé</h3>' +
      '<p class="muted">Tu choisis les observations que tu publies dans le groupe.</p>' +
      '<div class="cloud-actions"><button type="button" onclick="go(\'Observations partagées\')">Voir les observations partagées</button> <button type="button" id="cloudFeed">Actualiser le groupe</button></div>' +
      '<section class="cloud-subsection" aria-labelledby="cloudRosterTitle"><h4 id="cloudRosterTitle">Membres du groupe</h4>' +
      '<button type="button" id="cloudRoster">' + (roster?.length ? 'Actualiser la liste des membres' : 'Voir les membres') + '</button>' +
      '<p id="cloudRosterStatus" role="status"' + (rosterNotice ? '' : ' hidden') + '>' + esc(rosterNotice) + '</p>' +
      renderRoster(esc) + '</section>' +
      (member && localNotes.length ? '<section class="cloud-subsection"><h4>Publier depuis mon carnet</h4><label>Observation à partager<select id="cloudShareChoice">' +
        localNotes.map((note, i) => '<option value="' + i + '">' + esc(note.species + ' · ' + note.date + (note.sector ? ' · ' + note.sector : '')) + '</option>').join('') +
        '</select></label><label><input id="cloudShareComment" type="checkbox" style="width:auto"> Inclure le commentaire du carnet</label>' +
        '<label><input id="cloudSharePlace" type="checkbox" style="width:auto"> Inclure le nom du lieu</label>' +
        '<button id="cloudShare">Partager avec le groupe</button></section>' : member ? '<p>Enregistre une observation avec une espèce et une date pour la partager.</p>' : '') +
      (membersFeed.length ? '<div class="cloud-subsection"><h4>Publications récentes</h4><ul class="cloud-feed">' + membersFeed.map(entry => '<li>' + esc([entry.species, entry.observed_on, entry.sector].filter(Boolean).join(' · ')) +
        (entry.owner === session.user.id ? ' <button data-withdraw="' + esc(entry.id) + '">Retirer du groupe</button>' : '') + '</li>').join('') + '</ul></div>' : '') + '</article>' +
      (canInvite ? '<article class="cloud-section" aria-labelledby="cloudInviteTitle"><h3 id="cloudInviteTitle">Inviter un membre</h3><form id="cloudInviteForm">' +
        '<label>Adresse e-mail de la personne<input name="email" type="email" required maxlength="254"></label>' +
        '<button type="submit">Générer une invitation</button></form>' +
        (generatedInvite ? '<label>Lien à transmettre à la personne invitée<input id="cloudInviteUrl" type="url" readonly value="' +
          esc(generatedInvite) + '"></label><button id="cloudCopyInvite" type="button">Copier le lien</button>' : '') + '</article>' : '')
 + '</div>';
    const click = (id, action) => { const el = view.querySelector('#' + id); if (el) el.onclick = action; };
    updateInstallOffer();
    click('cloudInstallLater', hideInstallOffer);
    click('cloudInstallApp', async () => {
      if (!installPrompt || installRequested) return;
      installRequested = true;
      const prompt = installPrompt;
      try {
        const {outcome} = await prompt.prompt();
        if (outcome === 'accepted') hideInstallOffer();
      } catch {
        // Keep the browser menu instructions available if the native prompt fails.
      } finally {
        if (installPrompt === prompt) installPrompt = null;
        installRequested = false;
        updateInstallOffer();
      }
    });
    updateSyncIndicator();
    click('cloudPhotos', () => {
      if (!photoState() && !confirm('Synchroniser les photos de lieux avec ton compte privé ?')) return;
      run(() => syncPhotos(true), 'La synchronisation des photos est indisponible.', true, 'Synchronisation des photos en cours…');
    });
    click('cloudKeepPhotoDevice', () => {
      if (!confirm('Utiliser les photos de cet appareil pour ce compte ?')) return;
      run(() => resolvePhotos(true), 'Impossible de synchroniser les photos.', true, 'Synchronisation des photos en cours…');
    });
    click('cloudKeepPhotoRemote', () => {
      if (!confirm('Remplacer les photos de cet appareil par celles du compte ?')) return;
      run(() => resolvePhotos(false), 'Impossible de récupérer les photos.', true, 'Synchronisation des photos en cours…');
    });
    click('cloudSync', () => run(syncPrivate, 'Synchronisation indisponible. Le carnet reste sur cet appareil.', true, 'Synchronisation en cours…'));
    click('cloudLogout', () => {
      if (busy) return;
      sessionStorage.removeItem(sessionKey);
      session = null; roster = null; rosterNotice = ''; conflict = null; generatedInvite = ''; member = false; membersFeed = []; authorProfiles = []; sharedFeed = []; sharedLoaded = false; sharedNotice = ''; expandedAuthors.clear(); notice = ''; photoConflict = null; photoNotice = '';
      draw();
    });
    const resolution = view.querySelector('#cloudResolveItems');
    if (resolution) resolution.onsubmit = event => {
      event.preventDefault();
      const fields = new FormData(resolution);
      run(() => resolve(false, conflict.items.map((_, i) => fields.get('choice'+i))), 'Impossible d’appliquer les choix. Réessaie la synchronisation.', true, 'Synchronisation du carnet en cours…');
    };
    click('cloudKeepDevice', () => {
      if (conflict.remote && !confirm('Remplacer le carnet du compte par celui de cet appareil ?')) return;
      run(() => resolve(true), 'Le carnet de cet appareil est toujours disponible. Réessaie la synchronisation.', true, 'Synchronisation du carnet en cours…');
    });
    click('cloudKeepRemote', () => {
      if (!confirm('Remplacer le carnet de cet appareil par celui du compte ?')) return;
      run(() => resolve(false), 'Le carnet du compte n’a pas pu être chargé.', true, 'Synchronisation du carnet en cours…');
    });
    const inviteForm = view.querySelector('#cloudInviteForm');
    if (inviteForm) inviteForm.onsubmit = event => {
      event.preventDefault();
      if (busy) return;
      const email = new FormData(inviteForm).get('email').trim();
      generatedInvite = '';
      run(async () => {
        const result = await request('/functions/v1/roselieres-invite', {method:'POST',token:await token(),body:{email}});
        const link = new URL(result.link);
        if (link.protocol !== 'https:' || link.origin !== new URL(config.url).origin) throw Error('Lien inattendu');
        generatedInvite = link.href;
        notice = 'Invitation prête. Transmets le lien en privé à la personne invitée.';
      }, 'Invitation indisponible. Vérifie l’adresse. Pour un compte existant, utilise son compte actuel.');
    };
    click('cloudCopyInvite', async () => {
      const field = view.querySelector('#cloudInviteUrl');
      try {
        await navigator.clipboard.writeText(field.value);
        view.querySelector('#cloudCopyInvite').textContent = 'Lien copié';
      } catch {
        field.focus();
        field.select();
      }
    });
    click('cloudRoster', () => {
      if (busy) return;
      const button = view.querySelector('#cloudRoster');
      const status = view.querySelector('#cloudRosterStatus');
      button.disabled = true;
      status.hidden = false;
      status.textContent = 'Chargement des membres…';
      run(async () => {
        roster = null;
        try {
          roster = await api('rpc/pilot_group_members');
          rosterNotice = roster.length
            ? roster.length + (roster.length === 1 ? ' membre' : ' membres') + ' · Nouveau : arrivée dans les 30 derniers jours.'
            : 'Cette liste est réservée aux membres du groupe privé.';
        } catch {
          rosterNotice = 'Impossible de charger les membres. Réessaie dans un instant.';
        }
      }, 'Impossible de charger les membres.').then(() => document.getElementById('cloudRoster')?.focus());
    });
    click('cloudFeed', () => run(loadFeed, 'Le groupe est inaccessible pour le moment.'));
    click('cloudShare', () => {
      if (busy) return;
      const note = localNotes[Number(view.querySelector('#cloudShareChoice').value)];
      if (!note) return;
      const comment = view.querySelector('#cloudShareComment').checked ? note.comment : '';
      const place = view.querySelector('#cloudSharePlace').checked ? note.place : '';
      if (comment.length > 10000 || place.length > 300) {
        alert('Le commentaire ou le nom du lieu est trop long pour être partagé.');
        return;
      }
      const preview = [note.species, note.date, note.sector, place, comment].filter(Boolean).join('\n');
      if (!confirm('Publier dans le groupe privé ?\n\n' + preview)) return;
      run(async () => {
        const result = await api('pilot_observations?on_conflict=owner,source_log_id&select=id', { method: 'POST', body: {
          id: crypto.randomUUID(), source_log_id: note.sourceId(), species: note.species, observed_on: note.date, sector: note.sector,
          observed_species:note.observed, photographed_species:note.photographed, shared_comment:comment, shared_place:place
        }, prefer: 'resolution=ignore-duplicates,return=representation' });
        notice = result.length ? 'Observation partagée.' : 'Cette observation est déjà partagée.';
        try { await loadFeed(); } catch { /* The publication result is already known. */ }
      }, 'Le partage n’a pas pu être confirmé. Actualise le groupe avant de réessayer.');
    });
    view.querySelectorAll('[data-withdraw]').forEach(button => button.onclick = () => run(async () => {
      await api('pilot_observations?id=eq.' + encodeURIComponent(button.dataset.withdraw), { method: 'DELETE' });
      await loadFeed();
    }, 'Le retrait n’a pas pu être confirmé. Actualise le groupe avant de réessayer.'));
  }
  async function loadShared() {
    member = (await api('pilot_members?select=member')).length > 0;
    const entries = [];
    if (member) {
      authorProfiles = await api('pilot_author_profiles?select=owner,display_name');
      for (let offset = 0;; offset += 100) {
        const batch = await api('pilot_observations?select=id,owner,species,observed_on,sector,observed_species,photographed_species,shared_comment,shared_place&order=observed_on.desc,created_at.desc,id.desc&limit=100&offset=' + offset);
        entries.push(...batch);
        if (batch.length < 100) break;
      }
    } else authorProfiles = [];
    sharedFeed = entries;
    sharedLoaded = true;
  }
  function groupedAuthors(feed, profiles, ownId) {
    const names = new Map(profiles.map(profile => [profile.owner, profile.display_name]));
    const groups = new Map();
    for (const entry of feed) {
      if (!groups.has(entry.owner)) groups.set(entry.owner, []);
      groups.get(entry.owner).push(entry);
    }
    let unnamed = 0;
    return [...groups].map(([owner, entries]) => ({
      owner, entries,
      label: names.get(owner) || (owner === ownId ? 'Moi' : 'Membre ' + ++unnamed)
    }));
  }
  function drawShared(view) {
    const esc = local().escape;
    if (!session) {
      view.innerHTML = '<p>Connecte-toi pour consulter les observations de ton groupe privé.</p><button onclick="go(\'Compte\')">Compte et synchronisation</button>';
      return;
    }
    const displayName = authorProfiles.find(profile => profile.owner === session.user.id)?.display_name || '';
    const status = '<p role="status">' + esc(sharedNotice) + '</p>';
    const groups = member && sharedLoaded ? groupedAuthors(sharedFeed, authorProfiles, session.user.id) : [];
    view.innerHTML = '<button type="button" id="sharedRefresh">Actualiser</button> ' +
      '<button type="button" onclick="go(\'Compte\')">Partager une observation</button>' + status +
      (member && sharedLoaded ? '<form id="sharedAuthorForm"><label>Mon nom dans le groupe<input name="displayName" required maxlength="60" value="' +
        esc(displayName) + '" placeholder="Prénom ou pseudonyme"></label><button>Enregistrer mon nom</button></form>' +
        (groups.length ? '<h3>Publications par auteur</h3>' + groups.map(({owner,entries,label}) =>
          '<details class="carnet-group"' + (expandedAuthors.has(owner) ? ' open' : '') + '><summary>' +
          esc(label) + (owner === session.user.id && label !== 'Moi' ? ' (moi)' : '') +
          ' <small>(' + entries.length + (entries.length === 1 ? ' publication' : ' publications') + ')</small></summary><ul>' +
          entries.map(entry => '<li><button type="button" class="result" data-shared-entry="' + esc(entry.id) + '">' +
            esc([entry.species,entry.observed_on,entry.sector].filter(Boolean).join(' · ')) + '</button>' +
            (entry.owner === session.user.id ? ' <button type="button" data-shared-withdraw="' + esc(entry.id) + '">Retirer du groupe</button>' : '') +
            '</li>').join('') + '</ul></details>').join('') : '<p>Aucune observation partagée dans le groupe.</p>') :
        sharedLoaded ? '<p>Cette page est réservée aux membres du groupe privé.</p>' : '');
    view.querySelector('#sharedRefresh').onclick = refreshShared;
    const profileForm = view.querySelector('#sharedAuthorForm');
    if (profileForm) profileForm.onsubmit = event => {
      event.preventDefault();
      const displayName = new FormData(profileForm).get('displayName').trim();
      if (!displayName) { sharedNotice = 'Indique un prénom ou un pseudonyme.'; draw(); return; }
      runShared(async () => {
        await api('pilot_author_profiles?on_conflict=owner', {method:'POST',
          body:{owner:session.user.id,display_name:displayName},prefer:'resolution=merge-duplicates,return=minimal'});
        await loadShared();
        sharedNotice = 'Nom d’affichage enregistré.';
      });
    };
    view.querySelectorAll('details').forEach((section, index) => section.ontoggle = () => {
      const owner = groups[index].owner;
      if (section.open) expandedAuthors.add(owner);
      else expandedAuthors.delete(owner);
    });
    view.querySelectorAll('[data-shared-entry]').forEach(button => button.onclick = () => {
      const group = groups.find(({entries}) => entries.some(entry => entry.id === button.dataset.sharedEntry));
      const entry = group?.entries.find(entry => entry.id === button.dataset.sharedEntry);
      if (entry) openSharedEntry(entry, group.label);
    });
    view.querySelectorAll('[data-shared-withdraw]').forEach(button => button.onclick = () => {
      if (!confirm('Retirer cette observation du groupe ? Elle reste dans ton carnet.')) return;
      runShared(async () => {
        await api('pilot_observations?id=eq.' + encodeURIComponent(button.dataset.sharedWithdraw), {method:'DELETE'});
        await loadShared();
        sharedNotice = 'Publication retirée du groupe.';
      });
    });
  }
  function openSharedEntry(entry, author) {
    const esc = local().escape;
    const observed = entry.observed_species ?? [];
    const photographed = entry.photographed_species ?? [];
    const legacy = !observed.length && !photographed.length;
    const tiles = (title, names) => names.length
      ? '<h3>' + title + '</h3><div class="species-grid">' + names.map(local().sharedSpeciesTile).join('') + '</div>' : '';
    const dialog = local().openSharedCard('<h2 id="sharedEntryTitle">Observation partagée</h2><p>' + esc(author) +
      ' · <time datetime="' + esc(entry.observed_on) + '">' + esc(entry.observed_on.split('-').reverse().join('/')) + '</time></p>' +
      (entry.sector ? '<p>Territoire · ' + esc(entry.sector) + '</p>' : '') +
      (entry.shared_place ? '<p>Lieu · ' + esc(entry.shared_place) + '</p>' : '') +
      tiles('Espèces observées', legacy ? entry.species.split(/,\s*/).filter(Boolean) : observed) +
      tiles('Espèces photographiées', photographed) +
      (entry.shared_comment ? '<h3>Commentaire</h3><p class="shared-comment">' + esc(entry.shared_comment) + '</p>' : ''));
    dialog.setAttribute('aria-labelledby', 'sharedEntryTitle');
  }
  window.refreshRoselieresSharedCount = async () => {
    const tile = document.getElementById('homeSharedCount');
    const owner = session?.user.id;
    if (!tile || !owner || busy || !navigator.onLine) return;
    try {
      const count = await api('rpc/pilot_shared_observation_count');
      if (!tile.isConnected || session?.user.id !== owner || !Number.isSafeInteger(count)) return;
      tile.textContent = count + (count === 1 ? ' observation partagée' : ' observations partagées');
    } catch { /* Leave the tile usable when the count is temporarily unavailable. */ }
  };
  function runShared(action) {
    if (busy) {
      sharedNotice = 'Une opération est en cours. Tu peux actualiser dans un instant.';
      draw();
      return;
    }
    sharedNotice = 'Chargement du groupe…';
    draw();
    run(async () => {
      try { await action(); }
      catch { sharedNotice = 'Impossible de terminer l’opération. Réessaie dans un instant.'; }
    }, '');
  }
  function refreshShared() {
    runShared(async () => { await loadShared(); sharedNotice = ''; });
  }
  window.openRoselieresShared = () => {
    draw();
    if (session) refreshShared();
  };
  const syncOnline = () => {
    const previousNotice = notice;
    const previousBase = localStorage.getItem(anchorKey + 'Base');
    const previousConflict = conflict;
    const previousPhotoNotice = photoNotice;
    if (session && authMode !== 'newPassword' && navigator.onLine && document.visibilityState === 'visible' && !staleTab && !local().editing())
      run(syncPrivate, 'Synchronisation indisponible. Le carnet reste sur cet appareil.', ()=>localStorage.getItem(anchorKey + 'Base')!==previousBase||notice!==previousNotice||conflict!==previousConflict||photoNotice!==previousPhotoNotice, 'Synchronisation en cours…');
  };
  window.addEventListener('storage', event => {
    if (['reedLogs', 'reedTrips', 'reedSites', 'reedSiteDetails', 'reedSitePhotos', anchorKey, photoKey].includes(event.key)) staleTab = true;
  });
  window.addEventListener('online', syncOnline);
  window.addEventListener('focus', syncOnline);
  setInterval(syncOnline, 20000);
  window.openRoselieresCloud = () => { draw(); syncOnline(); };
  if (recoveryToken || notice) local().openAccount();
  else window.refreshRoselieresSharedCount();
})();
