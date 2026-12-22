/* ===== Mode revue client : pastilles + remarques ===== */
(() => {
  const API = /claude/i.test(location.hostname) ? '' : 'https://script.google.com/macros/s/AKfycbzi_18CsxdciGezke7QpzpPbufzAd5vbaE-YoHvxOpNu0W3jwmvCgsOIqFMUuIeLr3D/exec'; // URL de l'application Web Google Apps Script (remarques partagées sans compte)
  const LK = 'tamad_revue_v2', NK = 'tamad_revue_nom';
  const ST = { keep: ['Garder', '✓'], edit: ['Modifier', '✎'], drop: ['Retirer', '✕'] };
  const PAGES = { '': 'Accueil', association: "L'association", formations: 'Formations', formation: 'Fiche formation', intervenants: 'Intervenants', intervenant: 'Fiche intervenant', congres: 'Congrès & Événements', contact: 'Contact', inscription: 'Inscription', confirmation: 'Confirmation', 'espace-participant': 'Espace participant', admin: 'Espace admin' };
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let notes = [], mode = 'local', col = null, unsub = null, writable = true, picking = false, showPins = true, open = false, filter = 'all';
  const route = () => (location.hash || '#/').replace(/^#\/?/, '');
  const pageName = r => { const p = r.split('/'); const n = PAGES[p[0]] || p[0]; return p[1] && p[0] !== 'association' ? `${n} · ${p[1]}` : n; };

  /* ---- UI ---- */
  const root = document.createElement('div'); root.id = 'rv-root';
  root.innerHTML = `
   <button type="button" id="rv-fab" aria-expanded="false"><span class="rv-ic">${'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>'}</span><span>Remarques</span><b id="rv-count">0</b></button>
   <button type="button" id="rv-add" title="Ajouter une remarque">+</button>
   <div id="rv-layer" aria-hidden="true"></div>
   <div id="rv-pickbar" role="status"><span class="dot"></span>Cliquez sur l'élément à commenter <kbd>Échap</kbd> pour annuler <button type="button" id="rv-cancel">Annuler</button></div>
   <div id="rv-hl"></div>
   <form id="rv-pop" autocomplete="off"><p class="rv-k" id="rv-pk">Nouvelle remarque</p><p class="rv-target" id="rv-target"></p>
    <div class="rv-st" role="radiogroup" aria-label="Décision">${Object.entries(ST).map(([k, v]) => `<label class="s-${k}"><input type="radio" name="rvst" value="${k}"${k === 'edit' ? ' checked' : ''}><span>${v[1]} ${v[0]}</span></label>`).join('')}</div>
    <textarea id="rv-txt" rows="4" placeholder="Votre remarque (facultatif pour « Garder »)"></textarea>
    <input id="rv-name" placeholder="Votre nom" maxlength="40">
    <div class="rv-act"><button type="button" id="rv-del" class="ghost">Supprimer</button><span></span><button type="button" id="rv-close" class="ghost">Annuler</button><button type="submit" class="pri">Enregistrer</button></div></form>
   <aside id="rv-panel" aria-label="Remarques sur le site"><header><div><p class="rv-k">Revue du site</p><h3>Remarques</h3></div><button type="button" id="rv-x" aria-label="Fermer">✕</button></header>
    <p id="rv-mode"></p>
    <div class="rv-tools"><button type="button" id="rv-new" class="pri">+ Ajouter une remarque</button><label class="rv-sw"><input type="checkbox" id="rv-pins" checked><span>Pastilles</span></label></div>
    <div class="rv-filt" id="rv-filt"></div>
    <div id="rv-list"></div>
    <footer><button type="button" id="rv-copy" class="dark">Copier le récapitulatif</button><p id="rv-copied"></p><textarea id="rv-copytxt" readonly></textarea></footer></aside>`;
  document.body.appendChild(root);
  const $r = id => document.getElementById(id);
  const fab = $r('rv-fab'), panel = $r('rv-panel'), pop = $r('rv-pop'), layer = $r('rv-layer'), hl = $r('rv-hl');
  $r('rv-name').value = lsGet(NK, '');

  /* ---- Stockage ---- */
  const sorted = () => notes.slice().sort((a, b) => (a.created || 0) - (b.created || 0));
  function setMode(m) { mode = m; $r('rv-mode').innerHTML = m === 'shared' ? '<span class="ok"></span>Partagées en direct : TAMAD et vous voyez les mêmes remarques.' : '<span></span>Enregistrées sur cet appareil. Quand vous avez fini, copiez le récapitulatif et envoyez-le.'; }
  setMode('local'); notes = lsGet(LK, []);
  async function api(body) {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(); if (!j.ok) throw new Error(j.error || 'erreur'); return j;
  }
  async function pull() {
    try { const r = await fetch(API + '?action=list&t=' + Date.now()); const j = await r.json(); if (!j.ok) throw 0;
      if (mode !== 'shared') { const local = lsGet(LK, []); setMode('shared'); for (const n of local) if (!j.notes.some(x => x.id === n.id)) await api({ action: 'save', note: n }).catch(() => {}); lsSet(LK, []); }
      const fresh = Date.now() - 20000; const keep = notes.filter(n => (n._t || 0) > fresh && !j.notes.some(x => x.id === n.id));
      if (!pop.classList.contains('on')) { notes = j.notes.concat(keep); render(); } }
    catch (e) { if (mode === 'shared') { $r('rv-mode').innerHTML = '<span></span>Connexion interrompue, nouvel essai dans quelques secondes…'; } }
  }
  async function save(n) {
    if (API) {
      const loc = Object.assign({}, n, { _t: Date.now() }); const i = notes.findIndex(x => x.id === n.id); if (i < 0) notes.push(loc); else notes[i] = loc; render();
      try { await api({ action: 'save', note: n }); setMode('shared'); } catch (e) { lsSet(LK, notes); $r('rv-mode').innerHTML = '<span></span>Remarque gardée sur cet appareil : le serveur ne répond pas. Elle sera envoyée au prochain chargement.'; }
      return;
    }
    if (col && writable) {
      try { await col.doc(n.id).set(n); if (mode !== 'shared') setMode('shared'); return; }
      catch (e) { writable = false; if (unsub) unsub(); setMode('local'); notes = notes.slice(); }
    }
    const i = notes.findIndex(x => x.id === n.id); if (i < 0) notes.push(n); else notes[i] = n; lsSet(LK, notes); render();
  }
  async function remove(id) {
    if (API) { notes = notes.filter(x => x.id !== id); render(); try { await api({ action: 'delete', id }); } catch (e) {} return; }
    if (col && writable) { try { await col.doc(id).delete(); return; } catch (e) { writable = false; if (unsub) unsub(); setMode('local'); } }
    notes = notes.filter(x => x.id !== id); lsSet(LK, notes); render();
  }
  function startSync(db) {
    col = db.collection('revue');
    unsub = col.onSnapshot(s => {
      if (!writable) return;
      if (mode !== 'shared') {
        const local = lsGet(LK, []); setMode('shared');
        local.forEach(n => { if (!s.docs.some(d => d.id === n.id)) col.doc(n.id).set(n).catch(() => {}); });
      }
      notes = s.docs.map(d => Object.assign({ id: d.id }, d.data())); render();
    }, () => { col = null; setMode('local'); notes = lsGet(LK, []); render(); });
  }
  if (API) { pull(); setInterval(pull, 10000); addEventListener('focus', pull); }
  else (async () => {
    let t = 0;
    while (!(window.claude && typeof window.claude.use === 'function') && t < 40) { await new Promise(r => setTimeout(r, 250)); t++; }
    if (!(window.claude && window.claude.use)) return;
    try { const db = await window.claude.use('db'); if (db) startSync(db); } catch (e) {}
  })();

  /* ---- Ancrage ---- */
  const skip = el => !el || el === document.body || el.closest('#rv-root,#mailfab,#drawer,#modal,#toasts');
  function selOf(el) {
    const parts = [];
    while (el && el !== document.body && el.nodeType === 1) {
      if (el.id && !/^(f_|countdown)/.test(el.id) && document.querySelectorAll('#' + CSS.escape(el.id)).length === 1) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let i = 1, s = el; while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) i++;
      parts.unshift(el.tagName.toLowerCase() + ':nth-of-type(' + i + ')'); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  const labelOf = el => { const t = (el.getAttribute('alt') || el.getAttribute('aria-label') || el.innerText || '').replace(/\s+/g, ' ').trim(); return t ? (t.length > 70 ? t.slice(0, 70) + '…' : t) : el.tagName === 'IMG' ? 'Image' : 'Élément ' + el.tagName.toLowerCase(); };
  const find = n => { try { return n.sel ? document.querySelector(n.sel) : null; } catch (e) { return null; } };

  /* ---- Pastilles ---- */
  function placePins() {
    layer.innerHTML = ''; if (!showPins) return;
    const r = route(); let k = 0;
    sorted().forEach((n, idx) => {
      if (n.route !== r) return; const el = find(n); if (!el) return;
      const b = el.getBoundingClientRect(); if (!b.width && !b.height) return;
      const p = document.createElement('button'); p.type = 'button'; p.className = 'rv-pin s-' + n.st + (n.done ? ' done' : ''); p.textContent = idx + 1;
      p.style.left = (b.left + scrollX + b.width * (n.x ?? .5)) + 'px'; p.style.top = (b.top + scrollY + b.height * (n.y ?? .5)) + 'px';
      p.title = (ST[n.st] || ST.edit)[0] + (n.txt ? ' — ' + n.txt : ''); p.onclick = e => { e.stopPropagation(); edit(n.id); };
      layer.appendChild(p); k++;
    });
  }
  let raf = 0; const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(placePins); };
  addEventListener('resize', schedule); addEventListener('hashchange', () => { setTimeout(schedule, 450); setTimeout(schedule, 1500); });
  new ResizeObserver(schedule).observe(document.body);

  /* ---- Liste ---- */
  function render() {
    $r('rv-count').textContent = notes.length; fab.classList.toggle('has', notes.length > 0);
    const c = { all: notes.length, keep: 0, edit: 0, drop: 0 }; notes.forEach(n => c[n.st] = (c[n.st] || 0) + 1);
    $r('rv-filt').innerHTML = [['all', 'Toutes'], ['keep', 'Garder'], ['edit', 'Modifier'], ['drop', 'Retirer']].map(f => `<button type="button" data-f="${f[0]}" class="${filter === f[0] ? 'on' : ''} f-${f[0]}">${f[1]} <i>${c[f[0]] || 0}</i></button>`).join('');
    const list = sorted().map((n, i) => [n, i]).filter(([n]) => filter === 'all' || n.st === filter);
    const groups = {}; list.forEach(([n, i]) => (groups[pageName(n.route)] = groups[pageName(n.route)] || []).push([n, i]));
    $r('rv-list').innerHTML = list.length ? Object.entries(groups).map(([g, items]) => `<section><h4>${E(g)}</h4>${items.map(([n, i]) => `<article class="rv-it s-${n.st}${n.done ? ' done' : ''}" data-id="${E(n.id)}"><span class="no">${i + 1}</span><div><p class="tg"><b>${(ST[n.st] || ST.edit)[0]}</b> · ${E(n.label)}</p>${n.txt ? `<p class="tx">${E(n.txt)}</p>` : ''}<p class="mt">${E(n.who || 'Anonyme')} · ${new Date(n.created).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${n.done ? ' · <em>traitée</em>' : ''}</p></div><div class="ac"><button type="button" data-go="${E(n.id)}" title="Voir sur le site">Voir</button><button type="button" data-done="${E(n.id)}" title="Marquer comme traitée">${n.done ? 'Rouvrir' : 'Traitée'}</button></div></article>`).join('')}</section>`).join('') : `<div class="rv-empty"><p>Aucune remarque pour l'instant.</p><p>Cliquez sur « + Ajouter une remarque », puis sur n'importe quel élément du site : une photo, un titre, un bouton, une section.</p></div>`;
    schedule();
  }
  $r('rv-filt').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; render(); } };
  $r('rv-list').onclick = e => {
    const g = e.target.closest('[data-go]'), d = e.target.closest('[data-done]');
    if (d) { const n = notes.find(x => x.id === d.dataset.done); if (n) save(Object.assign({}, n, { done: !n.done })); return; }
    if (g) { const n = notes.find(x => x.id === g.dataset.go); if (!n) return; const go = () => { const el = find(n); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); flash(el); } };
      if (route() !== n.route) { location.hash = '#/' + n.route; setTimeout(go, 700); } else go(); if (innerWidth < 900) togglePanel(false); }
  };
  function flash(el) { const b = el.getBoundingClientRect(); hl.style.cssText = `display:block;left:${b.left + scrollX - 6}px;top:${b.top + scrollY - 6}px;width:${b.width + 12}px;height:${b.height + 12}px`; hl.classList.add('flash'); setTimeout(() => { hl.classList.remove('flash'); hl.style.display = 'none'; }, 1600); }

  /* ---- Panneau ---- */
  function togglePanel(v) { open = v == null ? !open : v; panel.classList.toggle('on', open); fab.setAttribute('aria-expanded', open); document.body.classList.toggle('rv-open', open); }
  fab.onclick = () => togglePanel(); $r('rv-x').onclick = () => togglePanel(false);
  $r('rv-pins').onchange = e => { showPins = e.target.checked; schedule(); };

  /* ---- Sélection d'un élément ---- */
  let target = null, editing = null, pt = { x: .5, y: .5 };
  function startPick() { picking = true; document.body.classList.add('rv-picking'); if (innerWidth < 900) togglePanel(false); closePop(); }
  function stopPick() { picking = false; document.body.classList.remove('rv-picking'); hl.style.display = 'none'; }
  $r('rv-add').onclick = startPick; $r('rv-new').onclick = startPick; $r('rv-cancel').onclick = stopPick;
  document.addEventListener('mousemove', e => {
    if (!picking) return; const el = document.elementFromPoint(e.clientX, e.clientY); if (skip(el)) { hl.style.display = 'none'; return; }
    const b = el.getBoundingClientRect(); hl.style.cssText = `display:block;left:${b.left + scrollX}px;top:${b.top + scrollY}px;width:${b.width}px;height:${b.height}px`;
  }, true);
  document.addEventListener('click', e => {
    if (!picking) return; const el = e.target; if (el.closest && el.closest('#rv-root')) return;
    e.preventDefault(); e.stopPropagation(); if (skip(el)) return;
    const b = el.getBoundingClientRect(); pt = { x: b.width ? Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)) : .5, y: b.height ? Math.min(1, Math.max(0, (e.clientY - b.top) / b.height)) : .5 };
    target = el; stopPick(); openPop(null, e.clientX, e.clientY);
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (picking) stopPick(); else if (pop.classList.contains('on')) closePop(); else if (open) togglePanel(false); } });

  function openPop(n, cx, cy) {
    editing = n; pop.classList.add('on');
    $r('rv-pk').textContent = n ? 'Remarque n° ' + (sorted().findIndex(x => x.id === n.id) + 1) : 'Nouvelle remarque';
    $r('rv-target').textContent = n ? n.label : labelOf(target);
    pop.querySelector(`input[value="${n ? n.st : 'edit'}"]`).checked = true;
    $r('rv-txt').value = n ? n.txt || '' : ''; $r('rv-del').style.visibility = n ? 'visible' : 'hidden';
    const w = Math.min(360, innerWidth - 24); let l = Math.min(innerWidth - w - 12, Math.max(12, cx - w / 2)), t = cy + 16;
    if (t + 330 > innerHeight) t = Math.max(12, cy - 346);
    pop.style.left = l + 'px'; pop.style.top = t + 'px'; setTimeout(() => $r('rv-txt').focus(), 30);
  }
  function closePop() { pop.classList.remove('on'); editing = null; target = null; }
  function edit(id) { const n = notes.find(x => x.id === id); if (!n) return; const el = find(n); const b = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 }; openPop(n, b.left + b.width * (n.x ?? .5), b.top + b.height * (n.y ?? .5)); }
  $r('rv-close').onclick = closePop;
  $r('rv-del').onclick = () => { if (editing) { remove(editing.id); closePop(); } };
  pop.onsubmit = e => {
    e.preventDefault(); const who = $r('rv-name').value.trim(); lsSet(NK, who);
    const st = pop.querySelector('input[name=rvst]:checked').value, txt = $r('rv-txt').value.trim();
    const n = editing ? Object.assign({}, editing, { st, txt, who: who || editing.who }) :
      { id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), route: route(), sel: selOf(target), label: labelOf(target), x: +pt.x.toFixed(3), y: +pt.y.toFixed(3), st, txt, who, created: Date.now(), done: false };
    save(n); closePop(); if (!open) { fab.classList.add('pulse'); setTimeout(() => fab.classList.remove('pulse'), 900); }
  };

  /* ---- Récapitulatif ---- */
  $r('rv-copy').onclick = async () => {
    const lines = ['Remarques sur le site TAMAD — ' + new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), ''];
    const groups = {}; sorted().forEach((n, i) => (groups[pageName(n.route)] = groups[pageName(n.route)] || []).push([n, i]));
    Object.entries(groups).forEach(([g, items]) => { lines.push('— ' + g.toUpperCase()); items.forEach(([n, i]) => lines.push(`${i + 1}. [${(ST[n.st] || ST.edit)[0]}] ${n.label}${n.txt ? ' : ' + n.txt : ''}${n.who ? ' (' + n.who + ')' : ''}`)); lines.push(''); });
    const txt = lines.join('\n'); const ta = $r('rv-copytxt'); ta.value = txt;
    try { await navigator.clipboard.writeText(txt); $r('rv-copied').textContent = 'Copié. Collez-le dans votre note partagée ou un message.'; ta.classList.remove('on'); }
    catch (e) { ta.classList.add('on'); ta.select(); $r('rv-copied').textContent = 'Sélectionnez le texte ci-dessous et copiez-le (⌘C / Ctrl+C).'; }
  };
  render();
})();
