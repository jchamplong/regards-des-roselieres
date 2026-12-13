(() => {
  'use strict';
  const config = window.rozelieresCloudConfig;
  const sessionKey = 'reedCloudSession';
  const anchorKey = 'reedCloudAnchor';
  let session;
  let busy = false;
  let conflict;
  let notice = '';
  let membersFeed = [];
  let member = false;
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
    return response.status === 204 ? null : response.json();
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
        session = null;
      }
      throw error;
    }
  }
  const api = async (path, options) => request('/rest/v1/' + path, { ...options, token: await token() });
  const notebook = async () => (await api('private_notebooks?select=revision,snapshot&limit=1'))[0] ?? null;
  function setAnchor(revision, hash) {
    localStorage.setItem(anchorKey, JSON.stringify({ owner: session.user.id, revision, hash }));
  }
  async function upload(value, row, hash) {
    const payload = { revision: (row?.revision ?? 0) + 1, snapshot: value };
    const saved = await api('private_notebooks' + (row ? '?revision=eq.' + row.revision : ''), {
      method: row ? 'PATCH' : 'POST', body: payload, prefer: 'return=representation'
    });
    if (saved.length !== 1) throw new Error('Le carnet distant vient de changer.');
    setAnchor(saved[0].revision, hash);
  }
  async function sync() {
    if (staleTab || local().editing()) return;
    if (conflict) return;
    const anchor = readStored(localStorage, anchorKey);
    if (anchor && anchor.owner !== session.user.id) throw new Error('Ce carnet est associé à un autre compte.');
    const value = snapshot();
    const [remote, hash] = await Promise.all([notebook(), digest(value)]);
    if (snapshot() !== value || local().editing() || staleTab) return;
    if (!remote && !anchor) {
      conflict = { remote, value, first: true };
    } else if (remote?.snapshot === value) {
      setAnchor(remote.revision, hash);
    } else if (remote && (!anchor && empty(JSON.parse(value)) || anchor?.hash === hash)) {
      const remoteHash = await digest(remote.snapshot);
      if (snapshot() !== value || local().editing() || staleTab) return;
      local().apply(JSON.parse(remote.snapshot));
      setAnchor(remote.revision, remoteHash);
    } else if (anchor && remote?.revision === anchor.revision) {
      await upload(value, remote, hash);
    } else {
      conflict = { remote, value, first: false };
    }
    notice = conflict ? '' : 'Carnet synchronisé.';
  }
  async function resolve(useDevice) {
    const pending = conflict;
    if (!pending || staleTab || local().editing()) return;
    const remote = await notebook();
    if (remote?.revision !== pending.remote?.revision || snapshot() !== pending.value) {
      conflict = null;
      await sync();
      return;
    }
    const value = useDevice ? pending.value : remote.snapshot;
    const hash = await digest(value);
    if (snapshot() !== pending.value || local().editing() || staleTab) return;
    if (useDevice) await upload(value, remote, hash);
    else {
      local().apply(JSON.parse(value));
      setAnchor(remote.revision, hash);
    }
    conflict = null;
    notice = 'Carnet synchronisé.';
  }
  async function run(action, failure, refresh = true) {
    if (busy) return;
    busy = true;
    try { await action(); }
    catch (error) {
      notice = failure;
      if (error.status === 409) notice = 'Une autre machine vient de modifier le carnet. Relance la synchronisation.';
    } finally { busy = false; if (refresh === true || typeof refresh === 'function' && refresh()) draw(); }
  }
  async function loadFeed() {
    const membership = await api('pilot_members?select=member');
    member = membership.length > 0;
    membersFeed = await api('pilot_observations?select=id,owner,species,observed_on,sector&order=created_at.desc&limit=100');
  }
  function draw() {
    const view = document.getElementById('cloudPanel');
    if (!view) return;
    const esc = local().escape;
    const status = '<p role="status">' + esc(notice) + '</p>';
    if (!config?.url || !config?.key) {
      view.innerHTML = '<p>La synchronisation et le partage seront disponibles après activation du service du pilote.</p>';
      return;
    }
    if (!session) {
      view.innerHTML = status + '<form id="cloudLogin"><label>Adresse e-mail<input name="email" required type="email" autocomplete="username"></label><label>Mot de passe<input name="password" required type="password" autocomplete="current-password"></label><button>Se connecter</button></form>';
      view.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        event.currentTarget.reset();
        run(async () => {
          const value = await request('/auth/v1/token?grant_type=password', {
            method: 'POST', body: { email: fields.get('email'), password: fields.get('password') }
          });
          const anchor = readStored(localStorage, anchorKey);
          if (anchor && anchor.owner !== value.user.id) {
            notice = 'Ce carnet est associé à un autre compte. Utilise un profil de navigateur distinct.';
            return;
          }
          keepSession(value);
          notice = 'Compte connecté.';
          await sync();
        }, 'Connexion ou synchronisation indisponible. Vérifie le réseau et tes identifiants.');
      };
      return;
    }
    const localNotes = local().shares();
    view.innerHTML = '<p>' + esc(session.user.email) + '</p>' + status +
      (staleTab ? '<p>Un autre onglet a modifié le carnet. Recharge cette page pour reprendre la synchronisation.</p>' : '') +
      '<button type="button" id="cloudSync">Synchroniser</button> <button type="button" id="cloudLogout">Se déconnecter</button>' +
      (conflict ? '<article><p>' + (conflict.first
        ? 'Premier envoi. Souhaites-tu copier le carnet de cet appareil vers ton compte ?'
        : 'Les carnets de cet appareil et du compte diffèrent. Sauvegarde le carnet local avant de choisir la copie à conserver.') +
        '</p><button id="cloudKeepDevice">Utiliser le carnet de cet appareil</button>' +
        (conflict.remote ? ' <button id="cloudKeepRemote">Utiliser le carnet du compte</button>' : '') + '</article>' : '') +
      '<h3>Groupe privé</h3><button id="cloudFeed">Actualiser le groupe</button>' +
      (member && localNotes.length ? '<label>Observation à partager<select id="cloudShareChoice">' +
        localNotes.map((note, i) => '<option value="' + i + '">' + esc(note.species + ' · ' + note.date + (note.sector ? ' · ' + note.sector : '')) + '</option>').join('') +
        '</select></label><button id="cloudShare">Partager avec le groupe</button>' : '') +
      '<ul>' + membersFeed.map(entry => '<li>' + esc([entry.species, entry.observed_on, entry.sector].filter(Boolean).join(' · ')) +
        (entry.owner === session.user.id ? ' <button data-withdraw="' + esc(entry.id) + '">Retirer du groupe</button>' : '') + '</li>').join('') + '</ul>';
    const click = (id, action) => { const el = view.querySelector('#' + id); if (el) el.onclick = action; };
    click('cloudSync', () => run(sync, 'Synchronisation indisponible. Le carnet reste sur cet appareil.'));
    click('cloudLogout', () => {
      if (busy) return;
      sessionStorage.removeItem(sessionKey);
      session = null; conflict = null; member = false; membersFeed = []; notice = '';
      draw();
    });
    click('cloudKeepDevice', () => {
      if (conflict.remote && !confirm('Remplacer le carnet du compte par celui de cet appareil ?')) return;
      run(() => resolve(true), 'Le carnet de cet appareil est toujours disponible. Réessaie la synchronisation.');
    });
    click('cloudKeepRemote', () => {
      if (!confirm('Remplacer le carnet de cet appareil par celui du compte ?')) return;
      run(() => resolve(false), 'Le carnet du compte n’a pas pu être chargé.');
    });
    click('cloudFeed', () => run(loadFeed, 'Le groupe est inaccessible pour le moment.'));
    click('cloudShare', () => {
      const note = localNotes[Number(view.querySelector('#cloudShareChoice').value)];
      if (!note || !confirm('Partager avec le groupe : ' + [note.species, note.date, note.sector].filter(Boolean).join(' · ') + ' ?')) return;
      run(async () => {
        await api('pilot_observations', { method: 'POST', body: {
          id: crypto.randomUUID(), species: note.species, observed_on: note.date, sector: note.sector
        }, prefer: 'return=minimal' });
        notice = 'Observation partagée.';
        try { await loadFeed(); } catch { notice = 'Observation partagée. Actualise le groupe pour la voir.'; }
      }, 'Le partage n’a pas pu être confirmé. Actualise le groupe avant de réessayer.');
    });
    view.querySelectorAll('[data-withdraw]').forEach(button => button.onclick = () => run(async () => {
      await api('pilot_observations?id=eq.' + encodeURIComponent(button.dataset.withdraw), { method: 'DELETE' });
      await loadFeed();
    }, 'Le retrait n’a pas pu être confirmé. Actualise le groupe avant de réessayer.'));
  }
  const syncOnline = () => {
    const previousNotice = notice;
    const previousConflict = conflict;
    if (session && navigator.onLine && document.visibilityState === 'visible')
      run(sync, 'Synchronisation indisponible. Le carnet reste sur cet appareil.', ()=>notice!==previousNotice||conflict!==previousConflict);
  };
  window.addEventListener('storage', event => {
    if (['reedLogs', 'reedTrips', 'reedSites', 'reedSiteDetails', anchorKey].includes(event.key)) staleTab = true;
  });
  window.addEventListener('online', syncOnline);
  window.addEventListener('focus', syncOnline);
  setInterval(syncOnline, 20000);
  window.openRoselieresCloud = () => { draw(); syncOnline(); };
})();
