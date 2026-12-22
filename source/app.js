const SS = (() => { const m = {}; const ok = (() => { try { sessionStorage.setItem('_t', '1'); sessionStorage.removeItem('_t'); return true; } catch (e) { return false; } })(); return { getItem: k => { try { return ok ? sessionStorage.getItem(k) : (k in m ? m[k] : null); } catch (e) { return m[k] ?? null; } }, setItem: (k, v) => { m[k] = String(v); try { ok && sessionStorage.setItem(k, v); } catch (e) {} }, removeItem: k => { delete m[k]; try { ok && sessionStorage.removeItem(k); } catch (e) {} } }; })();
/* ===================== STOCKAGE (démo locale) ===================== */
const KEY = 'tamad_site_demo_v1';
const Store = {
  s: null,
  load() {
    try { this.s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { this.s = null; }
    if (!this.s) this.s = this.seed();
    return this.s;
  },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch (e) {} },
  reset() { this.s = this.seed(); this.save(); },
  seed() {
    const now = Date.now();
    const s = { regs: [], mails: [], fx: {}, seq: 3 };
    const mk = (n, f, first, last, email, pay, paid, mode, days) => ({
      ref: 'TAMAD-27-' + String(n).padStart(4, '0'), demo: true, formation: f, created: now - days * 864e5,
      civ: 'Dr', first, last, email, phone: '+216 20 000 00' + n, whatsapp: '', country: 'Tunisie', city: 'Tunis',
      profile: 'Omnipraticien(ne)', practice: '', address: '', order: '', exp: '3 à 10 ans', expect: '',
      payMethod: 'Virement bancaire', billing: '', newsletter: true,
      pay, paid, status: mode === 'waitlist' ? 'waitlist' : mode === 'preinscription' ? 'preinscription' : pay === 'paid' ? 'confirmed' : pay === 'cancelled' || pay === 'refunded' ? 'cancelled' : 'received',
      history: [{ at: now - days * 864e5, txt: 'Demande reçue' }]
    });
    s.regs.push(mk(1, 'bonded-ceramic-veneers', 'Yasmine', 'Démo', 'yasmine.demo@exemple.tn', 'paid', 2500, 'inscription', 6));
    s.regs.push(mk(2, 'bonded-ceramic-veneers', 'Karim', 'Démo', 'karim.demo@exemple.tn', 'pending', 0, 'inscription', 2));
    s.regs.push(mk(3, 'endotrip', 'Ines', 'Démo', 'ines.demo@exemple.tn', 'partial', 500, 'inscription', 4));
    return s;
  }
};
const fx = id => Object.assign({}, FORMATIONS.find(f => f.id === id) || {}, (Store.s.fx || {})[id] || {});
const allF = () => FORMATIONS.map(f => fx(f.id));

/* ===================== UTILITAIRES ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => n == null || n === '' ? null : Number(n).toLocaleString('fr-FR').replace(/ |\s/g, ' ') + ' TND';
const dfmt = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const dtfmt = t => new Date(t).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const I = {
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  ext: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3F6303" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3F6303" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  pin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3F6303" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ACD1E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3.5l2 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A477" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5E5E5A" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  fb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/></svg>',
  ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
  li: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9.5V19M5 5.5v.01M9.5 19v-9.5M9.5 13.5a3.5 3.5 0 0 1 7 0V19"/></svg>'
};
function toast(html, action) {
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = '<div>' + html + (action ? '<br><button type="button">' + esc(action.label) + '</button>' : '') + '</div>';
  if (action) t.querySelector('button').onclick = () => { action.fn(); t.remove(); };
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 7000);
}

/* ===================== E-MAILS (boîte d'envoi de démonstration) ===================== */
function mailShell(title, body, f) {
  return `<div style="font-family:Inter,Arial,sans-serif;background:#F5F1EA;padding:28px">
  <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #E6E0D5">
   <div style="background:#142D35;padding:26px 32px;display:flex;justify-content:space-between;align-items:center"><img src="${IMG.logoWhite}" alt="TAMAD" style="width:110px"><span style="font-family:Montserrat,Arial;font-size:10px;letter-spacing:.2em;color:#C5A477;font-weight:600">DENTAL EDUCATION</span></div>
   <div style="padding:34px 32px 10px"><h1 style="margin:0 0 18px;font-family:'Playfair Display',Georgia,serif;font-weight:400;font-size:28px;line-height:1.2;color:#142D35">${title}</h1>${body}</div>
   ${f ? `<div style="margin:6px 32px 24px;border:1px solid #E6E0D5"><img src="${f.img}" alt="" style="width:100%;height:150px;object-fit:cover;object-position:${f.imgPos}"><div style="padding:18px 20px"><p style="margin:0;font-family:Montserrat,Arial;font-size:10px;letter-spacing:.18em;color:#3F6303;font-weight:600">${esc(f.cat.toUpperCase())}</p><p style="margin:6px 0 0;font-family:'Playfair Display',Georgia,serif;font-size:22px;color:#142D35">${esc(f.title)}</p><p style="margin:6px 0 0;font-size:14px;color:#36545A">${esc(f.dates)} · ${esc(f.place)}</p></div></div>` : ''}
   <div style="padding:20px 32px 30px;border-top:1px solid #E6E0D5;font-size:13px;line-height:1.7;color:#5E5E5A">TAMAD — Tunisian Association of Microscopic and Aesthetic Dentistry<br>${CONTACT.place}, ${CONTACT.address} · ${CONTACT.phones.join(' / ')}<br><span style="font-family:'Playfair Display',Georgia,serif;font-style:italic;color:#142D35">We don't follow the game. We set the rules.</span></div>
  </div></div>`;
}
const P = t => `<p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#36545A">${t}</p>`;
function recapTable(r, f) {
  const rows = [['Référence', r.ref], ['Participant', [r.civ, r.first, r.last].filter(Boolean).join(' ')], ['Formation', f.title], ['Dates', f.dates], ['Montant', money(f.price) || 'Communiqué par TAMAD'], ['Paiement', PAY[r.pay]], ['Inscription', REGST[r.status]]];
  return `<table style="width:100%;border-collapse:collapse;margin:6px 0 20px;font-size:14px">${rows.map(x => `<tr><td style="padding:10px 0;border-bottom:1px solid #EFE9DF;color:#5E5E5A;width:38%">${esc(x[0])}</td><td style="padding:10px 0;border-bottom:1px solid #EFE9DF;color:#142D35;font-weight:600">${esc(x[1])}</td></tr>`).join('')}</table>`;
}
const payInfo = `<div style="margin:0 0 20px;padding:18px 20px;background:#F5F1EA;border-left:2px solid #C5A477;font-size:14px;line-height:1.7;color:#36545A"><b style="color:#142D35">Modalités de règlement</b><br>Aucun paiement en ligne. Réglez par virement bancaire (RIB communiqué par TAMAD), en espèces auprès d'un membre de TAMAD ou par chèque à l'ordre de TAMAD. Indiquez votre référence d'inscription. Votre place est confirmée à réception du paiement.</div>`;
function sendMail(to, subject, html, meta = {}) {
  const m = { id: 'm' + Date.now() + Math.random().toString(36).slice(2, 6), to, subject, html, at: Date.now(), ...meta };
  Store.s.mails.unshift(m); Store.save(); updateFab(); return m;
}
function mailFor(type, r, extra = {}) {
  const f = fx(r.formation); const name = [r.civ, r.first, r.last].filter(Boolean).join(' ');
  const T = {
    received: ['Demande d’inscription reçue', P(`Bonjour ${esc(name)},`) + P(`Nous avons bien reçu votre demande d'inscription à <b>${esc(f.title)}</b>. Elle est enregistrée et en attente de paiement.`) + recapTable(r, f) + payInfo + P(`Vous pouvez suivre votre dossier à tout moment depuis votre espace participant.`)],
    waitlist: ['Vous êtes sur liste d’attente', P(`Bonjour ${esc(name)},`) + P(`La formation <b>${esc(f.title)}</b> est actuellement complète. Votre demande est enregistrée sur liste d'attente : nous vous contacterons en priorité dès qu'une place se libère ou qu'une nouvelle session ouvre.`) + recapTable(r, f)],
    preinscription: ['Pré-inscription enregistrée', P(`Bonjour ${esc(name)},`) + P(`Votre pré-inscription à <b>${esc(f.title)}</b> est enregistrée. Vous serez informé(e) en priorité de l'ouverture des inscriptions et des modalités de règlement.`) + recapTable(r, f)],
    pending: ['Paiement en attente', P(`Bonjour ${esc(name)},`) + P(`Votre inscription à <b>${esc(f.title)}</b> est en attente de règlement. Votre place sera confirmée à réception du paiement.`) + recapTable(r, f) + payInfo],
    partial: ['Acompte bien reçu', P(`Bonjour ${esc(name)},`) + P(`Nous avons reçu un acompte de <b>${esc(money(r.paid) || '—')}</b> pour <b>${esc(f.title)}</b>.${f.price ? ` Reste à régler : <b>${esc(money(Math.max(0, f.price - (r.paid || 0))))}</b>.` : ''} Votre place sera confirmée à réception du solde.`) + recapTable(r, f) + payInfo],
    paid: ['Paiement reçu — inscription confirmée', P(`Bonjour ${esc(name)},`) + P(`Nous avons bien reçu votre règlement. <b>Votre inscription à ${esc(f.title)} est confirmée.</b> Nous avons hâte de vous accueillir.`) + recapTable(r, f) + `<div style="margin:0 0 20px;padding:18px 20px;background:#E7F1D2;font-size:14px;line-height:1.7;color:#2F4A02"><b>Le jour J</b><br>Accueil à ${CONTACT.place}, ${CONTACT.address}. Le programme détaillé et les informations pratiques vous seront rappelés quelques jours avant la formation.</div>`],
    refunded: ['Remboursement effectué', P(`Bonjour ${esc(name)},`) + P(`Le remboursement de votre inscription à <b>${esc(f.title)}</b> a été effectué. Votre inscription est clôturée.`) + recapTable(r, f) + P(`Pour toute question, contactez-nous au ${CONTACT.phones[0]}.`)],
    cancelled: ['Annulation de votre inscription', P(`Bonjour ${esc(name)},`) + P(`Votre inscription à <b>${esc(f.title)}</b> a été annulée. Si vous pensez qu'il s'agit d'une erreur, contactez le secrétariat.`) + recapTable(r, f)]
  }[type];
  const subject = `TAMAD — ${T[0]} · ${f.title} · ${r.ref}`;
  return sendMail(r.email, subject, mailShell(T[0], T[1], f), { ref: r.ref, type });
}

/* ===================== COMPOSANTS ===================== */
const nextOpen = () => allF().filter(f => ['open', 'last'].includes(f.status) && new Date(f.start) > new Date()).sort((a, b) => new Date(a.start) - new Date(b.start))[0];
const featured = () => allF().find(f => f.featured && ['open', 'last'].includes(f.status)) || nextOpen();
function seatsLeft(f) {
  if (!f.capacity) return null;
  const used = Store.s.regs.filter(r => r.formation === f.id && ['received', 'confirmed'].includes(r.status)).length;
  return Math.max(0, f.capacity - used);
}
function ctaHref(f) { const st = STATUS[f.status]; return st.mode ? `#/inscription/${f.id}` : `#/formation/${f.id}`; }
function card(f) {
  const t = TRAINERS[f.trainer], st = STATUS[f.status], left = seatsLeft(f);
  const primary = ['open', 'last'].includes(f.status);
  const pic = f.poster || f.img, isPoster = !!f.poster;
  return `<article class="fcard rv">
   <span class="notch"><span class="chip ${st.cls}"><span class="dot"></span>${st.label}</span></span>
   <a href="#/formation/${f.id}" class="media${isPoster ? ' poster' : ''}" aria-label="Voir la fiche : ${esc(f.title)}"><img src="${pic}" alt="${isPoster ? 'Affiche ' + esc(f.title) : ''}" style="object-position:${isPoster ? 'center' : f.imgPos}" loading="lazy">
    <span class="hov">Voir la fiche <span class="circ sm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span></span></a>
   <div class="tags"><span class="tag">${({ endo: 'Endodontie', implant: 'Implantologie', esth: 'Esthétique', ortho: 'Orthodontie' })[f.catKey]}</span></div>
   <h3><a href="#/formation/${f.id}">${esc(f.title)}</a></h3>
   <p class="sub">${esc(f.sub)}</p>
   <div class="trainer"><img src="${t.img}" alt="" style="object-position:${t.pos}"><div><b>${esc(t.name)}</b><span>${esc(t.spec.split(' ·')[0])}</span></div></div>
   <div class="meta3"><div><span>Dates</span><b>${esc(f.short)}</b></div><div><span>Durée</span><b>${esc(f.shortDur)}</b></div><div><span>Lieu</span><b>Lac 1, Tunis</b></div></div>
   <div class="cfoot"><div class="pr">${f.price ? `<span>${Number(f.price).toLocaleString('fr-FR')}<small> TND</small></span>` : '<small class="tbc2">Tarif sur demande</small>'}${left != null && primary ? `<em>${left} place${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''}</em>` : ''}</div>
    <a href="${ctaHref(f)}" class="gbtn ${primary ? '' : 'alt'}">${st.cta}</a></div>
  </article>`;
}
function person(t) {
  const fs = allF().filter(f => f.trainer === t.id).sort((a, b) => new Date(a.start) - new Date(b.start));
  const nx = fs.find(f => new Date(f.start) > new Date()) || fs[0];
  const tids = TIDS_SPEAKERS.some(s => s.name.replace('Pr ', 'Pr. ').replace('Dr ', 'Dr. ') === t.name);
  return `<a href="#/intervenants/${t.id}" class="scard rv" aria-label="${esc(t.name)} — ${esc(t.spec)}">
   <img src="${t.img}" alt="" loading="lazy">
   <span class="sc-top"><span class="sc-pill">${esc(t.spec.split(' ·')[0].split(' &')[0])}</span><span class="sc-pill">${fs.length} formation${fs.length > 1 ? 's' : ''}${tids ? ' · TIDS' : ''}</span></span>
   <span class="sc-bot"><span><b>${esc(t.name)}</b><span class="sc-sub">${esc(t.tag)}</span><span class="sc-more">Prochaine session · ${esc(nx.short)}</span></span>
    <span class="circ sm"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span></span></a>`;
}
function accordion() {
  const tr = Object.values(TRAINERS);
  return `<div class="acc" id="acc">${tr.map((t, i) => {
    const fs = allF().filter(f => f.trainer === t.id).sort((a, b) => new Date(a.start) - new Date(b.start));
    const nx = fs.find(f => new Date(f.start) > new Date()) || fs[0];
    const talk = TIDS_SPEAKERS.find(s => s.name.replace('Pr ', 'Pr. ').replace('Dr ', 'Dr. ') === t.name);
    return `<a href="#/intervenants/${t.id}" class="acc-it${i === 0 ? ' on' : ''}${t.full ? ' full' : ''}${t.right ? ' right' : ''}" aria-label="${esc(t.name)} — ${esc(t.spec)}">
     <img src="${t.sp}" alt="" style="object-position:${t.strip || '50% 15%'}">
     <span class="acc-shade"></span>
     <span class="sc-top acc-top"><span class="sc-pill">${esc(t.spec.split(' ·')[0].split(' &')[0])}</span><span class="sc-pill">${fs.length} formation${fs.length > 1 ? 's' : ''}${talk ? ' · TIDS' : ''}</span></span>
     <span class="acc-vert">${esc(t.short)}</span>
     <span class="acc-info"><b>${esc(t.name)}</b><span class="acc-spec">${esc(t.spec)}</span>
      <span class="acc-stats"><span><i>${fs.length}</i>formation${fs.length > 1 ? 's' : ''} TAMAD</span><span><i>${esc(nx.short)}</i>${esc(nx.title.length > 26 ? nx.title.slice(0, 24) + '…' : nx.title)}</span>${talk ? '<span><i>TIDS</i>Conférencier 2026</span>' : ''}</span>
      <span class="acc-more">Découvrir le profil <span class="circ sm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span></span></span></a>`;
  }).join('')}</div>`;
}
const fade = () => '';
function phero(crumb, eyebrow, title, lead, img) {
  return `<section class="phero on-dark">${img ? `<img class="bg" src="${img}" alt="">` : ''}<div class="veil"></div><div class="ring"></div>
  <div class="wrap"><nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a><span>/</span><span>${crumb}</span></nav>
  <p class="eyebrow light">${eyebrow}</p><h1 class="h1" style="font-size:clamp(44px,6vw,84px)">${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`;
}
function ctaBlock(from) {
  const n = allF().filter(f => ['open', 'last'].includes(f.status)).length, nf = nextOpen();
  return `${from ? fade(from, '#0B1C21', 200) : ''}<section class="cta2 lift"><div class="blob b1"></div><div class="blob b2"></div>
  <div class="wrap"><div class="cta-card rv">
   <div class="cta-txt"><p class="eyebrow light">Your next chapter starts here</p>
    <h2 class="h2">L'excellence n'est pas une destination.<br><em>C'est un engagement.</em></h2>
    <p class="lead">Rejoignez une communauté de praticiens qui repoussent les limites de leur pratique.</p>
    <div class="cta-btns"><a href="#/formations" class="btn btn-primary">Trouver ma formation ${I.arrow}</a><a href="#/contact" class="btn btn-ghost-light">Nous contacter</a></div>
    ${nf ? `<a class="cta-next" href="#/formation/${nf.id}"><span class="pulse"></span><span>Prochaine session</span><b>${esc(nf.title)}</b><span>${esc(nf.short)}</span></a>` : ''}</div>
   <div class="cta-media"><img src="${IMG.handson}" alt="Atelier hands-on TAMAD" style="object-position:60% 30%">
    <span class="cta-float"><b>${n}</b><span>formation${n > 1 ? 's' : ''} ouverte${n > 1 ? 's' : ''}<br>aux inscriptions</span></span>
    <a href="#/formations" class="circ" aria-label="Voir les formations"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a></div>
  </div></div></section>`;
}

/* ===================== PAGES ===================== */
const MQI = {users: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.6"/></svg>',globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/></svg>',book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',hand: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V11M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 15.5a1.5 1.5 0 0 1 2.3-1.9L7 15"/></svg>',mic: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',scope: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21h10M12 21v-4M8 17h8M10 3l4 2-3 7-4-2zM14 9a5 5 0 0 1 0 8"/></svg>',pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'};
const MARQUEE = () => [['users', '14', 'Experts internationaux', 'TIDS 2026'],['globe', '11', 'Pays représentés', 'TIDS 2026'],['book', String(FORMATIONS.length), 'Programmes de formation', '2026 – 2027'],['hand', '4', 'Workshops hands-on', 'TIDS 2026'],['mic', '14', 'Conférences scientifiques', 'TIDS 2026'],['scope', '×', 'Dentisterie microscopique', 'Notre ADN'],['pin', 'Lac 1', 'Les Berges du Lac', 'Tunis']];
const Pages = {};

Pages.home = () => {
  const nf = nextOpen(), ft = featured();
  const slides = [[IMG.g3, '50% 40%', 'Échanges entre participants'], [IMG.g1, '50% 35%', 'Fin de formation · remise des attestations'], [IMG.handson, '60% 30%', 'Ateliers pratiques · hands-on'], [IMG.g2, '50% 30%', 'Une communauté de praticiens'], [IMG.slA, '50% 30%', 'Rencontres entre confrères'], [IMG.slB, '55% 25%', 'TIDS · moments de partage'], [IMG.endotrip, '50% 30%', 'ENDOTRIP · remise des attestations']];
  const t = nf ? TRAINERS[nf.trainer] : null;
  const list = allF().filter(f => f.status !== 'ongoing' || true).sort((a, b) => new Date(a.start) - new Date(b.start)).filter(f => new Date(f.start) > new Date()).slice(0, 3);
  return `
  <section class="hero" id="hero" style="--dur:6500ms">
   ${slides.map((s, i) => `<div class="slide${i === 0 ? ' on' : ''}"><img src="${s[0]}" alt="" style="object-position:${s[1]}"></div>`).join('')}
   <div class="veil"></div><div class="veil2"></div>
   <div class="content pad"><div class="wrap hero2">
     <p class="eyebrow light reveal-in">TAMAD · Tunis</p>
     <h1 class="h1 reveal-in" style="animation-delay:.12s">L'excellence se construit.<br>Le savoir se <em>partage.</em></h1>
     <p class="hero-lead reveal-in" style="animation-delay:.2s">Formations cliniques, hands-on et congrès pour les praticiens qui visent l'excellence.</p>
     <div class="ctas reveal-in" style="animation-delay:.28s"><a href="#/formations" class="btn btn-primary">Voir les formations ${I.arrow}</a><a href="#/association" class="btn btn-ghost-light">Découvrir TAMAD</a></div>
     ${nf ? `<aside class="next-card glass reveal-in" style="animation-delay:.45s" aria-label="Prochaine session">
      <p class="k">PROCHAINE SESSION · ${STATUS[nf.status].label.toUpperCase()}</p>
      <h3>${esc(nf.title)}</h3><p class="who">${esc(t.name)} · ${esc(nf.dates)}</p>
      <div class="countdown" id="countdown" data-start="${nf.start}T09:00:00+01:00"><div><b>--</b><span>JOURS</span></div><div><b>--</b><span>HEURES</span></div><div><b>--</b><span>MIN</span></div><div><b>--</b><span>SEC</span></div></div>
      <div class="meta"><span>${esc(nf.place)}</span><span>${money(nf.price) || ''}</span></div>
      <a href="#/inscription/${nf.id}" class="btn btn-primary btn-block">Réserver ma place ${I.arrow}</a></aside>` : ''}
    </div></div>
  </section>

  <section id="chiffres" class="marquee" aria-label="Chiffres clés"><div class="mq-track">${[0, 1].map(k => `<div class="mq-group"${k ? ' aria-hidden="true"' : ''}>${MARQUEE().map(m => `<div class="mq-item"><span class="mq-ic">${MQI[m[0]]}</span><b>${m[1]}</b><span class="mq-l">${m[2]}<i>${m[3]}</i></span></div><span class="mq-sep" aria-hidden="true">✦</span>`).join('')}</div>`).join('')}</div></section>
  ${fade('#0D1F25', '#F5F1EA', 260)}
  <section class="section lift" style="background:#F5F1EA"><div class="wrap split">
   <div class="rv" style="max-width:560px"><p class="eyebrow">À propos de TAMAD</p>
    <h2 class="h2">Au-delà de la formation, une <em>vision.</em></h2>
    <p class="lead" style="margin-top:38px">TAMAD est née d'une ambition : accompagner l'évolution de la médecine dentaire à travers une formation continue exigeante, une expertise scientifique et une communauté animée par la passion du savoir.</p>
    <p class="lead" style="margin-top:18px">Nous créons des expériences pédagogiques où la connaissance rencontre la pratique, et où chaque rencontre devient une opportunité d'évolution.</p>
    <a href="#/association" class="btn btn-outline" style="margin-top:40px">Découvrir l'association ${I.arrow}</a></div>
   <div class="rv about-media"><div class="about-frame"><img src="${IMG.salle}" alt="La salle de formation TAMAD équipée de microscopes opératoires"></div><div class="about-feats">${[['scope','Microscopes<br>opératoires'],['hand','Postes<br>individuels'],['book','Projection<br>des cas']].map(f=>`<span><i>${MQI[f[0]]}</i>${f[1]}</span>`).join('')}</div><span class="tag-abs">LES BERGES DU LAC 1 — TUNIS</span><span class="about-chip"><img src="${IMG.logoWhite}" alt="TAMAD"><span>Salle hands-on<br>sous microscope</span></span></div>
  </div></section>

  ${fade('#F5F1EA', '#EEF3DF', 160)}
  <section class="section lift" style="background:#EEF3DF"><div class="wrap">
   <div class="head-row rv"><div style="max-width:680px"><p class="eyebrow">Formation continue</p><h2 class="h2">Cultivez votre <em>expertise.</em></h2></div>
    <p class="lead">Des programmes conçus pour perfectionner vos compétences, enrichir votre pratique et accompagner votre évolution professionnelle.</p></div>
   <div class="cards" style="margin-top:72px;--nb:#EEF3DF">${list.map(card).join('')}</div>
   <div style="margin-top:64px;display:flex;justify-content:center"><a href="#/formations" class="btn btn-primary">Explorer le catalogue des formations ${I.arrow}</a></div>
  </div></section>

  ${fade('#EEF3DF', '#0D1F25', 300)}
  <section class="section philo2 lift"><div class="glow" aria-hidden="true"></div><div class="wrap" style="position:relative">
   <div class="philo-head rv"><div><p class="eyebrow light">Notre philosophie pédagogique</p><h2 class="h2">Former autrement.<br><em>Pratiquer avec excellence.</em></h2></div>
    <p class="lead">Une approche pédagogique pensée pour transformer le savoir scientifique en compétences cliniques durables.</p></div>
   <div class="bento">
    <figure class="ptile rv"><img src="${IMG.g2}" alt="Participants et formateurs TAMAD en fin de formation" style="object-position:50% 35%">
     <figcaption><span class="tag ghost">Seltos Training Academy</span><b>Chaque formation se termine ensemble.</b><span>Remise des attestations, Les Berges du Lac 1</span></figcaption>
     <a href="#/association" class="circ" aria-label="Découvrir l'association"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a></figure>
    <article class="pcard rv hl"><div class="ptop"><span class="pn">01</span><span class="pic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 15h9"/></svg></span></div><h3>Rigueur scientifique</h3><p>Des connaissances fondées sur les avancées scientifiques et les données probantes.</p><span class="ptag">Evidence-based</span></article><article class="pcard rv"><div class="ptop"><span class="pn">02</span><span class="pic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V11M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 15.5a1.5 1.5 0 0 1 2.3-1.9L7 15"/></svg></span></div><h3>Apprentissage expérientiel</h3><p>Une pédagogie où la théorie prend tout son sens à travers la pratique clinique.</p><span class="ptag">Hands-on</span></article><article class="pcard rv"><div class="ptop"><span class="pn">03</span><span class="pic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/></svg></span></div><h3>Expertise internationale</h3><p>Des perspectives enrichies par la diversité et l'expérience des intervenants.</p><span class="ptag">11 pays au TIDS</span></article><article class="pcard rv"><div class="ptop"><span class="pn">04</span><span class="pic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.6"/></svg></span></div><h3>Intelligence collective</h3><p>Une communauté qui évolue grâce au partage, aux échanges et à la transmission.</p><span class="ptag">Communauté</span></article>
   </div></div></section>

  <section class="section team"><div class="wrap">
   <div class="head-row rv"><div style="max-width:760px"><p class="eyebrow light">Ceux qui transmettent</p><h2 class="h2">Des experts. Des visions.<br><em>Une même exigence.</em></h2></div>
    <div><p class="lead">Survolez un portrait pour découvrir chaque formateur.</p><a href="#/intervenants" class="link light" style="display:inline-block;margin-top:14px">Tous nos intervenants →</a></div></div>
   <div class="rv" style="margin-top:64px">${accordion()}</div>
  </div></section>
  ${fade('#0D1F25', '#04101D', 160)}
  ${tidsTeaser()}
  ${ctaBlock('#04101D')}`;
};

function tidsTeaser() {
  return `<section class="section tids lift"><div class="halo" style="top:-420px;width:980px;height:980px"></div><div class="halo" style="top:-300px;width:740px;height:740px"></div>
  <div class="wrap" style="position:relative">
   <div class="rv" style="text-align:center;max-width:860px;margin:0 auto"><p class="eyebrow center">Notre héritage</p>
    <h2 class="h2">Des rencontres qui laissent une <em>empreinte.</em></h2>
    <p class="lead" style="margin:26px auto 0;max-width:600px">Revivez les temps forts des événements scientifiques, des congrès et des rencontres qui ont façonné l'histoire de TAMAD.</p></div>
   <div class="split" style="margin-top:80px;gap:72px">
    <div class="rv"><img src="${IMG.tids}" alt="Logo TIDS — Tunisian International Dental Symposium" style="width:100%;max-width:500px">
     <p style="margin:36px 0 0;font-family:var(--serif);font-style:italic;font-size:30px;line-height:1.3;color:var(--tids-gold)">Refine the mind.<br>Transform the practice.</p>
     <div style="margin-top:26px;display:flex;flex-wrap:wrap;gap:10px">${TIDS.disciplines.map(d => `<span class="tchip">${d.toUpperCase()}</span>`).join('')}</div></div>
    <div class="rv tids-panel"><div class="row" style="display:flex;justify-content:space-between;gap:20px"><div><p style="margin:0;font-family:var(--label);font-size:11px;font-weight:600;letter-spacing:.22em;color:var(--tids-gold)">2<sup>E</sup> ÉDITION · TIDS 2026</p><p style="margin:12px 0 0;font-family:var(--serif);font-size:32px;line-height:1.15">${TIDS.dates}</p><p style="margin:8px 0 0;font-size:15px;color:rgba(244,237,225,.78)">${TIDS.venue}</p></div><span class="tchip" style="height:max-content;border-radius:0">ARCHIVES</span></div>
     <div class="tids-figs"><div><b>14</b><span>Conférenciers internationaux</span></div><div><b>11</b><span>Pays représentés</span></div><div style="border-bottom:0"><b>14</b><span>Conférences scientifiques</span></div><div style="border-bottom:0"><b>2+2</b><span>Jours scientifiques et workshops</span></div></div></div>
   </div>
   <div style="margin-top:64px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap"><a href="#/congres" class="btn btn-gold">Explorer nos congrès et événements ${I.arrow}</a><a href="${TIDS.site}" target="_blank" rel="noopener" class="btn btn-ghost-light" style="border-color:rgba(210,174,110,.6)">tidsymposium.com ${I.ext}</a></div>
  </div></section>`;
}

/* ---------- L'ASSOCIATION ---------- */
const ABOUT_SECTIONS = [['histoire', 'Histoire'], ['mission', 'Mission'], ['vision', 'Vision'], ['valeurs', 'Valeurs'], ['team', 'Team TAMAD'], ['collaborations', 'Collaborations']];
const VIC = (d) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const VALUES = [
 ['Excellence', 'Un niveau d’exigence élevé, du choix des intervenants au déroulé de chaque séance.', VIC('<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/><path d="M12 6.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 8.6l2-.3z"/>'), 'v-dark v-wide'],
 ['Rigueur', 'Des contenus fondés sur la science et les données probantes.', VIC('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'), 'v-lime'],
 ['Précision', 'L’héritage du microscope : voir mieux pour traiter mieux.', VIC('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'), 'v-photo v-tall'],
 ['Transmission', 'Le savoir partagé de praticien à praticien, en petit groupe.', VIC('<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>'), 'v-light'],
 ['Ouverture', 'Des experts venus de nombreux pays et des regards croisés.', VIC('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>'), 'v-teal'],
 ['Communauté', 'Une famille de praticiens qui progresse ensemble.', VIC('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.6"/>'), 'v-tint']
];
const TEAM = [
 { name: 'Dr Mohamed Lotfi Argoubi', role: 'Président de TAMAD', mono: 'LA', lead: true, pos: 'top' },
 { name: 'Dr Sofiene Sassi', role: 'Membre du comité scientifique', mono: 'SS', pos: 'tl' },
 { name: 'Membre à annoncer', role: 'Comité scientifique', mono: '', pos: 'tr' },
 { name: 'Membre à annoncer', role: 'Comité scientifique', mono: '', pos: 'bl' },
 { name: 'Membre à annoncer', role: 'Comité scientifique', mono: '', pos: 'br' }
];
const COLLABS = [
 { title: 'TIDS 2026 — 2e édition', tag: 'Congrès international · Oct. 2026', text: 'Le Tunisian International Dental Symposium, organisé par TAMAD au Radisson Blu Hotel, Tunis : 14 conférenciers de 11 pays.', img: IMG.tidsStage, pos: '45% 30%', big: true, link: '#/congres', gallery: [IMG.slB, IMG.slA] },
 { title: 'Seltos Training Academy', tag: 'Centre d’accueil · Tunis', text: 'Le centre qui accueille les formations TAMAD aux Berges du Lac 1, et co-organisateur du TIDS.', img: IMG.salle, pos: '50% 50%' },
 { title: 'GC', tag: 'Partenaire · Esthétique', text: 'Partenaire de la formation Bonded Ceramic Veneers.', img: IMG.pBonded, pos: '50% 20%', link: '#/formation/bonded-ceramic-veneers' },
 { title: 'B&amp;B Dental', tag: 'Partenaire · Implantologie', text: 'Implant Company partenaire de TAMAD pour les formations en implantologie.', img: IMG.pParo, pos: '50% 20%', link: '#/formation/paro-implantologie' },
 { title: 'Winter Summit 2026', tag: 'TAMAD · ASDE · Dental Concept', text: 'Un rendez-vous co-organisé par TAMAD, l’ASDE et Dental Concept.', img: '', pos: '' },
 { title: 'Experts internationaux', tag: 'Intervenants', text: 'Des formateurs et conférenciers venus d’Europe, du Moyen-Orient, d’Afrique, d’Asie et d’Amérique.', img: IMG.slA, pos: '50% 30%', link: '#/intervenants' }
];
const FLAGS = {"tn": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXRuIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2U3MDAxMyIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTMyMCAxMTkuMmExIDEgMCAwIDAtMSAyNDAuMyAxIDEgMCAwIDAgMS0yNDAuM00zOTIgMjkzYTkwIDkwIDAgMSAxIDAtMTA3IDcyIDcyIDAgMSAwIDAgMTA3bS00LjctMjEuNy0zNy40LTEyLjEtMjMuMSAzMS44di0zOS4zbC0zNy40LTEyLjIgMzcuNC0xMi4yVjE4OGwyMy4xIDMxLjggMzcuNC0xMi4xLTIzLjEgMzEuOHoiLz4KPC9zdmc+Cg==", "eg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBpZD0iZmxhZy1pY29ucy1lZyIgdmlld0JveD0iMCAwIDY0MCA0ODAiPgogIDxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDMyMGg2NDB2MTYwSDB6Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTYwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMCAwaDY0MHYxNjBIMHoiLz4KICA8ZyBmaWxsPSIjZmZmIiBzdHJva2U9IiNjMDkzMDAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00MClzY2FsZSguOCkiPgogICAgPHBhdGggc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjMiIGQ9Im00NTAuOCAzMDIuNCA2OC41IDYzLjYtNC45LTExNS41Yy0uNy0xNy41LTE1LjktMTMuNS0yNy03LjItMTEuMSA3LjItMjQgNy4yLTM3LjQgMi41LTEzLjUgNC43LTI2LjMgNC43LTM3LjQtMi41LTExLTYuMy0yNi4zLTEwLjMtMjcgNy4yTDM4MC43IDM2NnoiLz4KICAgIDxwYXRoIGlkPSJlZy1hIiBmaWxsPSIjYzA5MzAwIiBzdHJva2U9Im5vbmUiIGQ9Im0zOTMuNSAyNDYuNS00LjggMTEyLjMtOCA3LjIgNC45LTExNS41YTI0IDI0IDAgMCAxIDcuOS00bTkuNiA4LTQgOTQtOCA4LjIgNC44LTEwOC41YzEuNiAxLjYgNi4zIDUuNSA3LjIgNi4zbTguNyA3LjItMy4xIDc4LjQtNi41IDYuMyA0LTg5LjRjMS42IDEuNSA0LjggMy44IDUuNiA0LjdtOS41IDQtMy4xIDY2LjgtNi4zIDUuMSAzLjEtNzQuM2MxLjYuNyA0LjcgMi40IDYuMyAyLjRtOC44IDAtMi4zIDU1LjctNi41IDYuMyAyLjUtNjEuM2MxLjUgMCA1LjYgMCA2LjMtLjciLz4KICAgIDx1c2UgeGxpbms6aHJlZj0iI2VnLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ibWF0cml4KC0xIDAgMCAxIDkwMCAwKSIvPgogICAgPHBhdGggZmlsbD0iI2MwOTMwMCIgc3Ryb2tlLXdpZHRoPSIxLjEiIGQ9Im00NTMuMiAzMTUgOS42IDQzLjgtMy4yIDMuMi0zLjMtMi41LTUuNC0zOSAyLjMgMzktMy4yIDQtMy4xLTQgMi4zLTM5LTUuNSAzOS0zLjMgMi41LTMuMi0zLjIgOS42LTQzLjdoNi40eiIvPgogICAgPGcgaWQ9ImVnLWIiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS4zIj4KICAgICAgPHBhdGggZmlsbD0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjIiIGQ9Im00MjguNSAyOTUuOC0xOS4xIDY3LjcgMjYuMyA0IDExLjEtNTAuOXoiLz4KICAgICAgPHBhdGggZD0ibTQyMi4yIDMxOSAyLjMgNS41IDEyLjQtMTEuOCIvPgogICAgICA8cGF0aCBkPSJtNDMwLjggMzA1IDIuNiAyNC4zIDcuOS0xMC40bS0zLjIgNCA0LjMgMTVtMS43LTUuNS04LjcgMTMuMm0yLjcgMTMuMi0yLjgtMTMuMi0yLjQtMTMuNC01LjkgNy45LTIuNS05LjEtOC4yIDguNCA0LjEgMTUuMiA1LjgtOS40IDMuMSA5LjYgNi05LjIiLz4KICAgICAgPHBhdGggZD0ibTQxNSAzNjIgNS4zLTcuNSAzLjQgMTEuNSA0LjgtOCAzLjEgOS42Ii8+CiAgICA8L2c+CiAgICA8dXNlIHhsaW5rOmhyZWY9IiNlZy1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgMSA5MDAgMCkiLz4KICAgIDxnIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjMiPgogICAgICA8cGF0aCBzdHJva2Utd2lkdGg9IjIuNCIgZD0iTTQ1MCAzOTMuOGMyMCAwIDM5LTEuNiA1MC4yLTQuNyA0LjctLjkgNC43LTMuMyA0LjctNi41IDQuOC0xLjYgMi40LTcuMiA1LjctNy4yLTMuNCAxLTQtNS41LTgtNC43IDAtNS42LTUuNy02LjMtMTAuNC00LjctOS41IDMuMS0yNi4zIDMuOS00Mi4yIDMuOS0xNi0uOC0zMi42LS44LTQyLjItNC00LjctMS41LTEwLjMtLjgtMTAuMyA0LjgtNC0uOC00LjcgNS42LTggNC43IDMuMyAwIC44IDUuNyA1LjYgNy4yIDAgMy4yIDAgNS42IDQuOCA2LjUgMTEgMy4xIDMwLjIgNC43IDUwLjEgNC43Ii8+CiAgICAgIDxwYXRoIGQ9Ik00MjIuOSAzNjMuNWM2LjQuOSAxMy42IDEuNiAxOS4yLjkgMy4yIDAgNS41IDUuNS0uOSA2LjMtNS41LjctMTQuMyAwLTE5LS44YTIzMSAyMzEgMCAwIDEtMTguNC00Yy01LjYtMi40LTEuNi03IDEuNi02LjRhMTA1IDEwNSAwIDAgMCAxNy41IDRtNTQuMiAwYy02LjQuOS0xMy42IDEuNi0xOSAuOS0zLjQgMC01LjcgNS41LjcgNi4zIDUuNi43IDE0LjMgMCAxOS0uOCA0LS44IDEyLjgtMi4zIDE4LjQtNCA1LjYtMi40IDEuNi03LTEuNi02LjRhMTA1IDEwNSAwIDAgMS0xNy41IDQiLz4KICAgICAgPHBhdGggZD0iTTQwMyAzNjAuNGMtNC44LS45LTcgNC43LTUuNSA3LjkuNy0xLjYgNC0xLjYgNC43LTMuMi45LTIuNC0uNy0yLjQuOS00Ljd6bTE5LjIgMTQuN2MwLTMuMiAzLjEtMi44IDMuMS02IDAtMS41LS44LTQtMi40LTRhMy40IDMuNCAwIDAgMC0zLjIgMy4yYy0uNyAzLjEgMi41IDMuNiAyLjUgNi44bTIyLjctOS4xYzQuNyAwIDQuMiA2LjMgMiA5LjUgMC0yLjMtNC0zLjItNC00LjggMC0yLjQgMy42LTIuNCAyLTQuN201Mi01LjZjNC45LS45IDcuMiA0LjcgNS42IDcuOS0uNy0xLjYtNC0xLjYtNC43LTMuMi0uOS0yLjQuNy0yLjQtLjktNC43TTQ3OCAzNzVjMC0zLjItMy4yLTIuOC0zLjItNiAwLTEuNS44LTQgMi40LTRhMy40IDMuNCAwIDAgMSAzLjIgMy4yYy43IDMuMS0yLjUgMy42LTIuNSA2Ljh6bS0yMy05Yy00LjcgMC00LjIgNi4zLTIgOS41IDAtMi4zIDQtMy4yIDQtNC44IDAtMi40LTMuNi0yLjQtMi00LjciLz4KICAgICAgPHBhdGggc3Ryb2tlLXdpZHRoPSIuOSIgZD0iTTQwNC43IDM2MmMxLjYgMCA0IC43IDQuNyAxLjZ6bTcuOSAyLjRjLjggMCA0IC43IDUuNSAxLjZ6bTI4LjYgMy4yYy0xLjUgMC00LjcgMC01LjUuN2w1LjUtLjh6bS04LjcgMGMtLjktLjktNC0uOS01LjYgMHptNjIuOC01LjZhOCA4IDAgMCAwLTQuNyAxLjZ6bS03LjggMi40Yy0xIDAtNCAuNy01LjYgMS42em0tMjguNyAzLjJjMS41IDAgNC43IDAgNS42LjdsLTUuNi0uOHptOC43IDBjLjktLjkgNC0uOSA1LjYgMHoiLz4KICAgICAgPGcgZmlsbD0iI2MwOTMwMCIgc3Ryb2tlPSJub25lIj4KICAgICAgICA8cGF0aCBkPSJNNDAzLjMgMzc0LjZxLS44LS4zLS42LTEgLjMtMSAxLS44Yy40IDAgLjkuNi45LjhsLS40LjctLjIuMXEtLjEuMy0uNy4ybTU1IDMuOXEtLjQtLjItLjYtLjdjMC0uNC42LTEgMS0xbC44LjRxLjUuNi0uMSAxLjItLjUuMy0xLjEgMHptLjMgMi41cS0uNS0uMi0uNi0uOHQuNS0uOWwuNC0uMi40LjJxLjYuMi43LjggMCAuNS0uNy44LS40LjMtLjcgMHoiLz4KICAgICAgICA8cGF0aCBkPSJNNDA3LjggMzcwcS0uNy4xLTEuMi42Yy0uNi4xLTEuNC41LTIgMC0uNi0uMS0xLjQgMC0xLjUuOC4xLjcgMSAxIDEuNi42LjQtLjUgMS41LS45IDEuNyAwLS41LjgtLjQgMS43LS44IDIuNHEtLjEuNy0uNSAxLjMtLjggMC0xLjQuM2EyIDIgMCAwIDAtMS42LjhxLS43LjktLjkgMmMuMS42IDEgLjggMS42LjlsMiAuNiAzLjIuOSA0LjggMS4xLjUuMWMuNy4yIDEtLjUgMS0xbDEtMy42Yy4yLS41LjUtMS41LS40LTEuM3EtLjcuNi0xLjYuOGMtLjkgMC0uNCAxIDAgMS4zcTAgMS0uNSAxLjgtLjkuMy0xLjgtLjJjLS41IDAtMS43LS4zLTEuMi0xbC41LTEuOC41LTJjLS40LS43LTEgLjMtMS41LjRzLTEuNi4zLTEgMWMuNi40LjIgMS4xIDAgMS43IDAgLjctLjggMS0xLjQuNy0uNiAwLTEuNS0uNS0xLTEuMWwuNS0xLjguNy0ycTAtMSAuNi0xLjhjMC0uNy41LTEuMy41LTJxMC0uNC0uNC0uNHptLTMuNyA3LjNoLjNxLjMuMyAwIC42bC0uMy4ycS0uNyAwLS42LS4zbC4zLS4zem0tMSA1cS0uNy0uNS4zLTEuMy40LS4zLjkuMS45LjYgMCAxLjMtLjIuMy0uNS4ydC0uNy0uMnptMyAxYTEgMSAwIDAgMS0uNi0xLjFxLjEtLjYuOS0uNS45LS4xLjkuNyAwIC41LS4zLjd6bTg5LjIgMHEtLjMtLjEtLjMtLjUgMC0uNi44LS45LjktLjUgMS4yLjIuNS44LS4xIDEuMi0uMi40LS44LjMtLjcgMC0uOC0uMnptLTg1IDEuMnEtLjYtLjEtLjYtLjggMC0uNC4yLS42bC42LS4yLjYuMXEuOC42LjMgMS4ydC0xLjIuM3ptMjEuOCAxLS4yLS4zcTAtLjkuMi0xLjdsLjItMS41LjQtMi44cTAtLjguMi0xLjQgMC0xLjIuMi0yLjJjMC0uMy4zLTEgLjYtLjZxLjYuOCAxLjQgMS41Yy40LjMgMCAuNy0uMy44cS0uNi4zLS41IDFsLS4yIDEuMi0uMiAyLS4xIDEuOC0uMiAxLjJxLjEuNy0uNCAxLjEtLjYuMy0xLS4xem0yOS43LTkuOC0xLjMgMS4yYy0uNi41LjUuNy42IDEuMXEuMy45LjIgMS44LjMuOS4yIDEuN2MwIC43LS44LjUtMS4yLjlxLS42LjQtMSAxbC0uNCAxLjZjMCAuNS0uMyAxIDAgMS40bC4xLjJoLjVsMS41LS4xIDMuNy0uMyAyLjItLjJjLjYuMS45LS41LjktMS0uNC0uNy0uMS0xLjQtLjQtMmwtLjItMi4yYzAtLjYtLjctLjgtMS0uNGwtMS4yLjljLS4zLjYuNi42LjggMWwuMSAxLjVjLjEuNi0uNS42LTEgLjdxLS45LjQtMS41LS4zLS4yLS43LS4yLTEuNWwtLjMtMi43LS4zLTMuMmMwLS41LS4xLTEuMi0uOC0xLjFtLS42IDguMmguM3YuOGwtLjMuMS0uNC4xaC0uMnEtLjMtLjMuMS0uOHptLTMwLTkuMmMtLjMgMC0uOC43LTEuMi42LS45LjEtLjggMS0uMSAxLjN2LjhjLjEuOC0uNCAxLjUtLjMgMi4zbC0uMyAyLjZxLS40IDEuNC0uNCAyLjdjLS4xLjgtLjcuNS0xLjIuM3YtMXEwLTEuMi0xLjItMS4yLTEtLjEtLjgtMS4xLjYtLjQgMS41LS4zYzEgLjIuOS0xLjEuNC0xLjZzLTEuMi0xLTEuNC0xLjZxMC0xLjMtMS4yLTIuMWMtMS4xLS4xLTIgLjgtMi4zIDEuOHEtLjggMC0xLjQuNGMtLjcuMi0xLjcgMS40LS43IDEuOS41LjEgMi4yLjUgMS40IDEuMnEtLjcgMS0xLjkuNmMtLjcgMC0xLjUtLjQtMS41LTEuMnEwLTEuMi0uNC0yLjNjLS4yLS44LTEuMS0uNi0xLjIuMnEtMSAxLS4xIDIgLjMgMS4yLS4zIDIuMmMtLjIgMS0xLjIgMS0xLjkgMS4yLS4zLjItMS42IDAtMS4xLjdhNCA0IDAgMCAwIDIuNC4zcTEuMi0uMiAyLTEuNGMuNS0uNSAxLjQtLjIgMi4yLS4yLjcgMCAxLjUuNSAyLjMuMS4yLS41IDEuMi0xLjUgMS41LS41cS4yIDEuNCAxLjUgMS4yYy45IDAgLjUuNi41IDEuMnEuMiAxLjMgMS41IDEuOGguOHExLjItLjMgMS44LTEuNGwuNS0yLjIuNC0zLjRxLjMtMS41LjQtMy4ybC4zLTIuM3EwLS42LS41LS40bS02LjcgNC4xcS4yIDAgLjIuNXQuNS44di4zbC0uOC4ycS0uNyAwLTEuMi0uNWwtLjItLjIuMy0uMi41LS41cS40LS40LjctLjRtNjYtNy45LTEuNy4zYy0xIDAtMS41IDEtLjUgMS42LjYgMS41IDEuNS0uNCAyLjUtLjIgMS40LjIgMS41IDEuOCAxLjggM3EuMSAxLjYuNyAzLjNjMSAxLjEtLjcgMS44LTEuNCAxLS42LS43LTItMS41LTIuNy0uNi0uOS40LTEgMS42LTEuNyAyLTEuMi4zLTEuMy0xLjItMi0xLjgtLjYtLjktMS43LTEtMi42LTEuMi0uNC0uOS0uMi0yLjQtMS0zLS44LjMtMi4yIDEuNy0xIDIuNCAxIDEtLjUgMS40LTEgMnEtMS4xIDEuNC0xIDNjLTEuMy43LTEuNS0uOC0xLjctMS43IDAtMS4xLTEtLjgtMS43LS40cS0xLjMuOC0yIDJ2MmMuMi45IDEuMi41IDEuOC40IDEtLjQgMS40LjcuNiAxLjMtLjYuNi0yLjIuMy0yIDEuNGgxLjZjMS0uMyAyLjItMS4xIDIuMy0yLjMuMi0xIDEuNy0uOSAyLjUtMS4xIDEtLjMgMi4zLS40IDIuNiAxIC43LjcgMi4yIDEuNSAzIC41YTIgMiAwIDAgMCAxLjEtMi4zYy0uMS0uOCAxLjMtLjggMS43LS4zLjUuOCAyLjEuNiAyLjkgMHMxLTEuNiAyLjItMS42bDUuNC0xLjVjMS40LS4zLS4yLTEuMi0uNi0xLjgtMS0uNS0yIDEuNy0zLjIuNi0xLS43LS45LTItMS4yLTMuMS0uMy0xLjQtLjItMy0xLjItNHEtMS0xLTIuNS0uOW0tNi44IDkuNS41LjJxLjYuNC43IDEgMCAuMi0uMy4zbC0uNS4ycS0uNS0uMS0uNy0uNXYtLjRxLS4zLS41IDAtLjZ6bTYuNS40cS41IDAgLjguMy4yLjUtLjQuOGwtLjUuMi0uNC0uM3EtLjMtLjEtLjMtLjQuMS0uNS44LS43em0tOSAwcS4zIDAgLjQuMi4zLjIuMy42di42cS4yLjMtLjYuMmMtLjgtLjEtLjcgMC0uNy0uNnEwLS41LjMtLjd0LjQtLjJ6bS01LjQgMS41LjQuNHEwIC40LS4yLjYtLjYuMi0xIDB2LS4xcS0uMy0uMiAwLS4zdi0uMWwuMi0uM3ptOS4yIDEuMi41LjF2LjZoLTEuMmwtLjEtLjJxMC0uMy4yLS40em0tMTcuMSA0LjhxLS4zIDAtLjEtLjIuMy0uNC44LS42YTMgMyAwIDAgMCAxLjQtMWwuNC0xLS4xLTEuNGEyIDIgMCAwIDAtLjgtMXEtLjYgMC0uOC0uNmwuNC0uOS42LTEuMnEuNi0uMy44LjJsLjUgMXEuNC40LjYgMWwuNCAxIC4yIDEuMy0uMiAxLjYtLjYuOHEtLjQuNS0xIC43LS40LjMtLjkuNEg0Njh6bS02LjkuNHEtLjMtLjItLjMtLjZjMC0uNCAwLS4zLjMtLjZxLjQtLjYgMS40IDB0MSAuMXEuMi0uNCAxLS41bC41LjJxLjMuMi4zLjd0LS4zLjhxLS4zLjItLjcuMmExIDEgMCAwIDEtLjgtLjZxMC0uNC0uMi0uMWwtLjIuMXEtLjQuMS0uOC41bC0uNS4xcS0uNCAwLS43LS4zbS0xOS44LTguOXEtMS4yLjEtMS41IDEuM2MuMi43LjggMS41LjQgMi4yLjMgMS0uOCAxLjQtMS41LjlxLS40LTEuNS0xLjMtM2MtLjgtLjItMS4xIDEuMS0xLjcgMS42LjMuNyAxLjEgMS40IDEuMiAyLjNxLjEgMS42LTEuMSAyLjRjLS43LjctMS43LjUtMi41LjYtMSAuNi43LjggMS4yLjhxMS42LjMgMy0uOGMuNy0uMy42LTEuNyAxLjUtMS44bDQuOC4zYy44LjIgMi4xLS4xIDIuNy41IDAgMSAxIDEuOCAxLjkgMi4yLjUuMiAxLS41IDEuNS0uNiAxLS4zLjctMS41IDEuMy0yaDVjLjIgMCAuMy0uNS42LS43bC0uMi0xLjljLS4zLS44IDAtMS44LS41LTIuNS0uOS0uMi0xLjYuNS0yLjQuNnEtMS42LjctMS44IDIuM2MtLjUuOS0xLjQtLjItMS0xbC0uMS0xYy0uNS0uNS0xLjQtLjMtMi4xLS40bC0zLS4ycS0xLjUuMS0yLjctLjFjLTEgMC0xLTEtMS0xLjh6bTIgMy43IDEgLjFoMS4zcTEuNS4zIDMgLjIuMyAwIC42LjR2MnEwIC41LS4yLjhsLS4yLjItLjctLjV2LTEuNGwtLjctLjMtMi42LS4xLTItLjFxLS41IDAtLjktLjQtLjItLjQuNC0uN3ptMTEuMy4zcS4yIDAgLjIuM2wuMi41cTAgLjItLjIuMi0uOC4zLTEuMiAwbC4yLS42eiIvPgogICAgICA8L2c+CiAgICA8L2c+CiAgICA8cGF0aCBzdHJva2Utd2lkdGg9IjEuMSIgZD0iTTQ1MCAzMjcuMmMzMi42LTI1IDI5LjgtNjEuOCAyOS44LTYxLjhsLTIuNS4yYy02LjkgMC0yMy4yLTQtMjctOC45LTQgNC41LTIwLjggOS0yNy42IDlsLTIuNS0uM3MtMi45IDM2LjcgMjkuOCA2MS44eiIvPgogICAgPHBhdGggc3Ryb2tlLXdpZHRoPSIuOSIgZD0iTTQ3Ny4yIDI2OGgtLjhjLTYuMiAwLTIwLjYtMy4xLTI2LjItNy45LTUuOCA0LjQtMjAuNSA4LTI2LjYgOGwtLjgtLjFhNzMgNzMgMCAwIDAgMi42IDE4LjcgNzEgNzEgMCAwIDAgMjQuNiAzNy4xIDcxIDcxIDAgMCAwIDI0LjYtMzcuMiA3MyA3MyAwIDAgMCAyLjYtMTguNnoiLz4KICAgIDxwYXRoIGZpbGw9IiNjMDkzMDAiIHN0cm9rZT0ibm9uZSIgZD0iTTQzOS40IDI2NWE2MiA2MiAwIDAgMS0xNi42IDNsLjEgNC4xYTczIDczIDAgMCAwIDIuNSAxNC41IDcxIDcxIDAgMCAwIDE0IDI2Ljh6bTIwLjYgMHY0OS4yYTcxIDcxIDAgMCAwIDE0LjYtMjcuNiA3MyA3MyAwIDAgMCAyLjUtMTQuNWwuMS00aC0uOGMtMy44IDAtMTAuNC0xLjItMTYuNC0zLjJ6Ii8+CiAgICA8ZyBzdHJva2Utd2lkdGg9IjEuMyI+CiAgICAgIDxwYXRoIHN0cm9rZS13aWR0aD0iMS4yIiBkPSJNNDYyLjMgMjUzYy43LjEtLjktMy41LS45LTMuNSAxLjggMS44IDguNCAyLjMgOC40IDIuMy00LTEuOC04LTE1LjEtNy41LTI1LjguNC0xMC42LTEuNS0xNC44LTMtMTYuNC0yLTItOC41LTMuOC0xMi43LTQtMi41LS4xLTIgMS44LTIgMS44LTQuNS0xLjEtOS0xLjYtMTEtLjItMS44IDEuMi0yLjIgNy41LS44IDYuNCAzLjMtMi43IDYuMi0uMiA4LjIgMi43IDEuOCAyLjUgMS43IDkuNy0uOSAxOC4yYTYwIDYwIDAgMCAxLTEwIDE3LjdjNCAwIDkuNi0zLjUgOS42LTMuNWwtMS4zIDUuNWM0LjItMiA3LjUtNS4xIDcuNS01LjFsNCA0LjJjMS4zLTEuOCA0LTQuMiA0LTQuMnMzLjMgMy41IDguNCA0eiIvPgogICAgICA8cGF0aCBmaWxsPSJub25lIiBkPSJNNDQ2LjEgMjI3LjZzLTIuMiAxNi40LTYuNCAyMW0xMC0yMS41cy0xIDE2LjctMy44IDIybTYuOS0yMS4zczAgMTguMiAxIDIxLjNtMy0yMC40cy44IDE1LjMgNC42IDIwLjgiLz4KICAgICAgPHBhdGggZmlsbD0iI2MwOTMwMCIgc3Ryb2tlLXdpZHRoPSIuMyIgZD0iTTQ0MiAyMTkuNmE4IDggMCAwIDAtMS0zLjNjLTItMy00LjktNS40LTguMi0yLjcgMCAwIDEuMS0zLjUgMy42LTMuNiAxLjgtLjEgNi4xIDEuNCA5LjkgNy44IDAgMC0yLjgtLjYtMy41IDAtMS4yIDEtLjcgMS44LS43IDEuOHoiLz4KICAgICAgPHBhdGggZmlsbD0iI2MwOTMwMCIgc3Ryb2tlLXdpZHRoPSIuMyIgZD0iTTQzMi40IDIwOS4zcS40LTEuNiAxLjMtMi4xYzItMS40IDYuNC0xIDEwLjkuMiAwIDAtLjQtMS45IDItMS44IDQuMi4yIDEwLjYgMiAxMi42IDRhOCA4IDAgMCAxIDEuNSAyLjRjLTEtMS40LTMuOC0xLjMtNC41LTEuMi0xIC4xLTEuNyAwLTMuMS40cS0xLjIuMy0yLjMuOGMtLjQuNC0uOCAxLjYtMS40IDEuNi0xIDAtMS0uMi0xLjMtLjVxLS40LTEtLjktMS0xLjYuMi01LTIuNWMtMi4zLTEuOC0zLjItMi4yLTYtMi0zIC4yLTMuOCAxLjktMy44IDEuOXoiLz4KICAgICAgPGNpcmNsZSBjeD0iNDQ4LjgiIGN5PSIyMTAuNyIgcj0iMS4yIiBzdHJva2U9Im5vbmUiLz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=", "lb": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWxiIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGRlZnM+CiAgICA8Y2xpcFBhdGggaWQ9ImxiLWEiPgogICAgICA8cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNLTg1LjMgMGg2ODIuNnY1MTJILTg1LjN6Ii8+CiAgICA8L2NsaXBQYXRoPgogIDwvZGVmcz4KICA8ZyBjbGlwLXBhdGg9InVybCgjbGItYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgwKXNjYWxlKC45Mzc1KSI+CiAgICA8ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij4KICAgICAgPHBhdGggZmlsbD0iI2VlMTYxZiIgZD0iTS0xMjggMzg0aDc2OHYxMjhoLTc2OHptMC0zODRoNzY4djEyOGgtNzY4eiIvPgogICAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTEyOCAxMjhoNzY4djI1NmgtNzY4eiIvPgogICAgPC9nPgogICAgPHBhdGggZmlsbD0iIzAwYTg1MCIgZD0iTTI1Mi4xIDEzMGMtNy44IDE1LjUtMTMgMTUuNS0yNiAyNi01LjIgNS4xLTEzIDcuNy0yLjYgMTMtMTAuNSA1LjEtMTUuNyA3LjctMjAuOSAxOC4xbDIuNiAyLjZzMTAtNC44IDEwLjQtMi42YzEuOCAyLjEtMTMgMTAtMTQuOSAxMS4zbC0xMSA3Yy0xMy4xIDEwLjMtMjEgNy43LTI4LjcgMjMuM2wyNi0yLjZjNS4yIDE4LjItMTMgMjAuOC0yNiAyOC42bC0yMC45IDEzYzUuMyAxOC4yIDIwLjkgNy44IDMzLjkgMi42bDIuNiAyLjZ2NS4ybC0yNiAxM3MtMzAuOCAxNy42LTMxLjMgMTguMmMtLjIgMSAwIDUuMiAwIDUuMiAxMC40IDIuNiAyNiA1LjIgMzYuNSAwIDEzLTUuMiAxNS42LTEwLjQgMzEuMi0xMC40YTEwMSAxMDEgMCAwIDEtNTIgMjAuOHYxMC40YzE1LjYgMCAyNiAwIDM5LTIuNmwzMy44LTEwLjRjNy44IDAgMTUuNyA3LjggMTMgMTUuNi03LjcgMjguNi0zOSAyMy40LTQ5LjQgNDYuOEwyMTMgMzY5YzEwLjQtNS4yIDIwLjgtMTAuMyAzMy44LTcuNyAxNS42IDUuMiAxNS42IDE1LjYgMzYuNCAyMC44bC01LjItMTNjNS4yIDIuNiAxMC40IDIuNiAxNS43IDUuMiAxMyA1LjIgMTUuNiAxMC40IDMxLjIgNy44LTEzLTE1LjYtMTUuNi0xMy0yNi0yMy40LTEwLjQtMTUuNi0xNS43LTM5IDAtNDEuNmwxOC4yIDUuMmMxOC4yIDIuNiAxOC4yLTIuNiA0NC4yIDcuOCAxNS43IDUuMiAyMC45IDEzIDM5IDcuOC03LjctMTguMi0zNi4zLTMxLjItNTQuNi0zNi40IDIwLjktMTMgMTUuNiA1LjIgNDQuMy0yLjZ2LTUuMkMzNjkuMyAyNzggMzYxLjQgMjY1IDMzMi44IDI2NWw0NC4zLTUuMnYtNS4ycy00My43LTExLjQtNDQuNy0xMS45Yy4zLTEuMyAxLjQtMy4zIDQuMy00LjUgOC4zIDUuNCAzMy4zIDQuOCAzNC44IDQuNy0uOC02LjQtMTIuNy0xMS43LTIzLTE2LjkgMCAwLTQ0LjctMjcuNS00NC45LTI5LjkuOS03IDE4LjMgMS4xIDM3IDYuNS01LjItMTAuNC0xNS42LTE1LjYtMjYtMTguMmwxNS42LTIuNmMtMTAuNC0yMy40LTM2LjQtMjAuOC01Mi0zMS4yLTEwLjUtNy44LTEwLjUtMTMtMjYuMS0yMC43eiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIzLjIiIGQ9Ik0yMjQgMzAzYzEuOS02LjEgNC40LTExLjYtNy4yLTE2LjlzNS44IDIxLjEgNy4yIDE3em0xMy43LTEyLjNjLTIuMy4zLTMuNiA4LjggMS4xIDExLjIgNS4yLjggMS0xMS4xLTEuMS0xMS4ybTEzLjUtMWMtMi40LjgtMi41IDEyLjggNiAxMC42IDguNi0yLjEgMC0xMS41LTYtMTAuNXpNMjY3IDI1OWMxLjgtMy0uMS0xNS03LjQtMTBzNSAxMC44IDcuNCAxMG0tMTYtMTBjMi4zLS45IDIuNS04LjMtNC02LjMtNi4zIDEuOSAyLjMgNy44IDQgNi4zbS0xNC40IDIuOXMtNC41LTYuMi04LTQuOWMtNC4zIDQuMiA4LjMgNSA4IDQuOU0xODcgMjcxLjdjMS45LjIgMTYtMi4zIDIwLjktNy44cy0yNS4xIDIuMy0yNS4xIDIuNCAyLjggNC45IDQuMiA1LjRtMTQxLjEtMzVjLjctMS4zLTcuNS03LjEtMTIuNC00LjgtMS4zIDQuMyAxMi40IDUuNyAxMi40IDQuOG0tMjcuOC0xNGMxLjYtMi4yLTMuNS0xMS4zLTEzLjctNi4yLTEwLjIgNSAxMC43IDkuOCAxMy43IDYuM3ptLTMyLjEtNS4zczIuNS04LjIgOC42LTYuNmM3IDUuMy04LjMgNi45LTguNiA2LjZtLTYtNi4yYy0xLTIuMy03LjMtMS0xNC42IDMuOS03LjQgNC43IDE2LjggMS40IDE0LjYtNHptMTguNy0yMi4xczYuNS0zIDguNSAwYzIuNyA0LjMtOC42IDAtOC41IDBtLTUuNS0yLjljLTEuMy0yLjYtOC41LTIuOS04LjMgMS0xLjIgMyA5LjQgMi40IDguMy0xbS0xNy4yIDBjLS43LTEuNS0xMSAwLTE0IDYuMiA1IDIuNCAxNi4zLTIuMyAxNC02LjJtLTIyIDYuM3MtMTMuNCA4LjMtMTQuMyAxNC4zYy40IDUuMiAxNi44LTkuNCAxNi44LTkuNHMxLjQtNS44LTIuNC00Ljl6bS0xNC45LTcuNWMuNC0xLjcgNi43LTUuNiA3LjItNS4zLjUgMS43LTUuMSA2LjMtNy4yIDUuM200LjMgMzEuNmMuMy0yLjUtMTYtMi4zLTkuOSA1LjIgNS4yIDYuMyAxMS00LjEgOS45LTUuMm0tMTUgMTAuN2MtLjgtMS42LTItNi00LjItNi40LTEuOSAwLTExLjcgMi0xMi41IDMuNi0uNCAxLjMgNC4xIDkuNCA1LjYgOS42IDEuOC43IDEwLjktNiAxMS4yLTYuOHptODguNCA1NS4yYy41LTEuOCAxNy4zLTcuNSAyMy0yIDYuOCA5LjMtMjMuNCA1LTIzIDJtNDYgMTAuOWMzLjctNi4yLTExLjMtMTMuNi0xNy42LTYuNSAyLjIgOC41IDE0LjYgMTEuNiAxNy42IDYuNSIvPgogIDwvZz4KPC9zdmc+Cg==", "iq": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWlxIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTYwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMCAwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMCAzMjBoNjQwdjE2MEgweiIvPgogIDxnIGZpbGw9IiMwMDdhM2QiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNzkuMyAtOTIuOClzY2FsZSgxLjc1MTgyKSI+CiAgICA8cGF0aCBkPSJtMzI1LjUgMTczLjItMS40LTFxLS42LS43IDEuMi0uMiAzLjMgMSA1LjMtLjhsMS4zLTEuMSAxLjUuN3ExLjUuOCAyIC43Yy43LS4yIDIuMS0yIDItMi42IDAtLjcuNi0uNSAxIC4zLjYgMS42LS4zIDMuNS0yIDMuOXEtMSAuMy0yLjYtLjNjLTEuNC0uNS0xLjctLjUtMi40IDBhNSA1IDAgMCAxLTUuOS40bTUuOC01LjNhOCA4IDAgMCAxLTEtNHEuMS0uOS44LS42YzEgLjMgMS4yIDEgMSAzcTAgMi43LS44IDEuNm0tNjcuNi0xLjljLS4xIDEuMyAyLjQgNC42IDMuNSA1LjItLjguMy0xLjcuMi0yLjQuNS00IDQtMTguNCAxOC0yMSAyMS40IDcuOC4yIDE2LjQtLjEgMjMuNy0uNCAwLTUuMyA1LTUuNiA4LjQtNy41IDEuNyAyLjcgNiAyLjUgNi42IDYuNnYxNy42SDIxNmE5LjcgOS43IDAgMCAxLTEyLjMgNy41YzItMiA1LjQtMi44IDYuNi01LjcgMS02LjQtMi0xMC4zLTQtMTRhMjQgMjQgMCAwIDAgNy0zLjZjLTIuMyA3IDYuMiA2LjMgMTIuNCA2LjEuMi0yLjQuMS01LjItMS43LTUuNiAyLjMtLjkgMi43LTEuMiA2LjYtNC40djkuNmw0Ni4xLS4xYzAtMyAuOC03LjktMS42LTcuOS0yLjIgMCAwIDYuMi0xLjggNi4yaC0zNS43di02YzEuNS0xLjYgMS4zLTEuNSAxMS42LTExLjggMS0xIDguMy03LjYgMTQuNi0xMy43em04OS4xLS4zYzIuNSAxLjQgNC41IDMuMiA3LjUgNC0uMyAxLjMtMS41IDEuOC0xLjggMy4xdjI3YzMuNC43IDQuMi0xLjMgNS44LTIuMy40IDQuMyAzLjIgOC41IDMgMTJoLTE0LjV6bS0xOS40IDE0LjVzNS4zLTQuNSA1LjMtNC43VjE5OWgzLjhsLS4xLTI2LjNjMS41LTEuNiA0LjYtMy44IDUuMy01LjR2NDJoLTMzLjRjLS41LTguNy0uNi0xNy43IDkuNi0xNS44VjE5MGMtLjMtLjYtLjkuMS0xLS43IDEuNi0xLjYgMi4xLTIgNi41LTUuOGwuMSAxNS41aDMuOXptLTEyLjYgMTguNmMuNyAxIDMuMiAxIDMtLjgtLjMtMS41LTMuNS0xLTMgLjgiLz4KICAgIDxjaXJjbGUgY3g9IjIyNCIgY3k9IjIxNC40IiByPSIyIi8+CiAgICA8cGF0aCBkPSJNMjg3IDE2NS44YzIuNSAxLjMgNC41IDMuMiA3LjYgNC0uNCAxLjItMS41IDEuNy0xLjggM3YyN2MzLjQuNyA0LjEtMS4yIDUuNy0yLjMuNSA0LjMgMy4yIDguNiAzLjEgMTJIMjg3eiIvPgogIDwvZz4KPC9zdmc+Cg==", "ly": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWx5IiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGRlZnM+CiAgICA8Y2xpcFBhdGggaWQ9Imx5LWEiPgogICAgICA8cGF0aCBkPSJNMTY2LjctMjBoNjY2LjZ2NTAwSDE2Ni43eiIvPgogICAgPC9jbGlwUGF0aD4KICA8L2RlZnM+CiAgPGcgY2xpcC1wYXRoPSJ1cmwoI2x5LWEpIiB0cmFuc2Zvcm09Im1hdHJpeCguOTYgMCAwIC45NiAtMTYwIDE5LjIpIj4KICAgIDxwYXRoIGZpbGw9IiMyMzllNDYiIGQ9Ik0wLTIwaDEwMDB2NTAwSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMC0yMGgxMDAwdjM3NUgweiIvPgogICAgPHBhdGggZmlsbD0iI2U3MDAxMyIgZD0iTTAtMjBoMTAwMHYxMjVIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik01NDQuMiAxODUuOGE1NC4zIDU0LjMgMCAxIDAgMCA4OC40IDYyLjUgNjIuNSAwIDEgMSAwLTg4LjRNNTMwLjQgMjMwbDg0LjEtMjcuMy01MiA3MS41di04OC40bDUyIDcxLjV6Ii8+CiAgPC9nPgo8L3N2Zz4K", "pl": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXBsIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGcgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNjQwdjI0MEgweiIvPgogICAgPHBhdGggZmlsbD0iI2RjMTQzYyIgZD0iTTAgMjQwaDY0MHYyNDBIMHoiLz4KICA8L2c+Cjwvc3ZnPgo=", "tr": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXRyIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2UzMGExNyIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+CiAgPGNpcmNsZSBjeD0iMjU2IiBjeT0iMjQwIiByPSIxMjAiIGZpbGw9IiNmZmYiLz4KICA8Y2lyY2xlIGN4PSIyODYiIGN5PSIyNDAiIHI9Ijk2IiBmaWxsPSIjZTMwYTE3Ii8+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTM1MCAyNDAgMTA4LjUtMzUuMy02NyA5Mi40VjE4Mi45bDY3IDkyLjR6Ii8+Cjwvc3ZnPgo=", "bg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWJnIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg2NDB2MTYwSDB6Ii8+CiAgPHBhdGggZmlsbD0iIzAwOTY2ZSIgZD0iTTAgMTYwaDY0MHYxNjBIMHoiLz4KICA8cGF0aCBmaWxsPSIjZDYyNjEyIiBkPSJNMCAzMjBoNjQwdjE2MEgweiIvPgo8L3N2Zz4K", "it": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLWl0IiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCI+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz4KICAgIDxwYXRoIGZpbGw9IiMwMDkyNDYiIGQ9Ik0wIDBoMjEzLjN2NDgwSDB6Ii8+CiAgICA8cGF0aCBmaWxsPSIjY2UyYjM3IiBkPSJNNDI2LjcgMEg2NDB2NDgwSDQyNi43eiIvPgogIDwvZz4KPC9zdmc+Cg==", "in": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBpZD0iZmxhZy1pY29ucy1pbiIgdmlld0JveD0iMCAwIDY0MCA0ODAiPgogIDxwYXRoIGZpbGw9IiNmOTMiIGQ9Ik0wIDBoNjQwdjE2MEgweiIvPgogIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE2MGg2NDB2MTYwSDB6Ii8+CiAgPHBhdGggZmlsbD0iIzEyODgwNyIgZD0iTTAgMzIwaDY0MHYxNjBIMHoiLz4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCgzLjIgMCAwIDMuMiAzMjAgMjQwKSI+CiAgICA8Y2lyY2xlIHI9IjIwIiBmaWxsPSIjMDA4Ii8+CiAgICA8Y2lyY2xlIHI9IjE3LjUiIGZpbGw9IiNmZmYiLz4KICAgIDxjaXJjbGUgcj0iMy41IiBmaWxsPSIjMDA4Ii8+CiAgICA8ZyBpZD0iaW4tZCI+CiAgICAgIDxnIGlkPSJpbi1jIj4KICAgICAgICA8ZyBpZD0iaW4tYiI+CiAgICAgICAgICA8ZyBpZD0iaW4tYSIgZmlsbD0iIzAwOCI+CiAgICAgICAgICAgIDxjaXJjbGUgcj0iLjkiIHRyYW5zZm9ybT0icm90YXRlKDcuNSAtOC44IDEzMy41KSIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMCAxNy41LjYgNyAwIDJsLS42IDV6Ii8+CiAgICAgICAgICA8L2c+CiAgICAgICAgICA8dXNlIHhsaW5rOmhyZWY9IiNpbi1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxNSkiLz4KICAgICAgICA8L2c+CiAgICAgICAgPHVzZSB4bGluazpocmVmPSIjaW4tYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoMzApIi8+CiAgICAgIDwvZz4KICAgICAgPHVzZSB4bGluazpocmVmPSIjaW4tYyIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoNjApIi8+CiAgICA8L2c+CiAgICA8dXNlIHhsaW5rOmhyZWY9IiNpbi1kIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxMjApIi8+CiAgICA8dXNlIHhsaW5rOmhyZWY9IiNpbi1kIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTIwKSIvPgogIDwvZz4KPC9zdmc+Cg==", "us": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJmbGFnLWljb25zLXVzIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+CiAgPHBhdGggZmlsbD0iI2JkM2Q0NCIgZD0iTTAgMGg2NDB2NDgwSDAiLz4KICA8cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMzciIGQ9Ik0wIDU1LjNoNjQwTTAgMTI5aDY0ME0wIDIwM2g2NDBNMCAyNzdoNjQwTTAgMzUxaDY0ME0wIDQyNWg2NDAiLz4KICA8cGF0aCBmaWxsPSIjMTkyZjVkIiBkPSJNMCAwaDM2NC44djI1OC41SDAiLz4KICA8bWFya2VyIGlkPSJ1cy1hIiBtYXJrZXJIZWlnaHQ9IjMwIiBtYXJrZXJXaWR0aD0iMzAiPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE0IDAgOSAyN0wwIDEwaDI4TDUgMjd6Ii8+CiAgPC9tYXJrZXI+CiAgPHBhdGggZmlsbD0ibm9uZSIgbWFya2VyLW1pZD0idXJsKCN1cy1hKSIgZD0ibTAgMCAxNiAxMWg2MSA2MSA2MSA2MSA2MEw0NyAzN2g2MSA2MSA2MCA2MUwxNiA2M2g2MSA2MSA2MSA2MSA2MEw0NyA4OWg2MSA2MSA2MCA2MUwxNiAxMTVoNjEgNjEgNjEgNjEgNjBMNDcgMTQxaDYxIDYxIDYwIDYxTDE2IDE2Nmg2MSA2MSA2MSA2MSA2MEw0NyAxOTJoNjEgNjEgNjAgNjFMMTYgMjE4aDYxIDYxIDYxIDYxIDYweiIvPgo8L3N2Zz4K"};
const COUNTRIES = [['Tunisie', 'tn'], ['Égypte', 'eg'], ['Liban', 'lb'], ['Irak', 'iq'], ['Libye', 'ly'], ['Pologne', 'pl'], ['Turquie', 'tr'], ['Bulgarie', 'bg'], ['Italie', 'it'], ['Inde', 'in'], ['États-Unis', 'us']];
const spkCount = c => TIDS_SPEAKERS.filter(s => s.country.split(' / ').includes(c)).length;
Pages.association = () => `
 ${phero("L'association", 'À propos de TAMAD', 'Au-delà de la formation,<br><em style="color:#9ACD1E">une vision.</em>', "Tunisian Association of Microscopic and Aesthetic Dentistry : une association de formation continue en médecine dentaire, des masterclasses aux congrès internationaux.", IMG.g2)}
 <nav class="subnav2" aria-label="Sections de la page"><div class="sn-in">${ABOUT_SECTIONS.map((s, i) => `<a href="#${s[0]}" data-scroll><i>0${i + 1}</i>${s[1]}</a>`).join('')}</div></nav>

 <section id="histoire" class="section a-hist"><div class="wrap">
  <div class="head-row rv"><div><p class="eyebrow">01 · Histoire</p><h2 class="h2">Une association née d'une <em>exigence.</em></h2></div>
   <p class="lead">TAMAD réunit des praticiens convaincus que la précision clinique s'apprend, se transmet et se partage. Depuis ${CONTACT.place}, aux Berges du Lac 1, l'association organise formations pratiques, masterclasses et congrès.</p></div>
  <ol class="htl rv">${[
   ['[Année à confirmer]', 'Création de TAMAD', 'Tunisian Association of Microscopic and Aesthetic Dentistry.', ''],
   ['Février 2025', 'ENDOTRIP', `Formation hands-on en endodontie à ${CONTACT.place}.`, IMG.endotrip],
   ['2026', 'Deux cycles longs', 'Master Program en chirurgie paro-implantaire et Orthodontics, A New Vision.', IMG.handson],
   ['Octobre 2026', 'TIDS 2026 · 2e édition', '14 conférenciers de 11 pays au Radisson Blu Hotel, Tunis.', IMG.tidsStage],
   ['2027', 'Un nouveau cycle', 'ENDOTRIP, Initiation à la paro-implantologie, Bonded Ceramic Veneers.', IMG.g3]
  ].map((e, i) => `<li class="${i === 3 ? 'hl' : ''}">${e[3] ? `<div class="htl-img"><img src="${e[3]}" alt="" loading="lazy"></div>` : '<div class="htl-img htl-logo"><img src="' + IMG.logoWhite + '" alt="TAMAD"></div>'}<p class="y">${e[0]}</p><h4>${e[1]}</h4><p>${e[2]}</p></li>`).join('')}</ol>
  <p class="note-s rv">${I.info}<span>Date de création et grandes étapes : <b>à compléter par TAMAD</b>.</span></p>
 </div></section>

 <section id="mission" class="section on-dark a-mission"><div class="wrap">
  <div class="head-row rv"><div><p class="eyebrow light">02 · Mission</p><h2 class="h2">Transformer le savoir en <em>compétences cliniques.</em></h2></div><p class="lead">Offrir aux praticiens une formation continue exigeante, fondée sur les données probantes et ancrée dans la pratique.</p></div>
  <div class="mgrid rv">${[['Former', 'Des programmes structurés, du fondamental à l’avancé, animés par des experts reconnus.', MQI.book], ['Pratiquer', 'Des travaux pratiques encadrés et des groupes à taille humaine.', MQI.hand], ['Rassembler', 'Des rencontres scientifiques qui font dialoguer la Tunisie et l’international.', MQI.users]].map((p, i) => `<div class="mcard"><span class="mi">${p[2]}</span><b>0${i + 1}</b><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div>
 </div></section>

 <section id="vision" class="a-vision"><img src="${IMG.g1}" alt="" class="bg"><div class="vv"></div><div class="wrap rv">
  <p class="eyebrow light center" style="justify-content:center">03 · Vision</p>
  <p class="quote">« Faire de Tunis une place de référence de la formation dentaire de haut niveau, où la rigueur scientifique rencontre <em>l'esthétique.</em> »</p>
  <p class="slogan">WE DON'T FOLLOW THE GAME. WE SET THE RULES.</p></div></section>

 <section id="valeurs" class="section a-values"><div class="wrap">
  <div class="head-row rv"><div><p class="eyebrow">04 · Valeurs</p><h2 class="h2">Ce qui guide <em>chaque formation.</em></h2></div><p class="lead">Six engagements qui se retrouvent dans chaque programme, chaque intervenant et chaque rencontre.</p></div>
  <div class="vbento">${VALUES.map((v, i) => `<article class="vt ${v[3]} rv" style="transition-delay:${i * 80}ms">${v[3].includes('v-photo') ? `<img src="${IMG.micro}" alt="" class="vbg">` : ''}<div class="vtop"><span class="vic">${v[2]}</span><b>0${i + 1}</b></div><div class="vbot"><h4>${v[0]}</h4><p>${v[1]}</p></div></article>`).join('')}</div>
 </div></section>

 <section id="team" class="a-team"><div class="wrap">
  <div class="team-head rv"><p class="eyebrow light">05 · Fondateur &amp; comité scientifique</p><h2 class="team-title">Team <span>TAMAD</span></h2></div>
  <div class="team-stage rv">
   <p class="ts-side l">La caution<br>scientifique<br>de nos programmes.</p>
   <div class="table"><img src="${IMG.logoColor}" alt="TAMAD"><span>Comité scientifique</span><small>Valide les contenus · Sélectionne les intervenants · Veille à la qualité pédagogique</small></div>
   ${TEAM.map(m => `<div class="seat s-${m.pos}${m.lead ? ' pres' : ''}"><div class="av">${m.mono ? `<span>${m.mono}</span>` : `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`}</div><div class="seat-tag">${m.lead ? '<em>Président</em>' : ''}<b>${m.name}</b><small>${m.role}</small></div></div>`).join('')}
   <p class="ts-side r">Une équipe au service<br>de l'excellence<br>clinique.</p>
  </div>
  <p class="team-note rv">${I.info}<span>Photos officielles, biographies et composition complète du comité : <b>à fournir par TAMAD</b>.</span></p>
 </div></section>

 <section id="collaborations" class="section a-collab"><div class="wrap">
  <div class="head-row rv"><div><p class="eyebrow">06 · Collaborations internationales</p><h2 class="h2">Un réseau qui dépasse <em>les frontières.</em></h2></div><p class="lead">Partenaires, institutions et événements avec lesquels TAMAD conçoit ses programmes.</p></div>
  <div class="cgrid">${COLLABS.map(c => `<${c.link ? `a href="${c.link}"` : 'article'} class="cc rv${c.big ? ' big' : ''}">
    <div class="cc-media">${c.video ? `<video src="${c.video}" muted loop playsinline autoplay></video>` : c.img ? `<img src="${c.img}" alt="" loading="lazy" style="object-position:${c.pos}">` : `<div class="cc-ph"><img src="${IMG.logoWhite}" alt=""><span>Visuel à venir</span></div>`}
     ${c.gallery ? `<div class="cc-gal">${c.gallery.map(g => `<img src="${g}" alt="" loading="lazy">`).join('')}</div>` : ''}
     <span class="cc-tag">${c.tag}</span>${c.link ? `<span class="circ" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>` : ''}</div>
    <div class="cc-body"><h4>${c.title}</h4><p>${c.text}</p></div></${c.link ? 'a' : 'article'}>`).join('')}</div>
  <div class="ctry rv"><div class="ctry-h"><p class="eyebrow">Pays représentés au TIDS 2026</p><p class="ctry-n"><b>11</b> pays · <b>14</b> conférenciers</p></div>
   <div class="ctry-grid">${COUNTRIES.map(c => { const n = spkCount(c[0]); return `<div class="cty"><img src="${FLAGS[c[1]]}" alt=""><span>${c[0]}</span>${n ? `<small>${n} conf.</small>` : ''}</div>`; }).join('')}</div></div>
 </div></section>
 ${ctaBlock('#FFFFFF')}`;

/* ---------- FORMATIONS ---------- */
let fFilter = { st: 'all', cat: 'all', q: '' };
Pages.formations = () => `
 ${phero('Formations', 'Formation continue', 'Cultivez votre<br><em style="color:#9ACD1E">expertise.</em>', 'Des programmes conçus pour perfectionner vos compétences, enrichir votre pratique et accompagner votre évolution professionnelle.', IMG.handson)}
 <section class="section" style="padding-top:20px"><div class="wrap">
  <div class="filters">
   <div class="fchips" role="group" aria-label="Filtrer par statut">${[['all', 'Toutes'], ['open', 'Inscriptions ouvertes'], ['soon', 'Prochainement'], ['ongoing', 'En cours'], ['full', 'Complet']].map(x => `<button type="button" data-st="${x[0]}" class="${fFilter.st === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
   <div style="display:flex;gap:12px;flex-wrap:wrap">
    <label class="sr" for="fcat" style="position:absolute;left:-9999px">Discipline</label>
    <select id="fcat" class="sel" style="height:44px;min-width:220px"><option value="all">Toutes les disciplines</option><option value="endo">Endodontie</option><option value="implant">Paro-implantologie</option><option value="esth">Dentisterie esthétique</option><option value="ortho">Orthodontie</option></select>
    <label class="search">${I.search}<input id="fq" type="search" placeholder="Rechercher une formation, un formateur" aria-label="Rechercher" value="${esc(fFilter.q)}"></label>
   </div></div>
  <div id="flist"></div>
 </div></section>
 <section class="section tight" style="background:#fff"><div class="wrap split" style="align-items:flex-start">
  <div><p class="eyebrow">Comment s'inscrire</p><h2 class="h2" style="font-size:clamp(32px,3.6vw,48px)">Trois étapes, <em>aucun paiement en ligne.</em></h2></div>
  <ol class="pillars" style="border-color:var(--line)">${[['Inscription en ligne', 'Choisissez votre formation et remplissez vos coordonnées. Vous recevez immédiatement un e-mail de confirmation avec votre référence.'], ['Règlement', 'Réglez par virement, en espèces auprès d’un membre de TAMAD ou par chèque, en indiquant votre référence.'], ['Confirmation', 'Dès réception du paiement, votre inscription est confirmée par e-mail et visible dans votre espace participant.']].map((p, i) => `<li style="border-color:var(--line)"><span class="n" style="color:var(--gold);font-size:44px;flex-basis:70px">0${i + 1}</span><div><h3 style="color:var(--midnight)">${p[0]}</h3><p style="color:var(--slate)">${p[1]}</p></div></li>`).join('')}</ol>
 </div></section>`;
function renderFList() {
  const el = $('#flist'); if (!el) return;
  const q = fFilter.q.trim().toLowerCase();
  const items = allF().filter(f => (fFilter.st === 'all' || f.status === fFilter.st || (fFilter.st === 'open' && f.status === 'last')) && (fFilter.cat === 'all' || f.catKey === fFilter.cat) && (!q || (f.title + ' ' + f.sub + ' ' + TRAINERS[f.trainer].name + ' ' + f.cat).toLowerCase().includes(q)))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  el.innerHTML = items.length ? `<p class="muted" style="margin:0 0 24px;font-size:14px">${items.length} formation${items.length > 1 ? 's' : ''}</p><div class="cards">${items.map(card).join('')}</div>` : `<div class="empty"><p class="serif" style="font-size:26px;margin:0;color:var(--midnight)">Aucune formation ne correspond.</p><p>Modifiez vos filtres ou <a href="#/contact">contactez-nous</a> pour être informé(e) des prochaines sessions.</p><button class="btn btn-outline btn-sm" type="button" id="freset">Réinitialiser les filtres</button></div>`;
  observe();
  const r = $('#freset'); if (r) r.onclick = () => { fFilter = { st: 'all', cat: 'all', q: '' }; route(); };
}

Pages.formation = (id) => {
  const f = fx(id); if (!f.id) return Pages.notfound();
  const t = TRAINERS[f.trainer], st = STATUS[f.status], left = seatsLeft(f);
  return `
  <section class="phero on-dark" style="padding-bottom:110px"><img class="bg" src="${f.img}" alt="" style="opacity:.35;object-position:${f.imgPos}"><div class="veil"></div><div class="ring"></div>
   <div class="wrap"><nav class="crumbs"><a href="#/">Accueil</a><span>/</span><a href="#/formations">Formations</a><span>/</span><span>${esc(f.title)}</span></nav>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:24px"><span class="chip ${st.cls}"><span class="dot"></span>${st.label}</span><span class="chip" style="box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);color:#fff">${esc(f.cat)}</span></div>
   <h1 class="h1" style="font-size:clamp(42px,5.6vw,80px);max-width:980px">${esc(f.title)}</h1>
   <p class="lead" style="margin-top:20px;font-family:var(--serif);font-style:italic;font-size:22px">${esc(f.sub)}</p>
   <div class="trainer" style="margin-top:32px"><img src="${t.img}" alt="" style="object-position:${t.pos};width:64px;height:64px;border-color:rgba(255,255,255,.3)"><div><b style="color:#fff">${esc(t.name)}</b><span style="color:rgba(255,255,255,.7)">${esc(t.spec)}</span></div></div></div></section>
  <section class="section"><div class="wrap detail">
   <div class="prose">
    <h2>Présentation</h2><p>${esc(f.intro)}</p>
    ${f.partners ? `<p><b style="color:var(--midnight)">Partenaires :</b> ${esc(f.partners)}</p>` : ''}
    <h2>Programme</h2>
    <div class="modules">${f.program.map(m => `<div class="m"><div><b>${esc(m.t)}</b></div><div><span>${esc(m.d).toUpperCase()}</span>${m.items.length ? `<ul>${m.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></div>`).join('')}</div>
    ${f.programNote ? `<p style="margin-top:18px;font-size:14px" class="muted">${esc(f.programNote)}</p>` : ''}
    <h2>Le formateur</h2>
    <div style="display:flex;gap:28px;align-items:flex-start;flex-wrap:wrap"><img src="${t.img}" alt="Portrait de ${esc(t.name)}" style="width:200px;aspect-ratio:3/4;object-fit:cover;object-position:${t.pos}">
     <div style="flex:1;min-width:240px"><p class="serif" style="font-size:28px;color:var(--midnight);margin:0">${esc(t.name)}</p><p style="margin:6px 0 14px">${esc(t.spec)}</p>${t.creds ? `<ul style="color:var(--slate);line-height:1.9;padding-left:18px">${t.creds.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '<p class="tbc">Biographie détaillée à venir.</p>'}<a class="link" href="#/intervenants/${t.id}">Voir le profil</a></div></div>
    <h2>Modalités d'inscription</h2>
    <div class="notice">${I.info}<span>L'inscription se fait en ligne. <b>Aucun paiement en ligne</b> : vous réglez par virement, en espèces auprès d'un membre de TAMAD ou par chèque, en indiquant votre référence. Votre inscription est confirmée par e-mail dès réception du paiement.</span></div>
   </div>
   <aside class="aside">
    <div class="top"><p style="margin:0;font-family:var(--label);font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--muted)">TARIF</p><p style="margin:8px 0 0;font-family:var(--serif);font-size:38px;line-height:1">${f.price ? `${Number(f.price).toLocaleString('fr-FR')} <small style="font-family:var(--label);font-size:14px;font-weight:600">TND</small>` : '<span style="font-size:22px;color:var(--slate)">Communiqué sur demande</span>'}</p></div>
    <div class="rows"><div><span>DATES</span><b>${esc(f.dates)}</b></div><div><span>DURÉE</span><b>${esc(f.duration)}</b></div><div><span>LIEU</span><b>${esc(f.place)}</b></div><div><span>STATUT</span><b>${st.label}</b></div>${left != null ? `<div><span>PLACES</span><b>${left} restante${left > 1 ? 's' : ''}</b></div>` : ''}</div>
    <div class="bot">${st.mode ? `<a href="#/inscription/${f.id}" class="btn btn-primary btn-block">${st.cta} ${I.arrow}</a>` : `<p style="margin:0 0 14px;font-size:14px;color:var(--slate)">${f.closedGroup ? 'Groupe complet : formation en cours.' : 'Inscriptions fermées.'}</p><a href="#/contact" class="btn btn-outline btn-block">Être informé(e) de la prochaine session ${I.arrow}</a>`}
     <p style="margin:16px 0 0;font-size:13px;color:var(--muted);text-align:center">Infoline : ${CONTACT.phones.join(' · ')}</p></div>
   </aside></div></section>
  <section class="section tight" style="background:#fff"><div class="wrap"><p class="eyebrow">Autres formations</p><div class="cards" style="margin-top:32px;--nb:#fff">${allF().filter(x => x.id !== f.id && x.status !== 'ongoing').slice(0, 3).map(card).join('')}</div></div></section>`;
};

/* ---------- INSCRIPTION ---------- */
let regDraft = null;
Pages.inscription = (id) => {
  const f = fx(id); if (!f.id) return Pages.notfound();
  const st = STATUS[f.status];
  if (!st.mode) { location.hash = '#/formation/' + id; return ''; }
  if (!regDraft || regDraft.formation !== id) regDraft = { formation: id, step: 1, civ: '', payMethod: 'Virement bancaire', newsletter: true };
  const t = TRAINERS[f.trainer];
  const modeTxt = { inscription: 'Inscription', waitlist: "Liste d'attente", preinscription: 'Pré-inscription' }[st.mode];
  return `
  <section class="phero on-dark" style="padding:182px var(--pad) 70px"><div class="ring"></div><div class="wrap"><nav class="crumbs"><a href="#/">Accueil</a><span>/</span><a href="#/formation/${f.id}">${esc(f.title)}</a><span>/</span><span>${modeTxt}</span></nav>
   <p class="eyebrow light">${modeTxt} en ligne</p><h1 class="h1" style="font-size:clamp(40px,5vw,68px)">${esc(f.title)}</h1></div></section>
  <section class="section" style="padding-top:64px"><div class="wrap reg">
   <div><div class="stepper" id="stepper"></div><form class="panel" id="regform" novalidate></form></div>
   <aside class="recap"><div class="im"><img src="${f.img}" alt="" style="object-position:${f.imgPos}"></div><div class="bd">
    <span class="chip ${st.cls}"><span class="dot"></span>${st.label}</span>
    <h3 style="margin-top:16px">${esc(f.title)}</h3>
    <dl><dt>FORMATEUR</dt><dd>${esc(t.name)}</dd><dt>DATES</dt><dd>${esc(f.dates)}</dd><dt>DURÉE</dt><dd>${esc(f.duration)}</dd><dt>LIEU</dt><dd>${esc(f.place)}</dd><dt>TARIF</dt><dd>${money(f.price) || 'Communiqué sur demande'}</dd></dl>
    <p class="note">${st.mode === 'inscription' ? 'Aucun paiement en ligne. Vous recevrez un e-mail de confirmation avec votre référence et les modalités de règlement. Votre place est confirmée à réception du paiement.' : st.mode === 'waitlist' ? "La formation est complète : vous serez contacté(e) en priorité si une place se libère." : "Les inscriptions ne sont pas encore ouvertes : vous serez informé(e) en priorité."}</p>
   </div></aside></div></section>`;
};
function F(name, label, opts = {}) {
  const v = regDraft[name] == null ? '' : regDraft[name];
  const req = opts.req ? ' <i>*</i>' : '';
  const cls = 'field' + (opts.full ? ' full' : '');
  if (opts.type === 'select') return `<div class="${cls}"><label for="f_${name}">${label}${req}</label><select id="f_${name}" name="${name}" ${opts.req ? 'required' : ''}>${opts.options.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select><span class="msg"></span></div>`;
  if (opts.type === 'textarea') return `<div class="${cls}"><label for="f_${name}">${label}${req}</label><textarea id="f_${name}" name="${name}" placeholder="${esc(opts.ph || '')}">${esc(v)}</textarea>${opts.hint ? `<span class="hint">${opts.hint}</span>` : ''}<span class="msg"></span></div>`;
  return `<div class="${cls}"><label for="f_${name}">${label}${req}</label><input id="f_${name}" name="${name}" type="${opts.type || 'text'}" value="${esc(v)}" ${opts.req ? 'required' : ''} ${opts.ac ? `autocomplete="${opts.ac}"` : ''} placeholder="${esc(opts.ph || '')}">${opts.hint ? `<span class="hint">${opts.hint}</span>` : ''}<span class="msg"></span></div>`;
}
function renderReg() {
  const form = $('#regform'); if (!form) return;
  const f = fx(regDraft.formation), st = STATUS[f.status], s = regDraft.step;
  $('#stepper').innerHTML = [['01', 'Vos coordonnées'], ['02', 'Règlement & validation']].map((x, i) => `<div class="${i + 1 === s ? 'on' : i + 1 < s ? 'done' : ''}"><b>${x[0]}</b>${x[1]}</div>`).join('');
  let h = '';
  if (s === 1) h = `<h2>Vos coordonnées</h2><p class="muted" style="margin:0 0 30px">Tous les champs sont obligatoires.</p><div class="fgrid2">
   ${F('last', 'Nom', { req: true, ac: 'family-name' })}${F('first', 'Prénom', { req: true, ac: 'given-name' })}
   ${F('email', 'Adresse e-mail', { req: true, type: 'email', ac: 'email', ph: 'nom@cabinet.tn', hint: 'Votre confirmation y sera envoyée.' })}
   ${F('phone', 'Téléphone WhatsApp', { req: true, type: 'tel', ac: 'tel', ph: '+216 XX XXX XXX' })}
   ${F('city', 'Ville', { req: true, ac: 'address-level2', full: true })}</div>`;
  if (s === 2) h = `<h2>${st.mode === 'inscription' ? 'Règlement & validation' : 'Validation'}</h2>
   ${st.mode === 'inscription' ? `<p class="muted" style="margin:0 0 22px">Aucun paiement en ligne. Indiquez comment vous prévoyez de régler.</p>
   <div class="radio-cards" role="radiogroup" aria-label="Mode de règlement">${[['Virement bancaire', 'RIB envoyé par TAMAD'], ['Espèces', 'À remettre à un membre de TAMAD'], ['Chèque', "À l'ordre de TAMAD"]].map(o => `<label><input type="radio" name="payMethod" value="${o[0]}" ${regDraft.payMethod === o[0] ? 'checked' : ''}><b>${o[0]}</b><span>${o[1]}</span></label>`).join('')}</div>
   <div class="fgrid2" style="margin-top:26px">${F('billing', 'Facture au nom de', { full: true, ph: 'Nom, cabinet ou société', hint: 'Facultatif' })}</div>` : ''}
   <div style="margin-top:28px;padding:24px;background:var(--ivory)"><p style="margin:0 0 6px;font-family:var(--label);font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--muted)">RÉCAPITULATIF</p>
    <p style="margin:0;font-size:15px;line-height:1.8"><b>${esc(regDraft.first)} ${esc(regDraft.last)}</b> · ${esc(regDraft.email)}<br>WhatsApp ${esc(regDraft.phone)} · ${esc(regDraft.city || '')}</p>
    <button type="button" class="link" style="background:none;border:0;padding:0;margin-top:8px" data-goto="1">Modifier mes coordonnées</button></div>
   <div style="margin-top:26px;display:flex;flex-direction:column;gap:14px">
    <label class="check"><input type="checkbox" name="terms" ${regDraft.terms ? 'checked' : ''}><span>J'accepte les <a href="#/contact">conditions d'inscription</a> et le traitement de mes données par TAMAD pour la gestion de mon inscription. <i style="font-style:normal;color:var(--green-deep)">*</i></span></label>
    <label class="check"><input type="checkbox" name="newsletter" ${regDraft.newsletter ? 'checked' : ''}><span>Je souhaite recevoir les annonces des prochaines formations et congrès TAMAD.</span></label>
    <span class="msg" id="termsmsg" style="color:var(--alert);font-size:13px"></span></div>`;
  h += `<div class="actions">${s > 1 ? `<button type="button" class="btn btn-outline" data-prev>${I.back} Retour</button>` : '<span></span>'}
   ${s < 2 ? `<button type="submit" class="btn btn-dark">Continuer ${I.arrow}</button>` : `<button type="submit" class="btn btn-primary">${st.mode === 'inscription' ? 'Envoyer ma demande d’inscription' : st.mode === 'waitlist' ? "Rejoindre la liste d'attente" : 'Valider ma pré-inscription'} ${I.arrow}</button>`}</div>`;
  form.innerHTML = h;
  $$('input,select,textarea', form).forEach(el => {
    el.addEventListener('input', () => { regDraft[el.name] = el.type === 'checkbox' ? el.checked : el.value; const fd = el.closest('.field'); if (fd && fd.classList.contains('err')) validateField(el); });
    el.addEventListener('change', () => { regDraft[el.name] = el.type === 'checkbox' ? el.checked : el.value; });
    el.addEventListener('blur', () => { if (el.closest('.field')) validateField(el); });
  });
  const pv = $('[data-prev]', form); if (pv) pv.onclick = () => { regDraft.step--; renderReg(); scrollTo({ top: 0, behavior: 'smooth' }); };
  const gt = $('[data-goto]', form); if (gt) gt.onclick = () => { regDraft.step = 1; renderReg(); };
  form.onsubmit = (e) => { e.preventDefault(); submitStep(); };
}
function validateField(el) {
  const fd = el.closest('.field'); if (!fd) return true;
  const v = (el.value || '').trim(); let m = '';
  if (el.required && !v) m = 'Ce champ est obligatoire.';
  else if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Adresse e-mail invalide, par exemple nom@cabinet.tn.';
  else if (el.type === 'tel' && v && v.replace(/\D/g, '').length < 8) m = 'Numéro trop court : indiquez au moins 8 chiffres.';
  fd.classList.toggle('err', !!m); $('.msg', fd).textContent = m; el.setAttribute('aria-invalid', m ? 'true' : 'false');
  return !m;
}
function submitStep() {
  const form = $('#regform');
  const els = $$('input,select,textarea', form).filter(e => e.closest('.field'));
  const ok = els.map(validateField).every(Boolean);
  if (!ok) { const first = $('.field.err input,.field.err select', form); if (first) first.focus(); return; }
  if (regDraft.step < 2) { regDraft.step++; renderReg(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (!regDraft.terms) { $('#termsmsg').textContent = 'Merci d’accepter les conditions d’inscription pour continuer.'; return; }
  const f = fx(regDraft.formation), mode = STATUS[f.status].mode;
  const dup = Store.s.regs.find(r => r.formation === f.id && r.email.toLowerCase() === regDraft.email.trim().toLowerCase() && r.status !== 'cancelled');
  if (dup) { toast(`Une demande existe déjà pour cette adresse : <b>${dup.ref}</b>. Retrouvez-la dans votre espace participant.`, { label: 'Ouvrir mon espace', fn: () => location.hash = '#/espace-participant' }); return; }
  Store.s.seq++;
  const r = Object.assign({}, regDraft, {
    ref: 'TAMAD-27-' + String(Store.s.seq).padStart(4, '0'), created: Date.now(), email: regDraft.email.trim(),
    pay: mode === 'inscription' ? 'pending' : 'pending', paid: 0,
    status: mode === 'inscription' ? 'received' : mode, history: [{ at: Date.now(), txt: mode === 'inscription' ? 'Demande d’inscription reçue' : mode === 'waitlist' ? "Ajout sur liste d'attente" : 'Pré-inscription reçue' }]
  });
  delete r.step; delete r.terms;
  Store.s.regs.unshift(r); Store.save();
  const m = mailFor(mode === 'inscription' ? 'received' : mode, r);
  regDraft = null; SS.setItem('tamad_last', r.ref);
  location.hash = '#/confirmation/' + r.ref;
  setTimeout(() => toast(`E-mail de confirmation envoyé à <b>${esc(r.email)}</b>.`, { label: "Voir l'e-mail", fn: () => openMail(m.id) }), 400);
}
Pages.confirmation = (ref) => {
  const r = Store.s.regs.find(x => x.ref === ref); if (!r) return Pages.notfound();
  const f = fx(r.formation);
  const title = r.status === 'waitlist' ? "Vous êtes sur liste d'attente." : r.status === 'preinscription' ? 'Votre pré-inscription est enregistrée.' : 'Votre demande est bien reçue.';
  const mail = Store.s.mails.find(m => m.ref === r.ref);
  return `<section class="section" style="padding-top:110px"><div class="wrap" style="max-width:900px;text-align:center">
   <div style="width:84px;height:84px;margin:0 auto 34px;border-radius:50%;border:1px solid var(--green);display:flex;align-items:center;justify-content:center"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#3F6303" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
   <p class="eyebrow center" style="justify-content:center">Référence ${esc(r.ref)}</p>
   <h1 class="h2">${title}</h1>
   <p class="lead" style="margin:24px auto 0;max-width:620px">Un e-mail de confirmation vient d'être envoyé à <b style="color:var(--midnight)">${esc(r.email)}</b> avec le récapitulatif de votre ${r.status === 'received' ? 'inscription et les modalités de règlement' : 'demande'}.</p>
   <div style="margin-top:40px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap">${mail ? `<button type="button" class="btn btn-dark" data-openmail="${mail.id}">${I.mail} Voir l'e-mail reçu</button>` : ''}<a href="#/espace-participant" class="btn btn-outline">Accéder à mon espace participant ${I.arrow}</a></div>
   ${r.status === 'received' ? `<div style="margin-top:64px;text-align:left" class="panel"><p class="eyebrow" style="margin-bottom:18px">Prochaines étapes</p><ol class="pillars" style="border-color:var(--line)">
    <li style="border-color:var(--line);padding:24px 0"><span class="n" style="color:var(--gold);font-size:40px;flex-basis:64px">01</span><div><h3 style="color:var(--midnight);font-size:24px">Réglez votre inscription</h3><p style="color:var(--slate)">${esc(r.payMethod)} · ${money(f.price) || 'montant communiqué par TAMAD'}. Indiquez la référence ${esc(r.ref)}.</p></div></li>
    <li style="border-color:var(--line);padding:24px 0"><span class="n" style="color:var(--gold);font-size:40px;flex-basis:64px">02</span><div><h3 style="color:var(--midnight);font-size:24px">Recevez votre confirmation</h3><p style="color:var(--slate)">Dès que le secrétariat enregistre votre paiement, un e-mail confirme votre place.</p></div></li>
    <li style="border-color:var(--line);padding:24px 0"><span class="n" style="color:var(--gold);font-size:40px;flex-basis:64px">03</span><div><h3 style="color:var(--midnight);font-size:24px">Suivez votre dossier</h3><p style="color:var(--slate)">Statut, paiements et e-mails sont regroupés dans votre espace participant.</p></div></li></ol></div>` : ''}
  </div></section>`;
};

/* ---------- INTERVENANTS ---------- */
Pages.intervenants = (id) => {
  const t = id && TRAINERS[id];
  return `${phero('Intervenants', 'Ceux qui transmettent', 'Des experts. Des visions.<br><em style="color:#9ACD1E">Une même exigence.</em>', 'Rencontrez les professionnels qui partagent leur expertise et contribuent à l’excellence de nos programmes scientifiques.', IMG.g3)}
  ${t ? trainerDetail(t) : ''}
  <section class="section"><div class="wrap"><div class="head-row rv"><div><p class="eyebrow">Nos formateurs</p><h2 class="h2">Les formateurs <em>TAMAD.</em></h2></div></div>
   <div class="people" style="margin-top:64px">${Object.values(TRAINERS).map(person).join('')}</div></div></section>
  <section class="section" style="background:#fff"><div class="wrap">
   <div class="head-row rv"><div><p style="margin:0;font-family:var(--label);font-size:11px;font-weight:600;letter-spacing:.22em;color:#8A5718">TIDS 2026 · 14 CONFÉRENCIERS · 11 PAYS</p><h2 class="h2" style="margin-top:16px">Ils ont pris la parole au <em>TIDS.</em></h2></div>
    <div class="fchips" id="ccchips"><button type="button" class="on" data-c="all">Tous les pays</button>${[...new Set(TIDS_SPEAKERS.map(s => s.country))].map(c => `<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
   <ul class="speakers" id="splist"></ul></div></section>
  ${ctaBlock('#FFFFFF')}`;
};
function trainerDetail(t) {
  const fs = allF().filter(f => f.trainer === t.id);
  const talk = TIDS_SPEAKERS.find(s => s.name.replace('Pr ', 'Pr. ').replace('Dr ', 'Dr. ') === t.name);
  return `<section class="section" style="background:#fff" id="profil"><div class="wrap split">
   <div class="rv" style="max-width:480px"><img src="${t.img}" alt="Portrait de ${esc(t.name)}" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:${t.pos}"></div>
   <div class="rv"><p class="eyebrow">${esc(t.tag)}</p><h2 class="h2">${esc(t.name)}</h2><p style="margin:12px 0 0;font-family:var(--label);font-size:12px;font-weight:600;letter-spacing:.16em;color:var(--slate)">${esc(t.spec.toUpperCase())}${t.country ? ' · ' + esc(t.country.toUpperCase()) : ''}</p>
    ${t.creds ? `<ul style="margin:26px 0 0;padding-left:18px;color:var(--slate);line-height:2">${t.creds.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : `<p class="lead" style="margin-top:26px">Biographie détaillée à venir.</p>`}
    ${talk ? `<div class="notice" style="margin-top:26px">${I.info}<span>Conférencier au TIDS 2026 : <b>${esc(talk.topic)}</b></span></div>` : ''}
    <p style="margin:34px 0 14px;font-family:var(--label);font-size:11px;font-weight:600;letter-spacing:.18em;color:var(--muted)">FORMATIONS TAMAD</p>
    <div style="display:flex;flex-direction:column;gap:10px">${fs.map(f => `<a href="#/formation/${f.id}" style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 20px;border:1px solid var(--line);text-decoration:none;color:var(--midnight)"><span><b class="serif" style="font-weight:400;font-size:21px">${esc(f.title)}</b><br><span style="font-size:13px;color:var(--muted)">${esc(f.dates)}</span></span><span class="chip ${STATUS[f.status].cls}">${STATUS[f.status].label}</span></a>`).join('')}</div></div>
  </div></section>`;
}
function renderSpeakers(c) {
  const el = $('#splist'); if (!el) return;
  el.innerHTML = TIDS_SPEAKERS.filter(s => c === 'all' || s.country === c).map((s, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="nm"><b>${esc(s.name)}</b><span>${esc(s.topic)}</span></span><span class="c">${esc(s.country.toUpperCase())}</span></li>`).join('');
}

/* ---------- CONGRÈS ---------- */
let tidsDay = 1;
Pages.congres = () => `
 <section class="phero tids" style="padding:222px var(--pad) 110px;text-align:center"><div class="halo" style="top:-420px;width:980px;height:980px"></div><div class="halo" style="top:-300px;width:740px;height:740px"></div>
  <div class="wrap"><nav class="crumbs" style="justify-content:center"><a href="#/">Accueil</a><span>/</span><span>Congrès &amp; Événements</span></nav>
  <img src="${IMG.tids}" alt="TIDS — Tunisian International Dental Symposium" style="width:min(520px,90%);margin:10px auto 0">
  <p style="margin:34px 0 0;font-family:var(--serif);font-style:italic;font-size:clamp(26px,3vw,38px);color:var(--tids-gold)">${TIDS.tagline}</p>
  <p style="margin:22px 0 0;font-family:var(--label);font-size:12px;font-weight:600;letter-spacing:.22em;color:var(--tids-cream)">${TIDS.edition.toUpperCase()} · ${TIDS.dates.toUpperCase()} · ${TIDS.venue.toUpperCase()}</p>
  <div style="margin-top:40px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap"><a href="#programme" data-scroll class="btn btn-gold">Revoir le programme ${I.arrow}</a><a href="${TIDS.site}" target="_blank" rel="noopener" class="btn btn-ghost-light" style="border-color:rgba(210,174,110,.6)">tidsymposium.com ${I.ext}</a></div></div></section>
 <section class="section tids" style="padding-top:40px"><div class="wrap">
  <div class="tids-panel rv"><div class="tids-figs" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div style="border-bottom:0"><b>14</b><span>Conférenciers internationaux</span></div><div style="border-bottom:0"><b>11</b><span>Pays représentés</span></div><div style="border-bottom:0;border-right:1px solid rgba(210,174,110,.25)"><b>14</b><span>Conférences</span></div><div style="border-bottom:0"><b>2+2</b><span>Jours scientifiques + workshops</span></div></div></div>
  <div class="split" style="margin-top:96px;align-items:flex-start;gap:72px">
   <div class="rv"><p class="eyebrow">Le symposium</p><h2 class="h2">Deux jours de science, <em>deux jours de pratique.</em></h2></div>
   <div class="rv"><p class="lead">Le ${TIDS.name} réunit chaque édition des cliniciens venus du monde entier autour de cinq disciplines. Organisé par TAMAD avec ${CONTACT.place}, il alterne conférences scientifiques et workshops hands-on en petits groupes.</p>
    <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:10px">${TIDS.disciplines.map(d => `<span class="tchip">${d.toUpperCase()}</span>`).join('')}</div>
    <p style="margin:28px 0 0;font-size:15px;color:rgba(244,237,225,.8)"><b style="color:var(--tids-gold);font-weight:600">${TIDS.workshops}.</b> Workshops animés par ${TIDS.workshopLeads.join(', ')}.</p></div></div>
  <div id="programme" style="margin-top:110px"><div class="head-row"><div><p class="eyebrow">Programme scientifique</p><h2 class="h2">Conférenciers &amp; <em>conférences.</em></h2></div>
   <div class="tabs" role="tablist"><button type="button" role="tab" data-day="1" class="${tidsDay === 1 ? 'on' : ''}">JOUR 01 · 30 OCT.</button><button type="button" role="tab" data-day="2" class="${tidsDay === 2 ? 'on' : ''}">JOUR 02 · 31 OCT.</button></div></div>
   <div class="prog" id="prog" style="margin-top:40px"></div></div>
 </div></section>
 <section class="section" style="background:#fff"><div class="wrap">
  <div class="head-row rv"><div><p class="eyebrow">Autres rendez-vous</p><h2 class="h2">Événements <em>TAMAD.</em></h2></div></div>
  <div class="partners rv" style="margin-top:48px;grid-template-columns:repeat(2,minmax(0,1fr))">
   <div><span>CO-ORGANISATION · 2026</span><h4 style="margin-top:10px">Winter Summit 2026</h4><p>Co-organisé à importance égale par TAMAD, l'ASDE et Dental Concept. L'ASDE y lance sa nouvelle marque d'implants MegaGen.</p></div>
   <div style="padding-left:28px;border-left:1px solid var(--line)"><span>TIDS · PROCHAINE ÉDITION</span><h4 style="margin-top:10px">TIDS — 3<sup>e</sup> édition</h4><p>Dates et lieu à annoncer. Inscrivez-vous à la newsletter pour être informé(e) en priorité.</p><a href="#newsletter" data-scroll class="link" style="display:inline-block;margin-top:14px">S'inscrire à la newsletter</a></div>
  </div></div></section>
 ${ctaBlock('#FFFFFF')}`;
function renderProg() {
  const el = $('#prog'); if (!el) return; let n = 0;
  el.innerHTML = (tidsDay === 1 ? TIDS.day1 : TIDS.day2).map(r => r[0] === 'brk' ? `<span class="brk">${esc(r[1].toUpperCase())}</span>` : `<div class="it"><span class="t">${r[0]}</span><span class="no">${String(++n).padStart(2, '0')}</span><span class="ti"><b>${esc(r[3])}</b>${r[4] ? `<span>${esc(r[4])}</span>` : ''}</span><span class="sp">${esc(r[1])}<i>${esc(r[2].toUpperCase())}</i></span></div>`).join('');
}

/* ---------- CONTACT ---------- */
Pages.contact = () => `
 ${phero('Contact', 'Contact & assistance', 'Parlons de votre<br><em style="color:#9ACD1E">prochaine formation.</em>', 'Une question sur un programme, une inscription ou un partenariat ? Notre équipe vous répond.', IMG.g1)}
 <section class="section"><div class="wrap split" style="align-items:flex-start">
  <div class="rv"><p class="eyebrow">Nous joindre</p>
   <div style="display:flex;flex-direction:column;gap:0;border-top:1px solid var(--midnight)">
    ${[['Infoline', CONTACT.phones.map(p => `<a href="tel:${p.replace(/\s/g, '')}" style="color:inherit;text-decoration:none">${p}</a>`).join('<br>')], ['Adresse', `${CONTACT.place}<br>${CONTACT.address}`], ['Instagram', `<a href="https://www.instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener" style="color:inherit">@${CONTACT.instagram}</a>`], ['E-mail', '<span class="tbc">Adresse officielle à communiquer</span>']].map(x => `<div style="display:grid;grid-template-columns:140px 1fr;gap:20px;padding:24px 0;border-bottom:1px solid var(--line)"><span style="font-family:var(--label);font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--muted);padding-top:6px">${x[0].toUpperCase()}</span><span class="serif" style="font-size:24px;line-height:1.35">${x[1]}</span></div>`).join('')}
   </div>
   <h3 class="h3" style="margin-top:56px" id="faq">Questions fréquentes</h3>
   ${[['Puis-je payer en ligne ?', 'Non. L’inscription se fait en ligne, le règlement par virement, en espèces auprès d’un membre de TAMAD ou par chèque. Votre place est confirmée à réception du paiement.'], ['Comment savoir si mon inscription est confirmée ?', 'Vous recevez un e-mail à chaque changement de statut, et le suivi est disponible dans votre espace participant.'], ['Que se passe-t-il si une formation est complète ?', "Vous pouvez rejoindre la liste d'attente : vous êtes contacté(e) en priorité si une place se libère."], ['Recevrai-je une attestation ?', 'Une attestation de participation est remise à l’issue de chaque formation suivie.']].map(q => `<details style="border-bottom:1px solid var(--line);padding:20px 0"><summary style="cursor:pointer;font-weight:600;font-size:16px">${q[0]}</summary><p style="margin:12px 0 0;color:var(--slate);line-height:1.7">${q[1]}</p></details>`).join('')}
  </div>
  <form class="panel rv" id="contactform" novalidate><h2>Écrivez-nous</h2><p class="muted" style="margin:0 0 28px">Réponse sous 48 heures ouvrées.</p>
   <div class="fgrid2">
    <div class="field"><label for="c_name">Nom complet <i>*</i></label><input id="c_name" name="name" required autocomplete="name"><span class="msg"></span></div>
    <div class="field"><label for="c_email">E-mail <i>*</i></label><input id="c_email" name="email" type="email" required autocomplete="email"><span class="msg"></span></div>
    <div class="field"><label for="c_phone">Téléphone</label><input id="c_phone" name="phone" type="tel" autocomplete="tel"><span class="msg"></span></div>
    <div class="field"><label for="c_sub">Objet <i>*</i></label><select id="c_sub" name="sub" required><option value="">Choisir…</option><option>Question sur une formation</option><option>Mon inscription</option><option>Congrès TIDS</option><option>Partenariat</option><option>Autre</option></select><span class="msg"></span></div>
    <div class="field full"><label for="c_msg">Message <i>*</i></label><textarea id="c_msg" name="msg" required></textarea><span class="msg"></span></div>
   </div>
   <div class="actions"><span></span><button class="btn btn-dark" type="submit">Envoyer le message ${I.arrow}</button></div></form>
 </div></section>`;

/* ---------- ESPACE PARTICIPANT ---------- */
const sess = { get: () => SS.getItem('tamad_user'), set: v => v ? SS.setItem('tamad_user', v) : SS.removeItem('tamad_user') };
let pendingCode = null;
Pages.participant = () => {
  const u = sess.get();
  if (!u) return `${phero('Espace participant', 'Espace participant', 'Votre parcours,<br><em style="color:#9ACD1E">en un coup d’œil.</em>', 'Suivez vos inscriptions, vos paiements et vos e-mails TAMAD.', null)}
   <section class="section portal"><div class="auth"><form class="panel" id="loginform" novalidate>
    ${!pendingCode ? `<h2>Connexion</h2><p class="muted" style="margin:0 0 26px">Saisissez l'adresse e-mail utilisée lors de votre inscription : nous vous envoyons un code à 6 chiffres.</p>
     <div class="field"><label for="l_email">Adresse e-mail</label><input id="l_email" type="email" required autocomplete="email" placeholder="nom@cabinet.tn"><span class="msg"></span></div>
     <button class="btn btn-dark btn-block" style="margin-top:24px" type="submit">Recevoir mon code ${I.arrow}</button>
     <p style="margin:20px 0 0;font-size:13px;color:var(--muted)">Pas encore inscrit(e) ? <a href="#/formations">Choisir une formation</a></p>
     <p style="margin:10px 0 0;font-size:13px;color:var(--muted)">Démo : essayez <button type="button" class="link" data-demo style="background:none;border:0;padding:0">yasmine.demo@exemple.tn</button></p>`
     : `<h2>Code de connexion</h2><p class="muted" style="margin:0 0 26px">Un code a été envoyé à <b style="color:var(--midnight)">${esc(pendingCode.email)}</b>. Il est valable 15 minutes.</p>
     <div class="field"><label for="l_code">Code à 6 chiffres</label><input id="l_code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required style="font-size:26px;letter-spacing:.4em;text-align:center"><span class="msg"></span></div>
     <button class="btn btn-dark btn-block" style="margin-top:24px" type="submit">Se connecter ${I.arrow}</button>
     <div style="display:flex;justify-content:space-between;margin-top:18px;font-size:13px"><button type="button" class="link" data-back style="background:none;border:0;padding:0">Changer d'adresse</button><button type="button" class="link" data-mail style="background:none;border:0;padding:0">Ouvrir l'e-mail reçu</button></div>`}
   </form></div></section>`;
  const regs = Store.s.regs.filter(r => r.email.toLowerCase() === u);
  const me = regs[0] || {};
  const mails = Store.s.mails.filter(m => m.to.toLowerCase() === u);
  return `<section class="phero on-dark" style="padding:182px var(--pad) 70px"><div class="ring"></div><div class="wrap" style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap">
   <div><p class="eyebrow light">Espace participant</p><h1 class="h1" style="font-size:clamp(40px,5vw,66px)">Bonjour ${esc(me.civ || '')} ${esc(me.last || u)}.</h1><p class="lead" style="margin-top:14px">${regs.length} dossier${regs.length > 1 ? 's' : ''} · ${esc(u)}</p></div>
   <div style="display:flex;gap:10px"><a href="#/formations" class="btn btn-primary">Nouvelle inscription ${I.arrow}</a><button type="button" class="btn btn-ghost-light" data-logout>Se déconnecter</button></div></div></section>
  <section class="section portal" style="padding-top:64px"><div class="wrap">
   ${regs.length ? regs.map(regCard).join('') : `<div class="empty"><p class="serif" style="font-size:26px;margin:0;color:var(--midnight)">Aucune inscription pour cette adresse.</p><p><a href="#/formations">Découvrir les formations</a></p></div>`}
   <div class="split" style="margin-top:64px;align-items:flex-start;gap:56px">
    <div><p class="eyebrow">Mes coordonnées</p>${me.ref ? `<div class="panel" style="padding:28px"><p style="margin:0;line-height:1.9;font-size:15px"><b>${esc([me.civ, me.first, me.last].filter(Boolean).join(' '))}</b><br>${esc(me.email)}<br>WhatsApp ${esc(me.phone)}<br>${esc(me.city || '')}</p><p class="muted" style="font-size:13px;margin:16px 0 0">Pour modifier vos coordonnées, contactez le secrétariat.</p></div>` : ''}</div>
    <div><p class="eyebrow">Mes e-mails</p><div class="table-wrap" style="border:1px solid var(--line)">${mails.length ? mails.map(m => `<button type="button" data-openmail="${m.id}" style="display:flex;justify-content:space-between;gap:16px;width:100%;text-align:left;padding:16px 20px;border:0;border-bottom:1px solid var(--line);background:#fff"><span style="font-size:14px;font-weight:600">${esc(m.subject.replace('TAMAD — ', ''))}</span><span style="font-size:12px;color:var(--muted);white-space:nowrap">${dtfmt(m.at)}</span></button>`).join('') : '<p style="padding:20px;margin:0" class="muted">Aucun e-mail.</p>'}</div></div>
   </div></div></section>`;
};
function regCard(r) {
  const f = fx(r.formation); const cancelled = r.status === 'cancelled';
  const steps = ['Demande reçue', 'Paiement', 'Inscription confirmée', 'Formation', 'Attestation'];
  const past = new Date(f.start) < new Date(), conf = r.status === 'confirmed';
  const stc = [ 'ok', cancelled ? 'x' : r.pay === 'paid' ? 'ok' : 'cur', conf ? 'ok' : '', conf ? (past ? 'ok' : 'cur') : '', conf && past ? 'cur' : '' ];
  const due = f.price ? Math.max(0, f.price - (r.pay === 'paid' ? f.price : r.paid || 0)) : null;
  return `<article class="reg-card"><div class="hd"><img src="${f.img}" alt="" style="object-position:${f.imgPos}"><div style="flex:1;min-width:0"><p style="margin:0;font-family:var(--label);font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--muted)">${esc(r.ref)}${r.demo ? '<span class="demo-flag">démo</span>' : ''}</p><h3>${esc(f.title)}</h3><p style="margin:4px 0 0;font-size:14px;color:var(--slate)">${esc(f.dates)} · ${esc(f.place)}</p></div>
   <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end"><span class="badge b-${r.status}">${REGST[r.status]}</span><span class="badge b-${r.pay}">Paiement : ${PAY[r.pay]}</span></div></div>
   ${['waitlist', 'preinscription'].includes(r.status) ? `<div style="padding:22px 28px" class="muted">${r.status === 'waitlist' ? "Vous serez contacté(e) en priorité si une place se libère." : "Vous serez informé(e) dès l'ouverture des inscriptions."}</div>` :
   `<div class="track">${steps.map((s, i) => `<div class="${stc[i]}">${s}</div>`).join('')}</div>`}
   <div class="grid3"><div><p class="k">MONTANT</p><p class="v">${money(f.price) || '—'}</p></div><div><p class="k">RÉGLÉ</p><p class="v">${r.pay === 'paid' ? (money(f.price) || 'Payé') : money(r.paid) || '0 TND'}</p></div><div><p class="k">RESTE À RÉGLER</p><p class="v">${cancelled ? '—' : due != null ? money(due) : 'À confirmer'}</p></div></div>
   ${r.status === 'received' ? `<div style="padding:20px 28px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center"><span style="font-size:14px;color:var(--slate)">Mode prévu : <b>${esc(r.payMethod || '—')}</b> · indiquez la référence <b>${esc(r.ref)}</b> lors du règlement.</span><button type="button" class="btn btn-outline btn-sm" data-print>Imprimer le récapitulatif</button></div>` : ''}
  </article>`;
}

/* ---------- ADMIN ---------- */
let adminTab = 'dash', aq = '', af = 'all', ap = 'all';
const asess = { get: () => SS.getItem('tamad_admin') === '1', set: v => v ? SS.setItem('tamad_admin', '1') : SS.removeItem('tamad_admin') };
Pages.admin = () => {
  if (!asess.get()) return `<section class="section portal" style="background:var(--midnight);min-height:100vh;padding-top:200px"><div class="auth"><form class="panel" id="adminlogin" novalidate>
   <img src="${IMG.logoColor}" alt="TAMAD" style="width:120px;margin-bottom:26px"><h2>Espace administrateur</h2><p class="muted" style="margin:0 0 26px">Accès réservé à l'équipe TAMAD.</p>
   <div class="field"><label for="a_pw">Mot de passe</label><input id="a_pw" type="password" required autocomplete="current-password"><span class="msg"></span></div>
   <button class="btn btn-dark btn-block" style="margin-top:24px" type="submit">Se connecter ${I.arrow}</button>
   <p style="margin:18px 0 0;font-size:13px;color:var(--muted)">Mot de passe de démonstration : <b>${ADMIN_PASSWORD}</b></p></form></div></section>`;
  const regs = Store.s.regs;
  const paidSum = regs.reduce((s, r) => s + (r.pay === 'paid' ? (fx(r.formation).price || 0) : r.pay === 'partial' ? (r.paid || 0) : 0), 0);
  return `<section style="background:var(--midnight);color:#fff;padding:148px var(--pad) 0"><div class="wrap">
   <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap"><div><p class="eyebrow light">Administration</p><h1 class="h2" style="color:#fff">Tableau de bord <em style="color:#9ACD1E">TAMAD</em></h1></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn btn-ghost-light btn-sm" data-reset>Réinitialiser la démo</button><button type="button" class="btn btn-ghost-light btn-sm" data-alogout>Se déconnecter</button></div></div>
   <div class="atabs" style="border-color:rgba(255,255,255,.15);margin-bottom:0">${[['dash', 'Vue d’ensemble'], ['regs', 'Inscriptions', regs.length], ['forms', 'Formations'], ['mails', 'E-mails envoyés', Store.s.mails.length]].map(t => `<button type="button" data-tab="${t[0]}" class="${adminTab === t[0] ? 'on' : ''}" style="color:${adminTab === t[0] ? '#fff' : 'rgba(255,255,255,.65)'};border-color:${adminTab === t[0] ? '#9ACD1E' : 'transparent'}">${t[1]}${t[2] != null ? `<em style="background:rgba(255,255,255,.12);color:#fff">${t[2]}</em>` : ''}</button>`).join('')}</div></div></section>
  <section class="section portal" style="padding-top:44px"><div class="wrap">
   ${adminTab === 'dash' ? `<div class="kpis">
     <div class="kpi"><span>INSCRIPTIONS</span><b>${regs.length}</b><i>${regs.filter(r => r.status === 'waitlist').length} en liste d'attente · ${regs.filter(r => r.status === 'preinscription').length} pré-inscriptions</i></div>
     <div class="kpi"><span>CONFIRMÉES</span><b>${regs.filter(r => r.status === 'confirmed').length}</b><i>Paiement reçu</i></div>
     <div class="kpi"><span>EN ATTENTE DE PAIEMENT</span><b>${regs.filter(r => r.status === 'received').length}</b><i>Dont ${regs.filter(r => r.pay === 'partial').length} acompte(s)</i></div>
     <div class="kpi"><span>ENCAISSÉ</span><b style="font-size:34px">${money(paidSum) || '0 TND'}</b><i>Paiements enregistrés</i></div></div>
    <h3 class="h3" style="margin:56px 0 20px">Par formation</h3>
    <div class="table-wrap"><table class="t"><thead><tr><th>Formation</th><th>Statut</th><th>Demandes</th><th>Confirmées</th><th>Attente paiement</th><th>Places</th><th>Encaissé</th></tr></thead><tbody>
     ${allF().map(f => { const rs = regs.filter(r => r.formation === f.id); const left = seatsLeft(f); const enc = rs.reduce((s, r) => s + (r.pay === 'paid' ? (f.price || 0) : r.pay === 'partial' ? (r.paid || 0) : 0), 0); return `<tr><td><b>${esc(f.title)}</b><small>${esc(f.dates)}</small></td><td><span class="chip ${STATUS[f.status].cls}">${STATUS[f.status].label}</span></td><td>${rs.length}</td><td>${rs.filter(r => r.status === 'confirmed').length}</td><td>${rs.filter(r => r.status === 'received').length}</td><td>${f.capacity ? `${left} / ${f.capacity}` : '<span class="muted">Non défini</span>'}</td><td>${money(enc) || '0 TND'}</td></tr>`; }).join('')}</tbody></table></div>
    <div class="notice" style="margin-top:28px">${I.info}<span>Chaque changement de statut de paiement dans l'onglet <b>Inscriptions</b> met à jour le dossier du participant et lui envoie automatiquement l'e-mail correspondant. Dans cette démo, les e-mails sont visibles dans la boîte d'envoi (bouton en bas à gauche).</span></div>` : ''}
   ${adminTab === 'regs' ? `<div class="toolbar"><label class="search">${I.search}<input id="aq" type="search" placeholder="Nom, e-mail, référence" value="${esc(aq)}" aria-label="Rechercher"></label>
     <select class="sel" id="af" style="height:42px" aria-label="Filtrer par formation"><option value="all">Toutes les formations</option>${allF().map(f => `<option value="${f.id}" ${af === f.id ? 'selected' : ''}>${esc(f.title)}</option>`).join('')}</select>
     <select class="sel" id="ap" style="height:42px" aria-label="Filtrer par paiement"><option value="all">Tous les paiements</option>${Object.entries(PAY).map(([k, v]) => `<option value="${k}" ${ap === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
     <button type="button" class="btn btn-outline btn-sm" data-csv style="margin-left:auto">Exporter CSV</button></div>
    <div class="table-wrap"><table class="t"><thead><tr><th>Référence</th><th>Participant</th><th>Formation</th><th>Montant</th><th>Statut paiement</th><th>Inscription</th><th></th></tr></thead><tbody id="atbody"></tbody></table></div>` : ''}
   ${adminTab === 'forms' ? `<div class="table-wrap"><table class="t"><thead><tr><th>Formation</th><th>Statut public</th><th>Tarif (TND)</th><th>Capacité</th><th>Mise en avant</th></tr></thead><tbody>
     ${allF().map(f => `<tr><td><b>${esc(f.title)}</b><small>${esc(TRAINERS[f.trainer].name)} · ${esc(f.dates)}</small></td>
      <td><select class="sel" data-fst="${f.id}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${f.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></td>
      <td><input class="sel" style="width:120px" type="number" min="0" step="50" data-fprice="${f.id}" value="${f.price || ''}" placeholder="—" aria-label="Tarif"></td>
      <td><input class="sel" style="width:100px" type="number" min="0" data-fcap="${f.id}" value="${f.capacity || ''}" placeholder="—" aria-label="Capacité"></td>
      <td><input type="radio" name="feat" data-ffeat="${f.id}" ${f.featured ? 'checked' : ''} aria-label="Mettre en avant dans le bandeau"></td></tr>`).join('')}</tbody></table></div>
    <p class="muted" style="font-size:14px;margin-top:16px">Les changements s'appliquent immédiatement au site public (cartes, bandeau, boutons d'inscription, places restantes).</p>` : ''}
   ${adminTab === 'mails' ? `<div class="table-wrap"><table class="t"><thead><tr><th>Date</th><th>Destinataire</th><th>Objet</th><th></th></tr></thead><tbody>${Store.s.mails.map(m => `<tr><td>${dtfmt(m.at)}</td><td>${esc(m.to)}</td><td>${esc(m.subject)}</td><td><button class="btn btn-outline btn-sm" type="button" data-openmail="${m.id}">Ouvrir</button></td></tr>`).join('') || '<tr><td colspan="4" class="muted">Aucun e-mail envoyé.</td></tr>'}</tbody></table></div>` : ''}
  </div></section>`;
};
function renderAdminRows() {
  const tb = $('#atbody'); if (!tb) return;
  const q = aq.trim().toLowerCase();
  const rows = Store.s.regs.filter(r => (af === 'all' || r.formation === af) && (ap === 'all' || r.pay === ap) && (!q || [r.ref, r.first, r.last, r.email, r.phone].join(' ').toLowerCase().includes(q)));
  tb.innerHTML = rows.map(r => { const f = fx(r.formation); return `<tr>
   <td><b>${esc(r.ref)}</b>${r.demo ? '<span class="demo-flag">démo</span>' : ''}<small>${dtfmt(r.created)}</small></td>
   <td><b>${esc([r.civ, r.first, r.last].filter(Boolean).join(' '))}</b><small>${esc(r.email)} · ${esc(r.phone)}</small></td>
   <td>${esc(f.title)}<small>${esc(r.payMethod || '')}</small></td>
   <td>${money(f.price) || '—'}${r.pay === 'partial' ? `<small>Acompte : ${money(r.paid)}</small>` : ''}</td>
   <td><select class="sel" data-pay="${r.ref}" aria-label="Statut de paiement de ${esc(r.ref)}">${Object.entries(PAY).map(([k, v]) => `<option value="${k}" ${r.pay === k ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
   <td><span class="badge b-${r.status}">${REGST[r.status]}</span></td>
   <td><button type="button" class="btn btn-outline btn-sm" data-detail="${r.ref}">Détail</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="muted" style="padding:28px">Aucune inscription ne correspond.</td></tr>';
}
function setPay(ref, pay, amount) {
  const r = Store.s.regs.find(x => x.ref === ref); if (!r) return;
  r.pay = pay;
  if (pay === 'partial') r.paid = amount;
  if (pay === 'paid') r.paid = fx(r.formation).price || r.paid || 0;
  if (pay === 'pending') r.paid = 0;
  r.status = pay === 'paid' ? 'confirmed' : ['refunded', 'cancelled'].includes(pay) ? 'cancelled' : ['waitlist', 'preinscription'].includes(r.status) && pay === 'pending' ? r.status : 'received';
  r.history.push({ at: Date.now(), txt: 'Paiement : ' + PAY[pay] });
  Store.save();
  const m = mailFor(pay, r);
  toast(`Statut mis à jour : <b>${PAY[pay]}</b>. E-mail « ${esc(m.subject.split(' · ')[0].replace('TAMAD — ', ''))} » envoyé à ${esc(r.email)}.`, { label: "Voir l'e-mail", fn: () => openMail(m.id) });
}
function askPartial(ref, sel, prev) {
  const r = Store.s.regs.find(x => x.ref === ref), f = fx(r.formation);
  openModal('Enregistrer un acompte', `<p style="margin:0 0 20px;color:var(--slate)">${esc([r.civ, r.first, r.last].filter(Boolean).join(' '))} · ${esc(f.title)}${f.price ? ` · total ${money(f.price)}` : ''}</p>
   <div class="field"><label for="pamt">Montant reçu (TND)</label><input id="pamt" type="number" min="1" step="10" value="${r.paid || ''}"><span class="msg"></span></div>
   <div class="actions"><button class="btn btn-outline" type="button" data-cancel>Annuler</button><button class="btn btn-dark" type="button" data-ok>Enregistrer et envoyer l'e-mail</button></div>`);
  const md = $('#modal');
  $('[data-cancel]', md).onclick = () => { closeAll(); sel.value = prev; };
  $('[data-ok]', md).onclick = () => { const v = Number($('#pamt').value); if (!v || v <= 0) { $('#pamt').closest('.field').classList.add('err'); $('.msg', md).textContent = 'Indiquez un montant supérieur à 0.'; return; } closeAll(); setPay(ref, 'partial', v); renderAdminRows(); };
}
function regDetail(ref) {
  const r = Store.s.regs.find(x => x.ref === ref), f = fx(r.formation);
  const rows = [['Formation', f.title], ['Téléphone WhatsApp', r.phone], ['Ville', [r.city, r.country].filter(Boolean).join(', ') || '—'], ['Mode de règlement prévu', r.payMethod || '—'], ['Facture au nom de', r.billing || '—'], ['Newsletter', r.newsletter ? 'Oui' : 'Non']];
  openModal(esc([r.civ, r.first, r.last].filter(Boolean).join(' ')), `<p style="margin:0 0 6px"><span class="badge b-${r.status}">${REGST[r.status]}</span> <span class="badge b-${r.pay}">Paiement : ${PAY[r.pay]}</span></p>
   <p class="muted" style="margin:0 0 20px;font-size:14px">${esc(r.ref)} · ${esc(r.email)}</p>
   <table class="t" style="min-width:0;font-size:14px">${rows.map(x => `<tr><td style="color:var(--muted);width:42%">${x[0]}</td><td>${esc(x[1])}</td></tr>`).join('')}</table>
   <p style="margin:24px 0 8px;font-family:var(--label);font-size:10px;font-weight:600;letter-spacing:.16em;color:var(--muted)">HISTORIQUE</p>
   ${r.history.map(h => `<p style="margin:0 0 6px;font-size:14px">${dtfmt(h.at)} — ${esc(h.txt)}</p>`).join('')}
   <div class="actions"><button class="btn btn-outline btn-sm" type="button" data-resend>Renvoyer le dernier e-mail</button><button class="btn btn-dark btn-sm" type="button" data-close>Fermer</button></div>`);
  $('#modal [data-close]').onclick = closeAll;
  $('#modal [data-resend]').onclick = () => { const t = r.pay === 'pending' ? ({ waitlist: 'waitlist', preinscription: 'preinscription' }[r.status] || 'received') : r.pay; const m = mailFor(t, r); closeAll(); toast(`E-mail renvoyé à ${esc(r.email)}.`, { label: "Voir l'e-mail", fn: () => openMail(m.id) }); };
}
function exportCSV() {
  const cols = ['ref', 'created', 'last', 'first', 'email', 'phone', 'city', 'billing', 'formation', 'payMethod', 'pay', 'paid', 'status'];
  const lines = [cols.join(';')].concat(Store.s.regs.map(r => cols.map(c => '"' + String(c === 'created' ? dtfmt(r[c]) : c === 'formation' ? fx(r[c]).title : c === 'pay' ? PAY[r[c]] : c === 'status' ? REGST[r[c]] : r[c] == null ? '' : r[c]).replace(/"/g, '""') + '"').join(';')));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' })); a.download = 'inscriptions-tamad.csv'; a.click();
}

Pages.notfound = () => `<section class="section" style="text-align:center;padding:160px var(--pad)"><p class="eyebrow center" style="justify-content:center">Erreur 404</p><h1 class="h2">Cette page n'existe pas.</h1><a href="#/" class="btn btn-dark" style="margin-top:36px">Retour à l'accueil</a></section>`;

/* ===================== MAIL DRAWER / MODAL ===================== */
function updateFab() { const e = $('#fabcount'); if (e) e.textContent = Store.s.mails.length; }
function openMail(id) {
  const ms = Store.s.mails; const cur = id || (ms[0] && ms[0].id);
  $('#mlist').innerHTML = ms.length ? ms.map(m => `<button type="button" data-mid="${m.id}" class="${m.id === cur ? 'on' : ''}"><b>${esc(m.subject.replace('TAMAD — ', ''))}</b><span>À : ${esc(m.to)} · ${dtfmt(m.at)}</span></button>`).join('') : '<p style="padding:20px" class="muted">Aucun e-mail envoyé pour l’instant.</p>';
  const m = ms.find(x => x.id === cur);
  $('#mview').innerHTML = m ? `<p style="margin:0;font-size:13px;color:var(--muted)">De : TAMAD &lt;inscriptions@[domaine-tamad]&gt;<br>À : ${esc(m.to)}<br>Date : ${dtfmt(m.at)}</p><p style="margin:10px 0 18px;font-weight:600;font-size:16px">${esc(m.subject)}</p>${m.html}` : '';
  $$('#mlist [data-mid]').forEach(b => b.onclick = () => openMail(b.dataset.mid));
  $('#overlay').classList.add('on'); $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false');
}
function openModal(title, body) { $('#modal').innerHTML = `<div class="mh"><h3>${title}</h3><button class="xbtn" type="button" aria-label="Fermer" data-x>${I.x}</button></div><div class="mb">${body}</div>`; $('#modal [data-x]').onclick = closeAll; $('#overlay').classList.add('on'); $('#modal').classList.add('on'); }
function closeAll() { $('#overlay').classList.remove('on'); $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#modal').classList.remove('on'); }

/* ===================== HEADER / FOOTER ===================== */
function shell() {
  const ft = featured();
  $('#topbar').innerHTML = ft ? `<a class="topbar" href="#/formation/${ft.id}"><span class="pulse"></span><span class="gold">${STATUS[ft.status].label}</span><span class="sep">—</span><span>${esc(ft.title)}</span><span class="sep">—</span><span style="font-weight:500">${esc(ft.dates)}</span><span class="go">Voir la fiche ${I.arrow.replace('18', '16').replace('18', '16')}</span></a>` : '';
  $('#header').innerHTML = `<div class="inner pad wrap" style="max-width:1440px"><a href="#/" class="logo" aria-label="TAMAD — Accueil"><img class="c" src="${IMG.logoColor}" alt="TAMAD"><img class="w" src="${IMG.logoWhite}" alt="TAMAD"></a>
   <nav class="nav" aria-label="Navigation principale"><a href="#/" data-nav="home">Accueil</a><a href="#/association" data-nav="association">L'association</a><a href="#/formations" data-nav="formations">Formations</a><a href="#/intervenants" data-nav="intervenants">Nos intervenants</a><a href="#/congres" data-nav="congres">Congrès &amp; Événements</a><a href="#/contact" data-nav="contact">Contact</a></nav>
   <div class="hd-actions"><a href="#/espace-participant" class="btn btn-line">Espace participant</a><a href="${ft ? '#/inscription/' + ft.id : '#/formations'}" class="btn btn-primary">S'inscrire ${I.arrow}</a>
   <button class="burger" type="button" id="burger" aria-label="Ouvrir le menu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button></div></div>
   <nav class="mnav" id="mnav" aria-label="Navigation mobile"><a href="#/">Accueil</a><a href="#/association">L'association</a><a href="#/formations">Formations</a><a href="#/intervenants">Nos intervenants</a><a href="#/congres">Congrès &amp; Événements</a><a href="#/contact">Contact</a><a href="#/espace-participant">Espace participant</a><a href="#/admin" class="sub">Administration</a></nav>`;
  $('#burger').onclick = () => { const o = $('#mnav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); onScroll(); };
  $('#footer').innerHTML = `<div class="wrap"><div class="f2grid">
   <div><p class="f2head">Former l'excellence.<br><em>Partager le savoir.</em></p>
    <div class="social"><a href="#/contact" aria-label="Facebook">${I.fb}</a><a href="https://www.instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a><a href="#/contact" aria-label="LinkedIn">${I.li}</a><a href="tel:+21625343260" aria-label="Appeler TAMAD">${I.phone.replace('#9ACD1E', 'currentColor')}</a></div></div>
   <nav aria-label="Liens rapides"><p class="f2k">Liens rapides</p><div class="pills"><a href="#/association">L'association</a><a href="#/formations">Formations</a><a href="#/intervenants">Intervenants</a><a href="#/congres">Congrès &amp; TIDS</a><a href="#/espace-participant">Espace participant</a><a href="#/contact">Contact</a></div></nav>
   <div><p class="f2k">Contact</p><div class="f2c">${CONTACT.phones.map(p => `<a href="tel:${p.replace(/\s/g, '')}">${p}</a>`).join('')}<span>${CONTACT.place}<br>${CONTACT.address}</span><a href="https://www.instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener">@${CONTACT.instagram}</a></div></div>
   <form id="newsletter" novalidate><p class="f2k">Newsletter</p><p class="f2n">Les prochaines formations et congrès, en avant-première.</p>
    <label for="nl" class="sr-only">Adresse e-mail</label><div class="nlpill"><input id="nl" type="email" autocomplete="email" placeholder="nom@cabinet.tn"><button type="submit" aria-label="S'abonner">${I.arrow}</button></div>
    <p id="nlmsg" role="status" style="margin:10px 0 0;min-height:20px;font-size:13px"></p></form>
  </div>
  <div class="wordmark" aria-hidden="true"><span>TAMAD</span><i class="wm-dot"><svg width="46%" height="46%" viewBox="0 0 24 24" fill="none" stroke="#0B1C21" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21h10M12 21v-4M8 17h8M10 3l4 2-3 7-4-2zM14 9a5 5 0 0 1 0 8"/></svg></i></div>
  <div class="f2bottom"><span>© 2026 TAMAD — Tunisian Association of Microscopic and Aesthetic Dentistry</span><span><a href="#/contact">Mentions légales</a><a href="#/contact">Confidentialité</a><a href="#/admin">Administration</a><a href="#top" data-top>Haut de page ↑</a></span></div></div>`;
  $('#newsletter').onsubmit = e => { e.preventDefault(); const v = $('#nl').value.trim(); const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); const m = $('#nlmsg');
    if (!ok) { m.style.color = '#F2B8B5'; m.textContent = v ? 'Saisissez une adresse e-mail valide, par exemple nom@cabinet.tn.' : 'Indiquez votre adresse e-mail.'; return; }
    m.style.color = '#E3D3B8'; m.textContent = 'Merci ! (Démo : aucun service d’envoi n’est encore connecté, l’adresse n’est pas enregistrée.)'; };
  updateFab();
}

/* ===================== ROUTEUR & INTERACTIONS ===================== */
let heroTimer = null, cdTimer = null, io = null;
function observe() {
  if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv:not(.in)').forEach(el => io.observe(el));
}
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  if (h && !h.startsWith('/') && !location.hash.startsWith('#/')) return; // ancre interne
  const [p, a] = h.split('/');
  clearInterval(heroTimer); clearInterval(cdTimer);
  document.body.classList.toggle('home', !p);
  document.body.classList.toggle('ovl', !['confirmation'].includes(p) && (['', undefined, 'association', 'formations', 'formation', 'inscription', 'intervenants', 'congres', 'contact', 'espace-participant', 'admin'].includes(p)));
  let html, key = p || 'home';
  switch (p) {
    case '': case undefined: html = Pages.home(); break;
    case 'association': html = Pages.association(); break;
    case 'formations': html = Pages.formations(); break;
    case 'formation': html = Pages.formation(a); key = 'formations'; break;
    case 'inscription': html = Pages.inscription(a); key = 'formations'; break;
    case 'confirmation': html = Pages.confirmation(a); key = 'formations'; break;
    case 'intervenants': html = Pages.intervenants(a); break;
    case 'congres': html = Pages.congres(); break;
    case 'contact': html = Pages.contact(); break;
    case 'espace-participant': html = Pages.participant(); break;
    case 'admin': html = Pages.admin(); break;
    default: html = Pages.notfound();
  }
  const main = $('#main'); main.innerHTML = html; main.style.animation = 'none'; void main.offsetWidth; main.style.animation = '';
  shell();
  $$('[data-nav]').forEach(n => n.classList.toggle('active', n.dataset.nav === key));
  setFcta(p, a);
  onScroll();
  const anchor = p === 'association' && a ? a : p === 'intervenants' && a ? 'profil' : null;
  if (anchor) setTimeout(() => { const el = document.getElementById(anchor); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60); else scrollTo(0, 0);
  bind(p, a); observe();
  document.title = 'TAMAD — ' + ({ home: 'Dental Education', association: "L'association", formations: 'Formations', intervenants: 'Intervenants', congres: 'Congrès & Événements', contact: 'Contact', 'espace-participant': 'Espace participant', admin: 'Administration' }[key] || 'Dental Education');
}
function bind(p, a) {
  if (!p) { initHero(); const acc = $('#acc'); if (acc) $$('.acc-it', acc).forEach(it => { const on = () => $$('.acc-it', acc).forEach(x => x.classList.toggle('on', x === it)); it.addEventListener('mouseenter', on); it.addEventListener('focus', on); }); }
  if (p === 'formations') {
    renderFList();
    $$('[data-st]').forEach(b => b.onclick = () => { fFilter.st = b.dataset.st; $$('[data-st]').forEach(x => x.classList.toggle('on', x === b)); renderFList(); });
    $('#fcat').value = fFilter.cat; $('#fcat').onchange = e => { fFilter.cat = e.target.value; renderFList(); };
    $('#fq').oninput = e => { fFilter.q = e.target.value; renderFList(); };
  }
  if (p === 'inscription') renderReg();
  if (p === 'intervenants') { renderSpeakers('all'); $$('#ccchips button').forEach(b => b.onclick = () => { $$('#ccchips button').forEach(x => x.classList.toggle('on', x === b)); renderSpeakers(b.dataset.c); }); }
  if (p === 'congres') { renderProg(); $$('[data-day]').forEach(b => b.onclick = () => { tidsDay = +b.dataset.day; $$('[data-day]').forEach(x => x.classList.toggle('on', x === b)); renderProg(); }); }
  if (p === 'association') initSpy();
  if (p === 'contact') {
    const f = $('#contactform');
    $$('input,select,textarea', f).forEach(el => el.addEventListener('blur', () => validateField(el)));
    f.onsubmit = e => { e.preventDefault(); if (!$$('input,select,textarea', f).map(validateField).every(Boolean)) return;
      const d = Object.fromEntries(new FormData(f));
      const m = sendMail(d.email, 'TAMAD — Nous avons bien reçu votre message', mailShell('Message bien reçu', P(`Bonjour ${esc(d.name)},`) + P(`Merci pour votre message (<b>${esc(d.sub)}</b>). L'équipe TAMAD vous répond sous 48 heures ouvrées.`) + `<blockquote style="margin:0 0 18px;padding:14px 18px;background:#F5F1EA;color:#36545A;font-size:14px">${esc(d.msg)}</blockquote>`), { type: 'contact' });
      f.reset(); toast('Message envoyé. Un accusé de réception vous a été adressé.', { label: "Voir l'e-mail", fn: () => openMail(m.id) }); };
  }
  if (p === 'espace-participant') {
    const lf = $('#loginform');
    if (lf) {
      const demo = $('[data-demo]', lf); if (demo) demo.onclick = () => { $('#l_email').value = 'yasmine.demo@exemple.tn'; };
      const bk = $('[data-back]', lf); if (bk) bk.onclick = () => { pendingCode = null; route(); };
      const ml = $('[data-mail]', lf); if (ml) ml.onclick = () => openMail(pendingCode.mail);
      lf.onsubmit = e => { e.preventDefault();
        if (!pendingCode) { const el = $('#l_email'); if (!validateField(el)) return; const em = el.value.trim().toLowerCase();
          if (!Store.s.regs.some(r => r.email.toLowerCase() === em)) { el.closest('.field').classList.add('err'); $('.msg', lf).textContent = "Aucune inscription n'est associée à cette adresse."; return; }
          const code = String(Math.floor(100000 + Math.random() * 900000));
          const m = sendMail(em, 'TAMAD — Votre code d’accès à l’espace participant', mailShell('Votre code d’accès', P('Voici votre code de connexion à l’espace participant TAMAD :') + `<p style="margin:10px 0 22px;font-family:'Playfair Display',Georgia,serif;font-size:44px;letter-spacing:.3em;color:#142D35">${code}</p>` + P('Il est valable 15 minutes. Si vous n’êtes pas à l’origine de cette demande, ignorez cet e-mail.')), { type: 'code' });
          pendingCode = { email: em, code, exp: Date.now() + 9e5, mail: m.id }; route();
          setTimeout(() => toast(`Code envoyé à <b>${esc(em)}</b>.`, { label: "Ouvrir l'e-mail", fn: () => openMail(m.id) }), 300);
        } else { const el = $('#l_code'); const v = el.value.trim();
          if (v !== pendingCode.code || Date.now() > pendingCode.exp) { el.closest('.field').classList.add('err'); $('.msg', lf).textContent = Date.now() > pendingCode.exp ? 'Code expiré : demandez-en un nouveau.' : 'Code incorrect.'; return; }
          sess.set(pendingCode.email); pendingCode = null; route(); } };
    }
    const lo = $('[data-logout]'); if (lo) lo.onclick = () => { sess.set(null); route(); };
    $$('[data-print]').forEach(b => b.onclick = () => print());
  }
  if (p === 'admin') {
    const al = $('#adminlogin');
    if (al) al.onsubmit = e => { e.preventDefault(); const el = $('#a_pw'); if (el.value === ADMIN_PASSWORD) { asess.set(true); route(); } else { el.closest('.field').classList.add('err'); $('.msg', al).textContent = 'Mot de passe incorrect.'; } };
    $$('[data-tab]').forEach(b => b.onclick = () => { adminTab = b.dataset.tab; route(); });
    const lo = $('[data-alogout]'); if (lo) lo.onclick = () => { asess.set(false); route(); };
    const rs = $('[data-reset]'); if (rs) rs.onclick = () => openModal('Réinitialiser la démo', `<p style="margin:0 0 20px;color:var(--slate)">Toutes les inscriptions et tous les e-mails de démonstration seront supprimés et remplacés par les 3 dossiers d'exemple.</p><div class="actions"><button class="btn btn-outline" type="button" data-n>Annuler</button><button class="btn btn-dark" type="button" data-y>Réinitialiser</button></div>`) || ($('#modal [data-n]').onclick = closeAll, $('#modal [data-y]').onclick = () => { Store.reset(); closeAll(); route(); toast('Démo réinitialisée.'); });
    if ($('#atbody')) {
      renderAdminRows();
      $('#aq').oninput = e => { aq = e.target.value; renderAdminRows(); };
      $('#af').onchange = e => { af = e.target.value; renderAdminRows(); };
      $('#ap').onchange = e => { ap = e.target.value; renderAdminRows(); };
      $('[data-csv]').onclick = exportCSV;
      $('#atbody').addEventListener('focusin', e => { if (e.target.dataset.pay) e.target.dataset.prev = e.target.value; });
      $('#atbody').addEventListener('change', e => { const s = e.target; if (!s.dataset.pay) return; const prev = s.dataset.prev || Store.s.regs.find(r => r.ref === s.dataset.pay).pay;
        if (s.value === 'partial') askPartial(s.dataset.pay, s, prev); else { setPay(s.dataset.pay, s.value); renderAdminRows(); } });
      $('#atbody').addEventListener('click', e => { const b = e.target.closest('[data-detail]'); if (b) regDetail(b.dataset.detail); });
    }
    $$('[data-fst]').forEach(s => s.onchange = () => { (Store.s.fx[s.dataset.fst] = Store.s.fx[s.dataset.fst] || {}).status = s.value; Store.save(); shell(); toast(`Statut public mis à jour : <b>${STATUS[s.value].label}</b>.`); });
    $$('[data-fprice]').forEach(s => s.onchange = () => { (Store.s.fx[s.dataset.fprice] = Store.s.fx[s.dataset.fprice] || {}).price = s.value ? Number(s.value) : null; Store.save(); toast('Tarif mis à jour.'); });
    $$('[data-fcap]').forEach(s => s.onchange = () => { (Store.s.fx[s.dataset.fcap] = Store.s.fx[s.dataset.fcap] || {}).capacity = s.value ? Number(s.value) : null; Store.save(); toast('Capacité mise à jour.'); });
    $$('[data-ffeat]').forEach(s => s.onchange = () => { FORMATIONS.forEach(f => { (Store.s.fx[f.id] = Store.s.fx[f.id] || {}).featured = f.id === s.dataset.ffeat; }); Store.save(); shell(); toast('Formation mise en avant dans le bandeau.'); });
  }
}
function initHero() {
  const hero = $('#hero'); if (!hero) return;
  const slides = $$('.slide', hero);
  let i = 0;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    heroTimer = setInterval(() => { if (document.hidden) return; i = (i + 1) % slides.length; slides.forEach((s, k) => s.classList.toggle('on', k === i)); }, 6500);
  const cd = $('#countdown');
  if (cd) { const target = new Date(cd.dataset.start).getTime(); const b = $$('b', cd);
    const tick = () => { let d = Math.max(0, target - Date.now()); const v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60]; v.forEach((x, k) => b[k].textContent = String(x).padStart(2, '0')); };
    tick(); cdTimer = setInterval(tick, 1000); }
}
function initCount() {
  const els = $$('[data-count]'); if (!els.length) return;
  const run = el => { const to = +el.dataset.count, t0 = performance.now(); const st = n => { const k = Math.min(1, (n - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); o.unobserve(e.target); } }), { threshold: .5 });
  els.forEach(e => o.observe(e));
}
function initSpy() {
  const links = $$('.subnav2 a'); const secs = links.map(l => document.getElementById(l.getAttribute('href').slice(1)));
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && o.observe(s));
}
function setFcta(p, a) {
  const el = $('#fcta'); if (!el) return;
  const hide = ['inscription', 'confirmation', 'admin', 'espace-participant'].includes(p);
  let f = p === 'formation' ? allF().find(x => x.id === a) : null;
  if (f && !STATUS[f.status].mode) f = null;
  if (!f) f = featured() || nextOpen();
  el.dataset.off = hide ? '1' : '';
  if (f) { el.href = '#/inscription/' + f.id; $('#fcsub').textContent = f.title + (f.short ? ' · ' + f.short : ''); $('b', el).textContent = STATUS[f.status].cta; }
  else { el.href = '#/formations'; $('#fcsub').textContent = 'Voir les formations'; }
}
function onScroll() {
  const fc = $('#fcta');
  if (fc) { const ft = $('#footer'); const nearFoot = ft && ft.getBoundingClientRect().top < innerHeight - 40; fc.classList.toggle('show', !fc.dataset.off && scrollY > 420 && !nearFoot); }
  const h = $('#header'); if (!h) return;
  const top = document.body.classList.contains('ovl') && scrollY < 40 && !$('#mnav').classList.contains('open');
  h.classList.toggle('transparent', top); h.classList.toggle('scrolled', !top);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-scroll]');
  if (s) { e.preventDefault(); const id = s.getAttribute('href').slice(1); const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
  const om = e.target.closest('[data-openmail]'); if (om) { openMail(om.dataset.openmail); return; }
  const tp = e.target.closest('[data-top]'); if (tp) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (e.target.closest('#mnav a')) { $('#mnav').classList.remove('open'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', route);
addEventListener('DOMContentLoaded', () => {
  Store.load(); Store.save();
  $('#mailfab').onclick = () => openMail();
  $('#overlay').onclick = closeAll; $('#mclose').onclick = closeAll;
  route();
});
