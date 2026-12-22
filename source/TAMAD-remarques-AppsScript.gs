/**
 * TAMAD — Remarques sur le site (Google Apps Script)
 * Reçoit les remarques du mode Revue du site et les range dans l'onglet « Remarques ».
 * Menu « TAMAD » dans la Sheet : Mettre en forme · Actualiser le tableau de bord.
 */
const SITE = 'https://soulaymasassi01-blip.github.io/tamad-site/';
const SH = 'Remarques', DASH = 'Tableau de bord', LISTS = 'Listes';
const COLS = ['N°', 'Date', 'Page', 'Élément commenté', 'Décision', 'Remarque', 'Auteur', 'Priorité', 'Statut', 'Réponse / action TAMAD', 'Voir sur le site', 'id', 'sélecteur', 'x', 'y', 'mise à jour'];
const WIDTH = [50, 135, 150, 240, 100, 360, 130, 95, 110, 280, 120, 110, 160, 50, 50, 130];
const DECISIONS = ['Garder', 'Modifier', 'Retirer'];
const PRIOS = ['Haute', 'Moyenne', 'Basse'];
const STATUTS = ['À traiter', 'En cours', 'Traitée', 'Refusée'];
const ST = { keep: 'Garder', edit: 'Modifier', drop: 'Retirer' };
const PAGES = { '': 'Accueil', association: "L'association", formations: 'Formations', formation: 'Fiche formation', intervenants: 'Intervenants', intervenant: 'Fiche intervenant', congres: 'Congrès & Événements', contact: 'Contact', inscription: 'Inscription', confirmation: 'Confirmation', 'espace-participant': 'Espace participant', admin: 'Espace admin' };
const C = n => COLS.indexOf(n) + 1;
/* Formules : écrites en syntaxe anglaise, converties selon la langue de la feuille (« ; » et « \\ » en français). */
function F_(f) {
  const loc = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetLocale() || 'en_US';
  if (/^en/.test(loc) && !/^en_(ZA|IN)$/.test(loc)) return f;
  let out = '', q = false, b = 0;
  for (const ch of f) {
    if (ch === '"') q = !q;
    if (!q && ch === '{') b++; if (!q && ch === '}') b--;
    out += (!q && ch === ',') ? (b > 0 ? '\\' : ';') : ch;
  }
  return out;
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('TAMAD')
    .addItem('Mettre en forme la feuille', 'setup')
    .addItem('Actualiser le tableau de bord', 'buildDashboard_')
    .addToUi();
}
const pageName_ = r => { const p = String(r || '').split('/'); const n = PAGES[p[0]] || p[0]; return p[1] && p[0] !== 'association' ? n + ' · ' + p[1] : n; };

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SH);
  if (!sh || sh.getRange(1, 1).getValue() !== COLS[0]) setup();
  return ss.getSheetByName(SH);
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- Mise en forme ---------- */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // reprise des anciennes lignes (ancien format)
  let old = [];
  const prev = ss.getSheetByName(SH);
  if (prev && prev.getRange(1, 1).getValue() !== COLS[0]) {
    const v = prev.getDataRange().getValues(); v.shift();
    old = v.filter(r => r[0]).map(r => ({ id: r[0], route: r[1] === 'Accueil' ? '' : r[1], sel: r[2], label: r[3], x: r[4], y: r[5], st: r[6], txt: r[7], who: r[8], created: r[9], done: r[10] === 'oui' }));
    ss.deleteSheet(prev);
  } else if (prev) { old = null; }
  let sh = ss.getSheetByName(SH);
  if (!sh) { sh = ss.insertSheet(SH, 0); }
  ['Feuille 1', 'Sheet1'].forEach(n => { const s = ss.getSheetByName(n); if (s && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });

  // en-têtes
  sh.getRange(1, 1, 1, COLS.length).setValues([COLS])
    .setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#142D35').setVerticalAlignment('middle').setWrap(true);
  sh.getRange(1, C('Décision'), 1, 5).setBackground('#24505B');
  sh.getRange(1, C('id'), 1, 5).setBackground('#8A979A');
  sh.setRowHeight(1, 40); sh.setFrozenRows(1); sh.setFrozenColumns(1);
  WIDTH.forEach((w, i) => sh.setColumnWidth(i + 1, w));
  const maxR = Math.max(sh.getMaxRows(), 500);
  if (sh.getMaxRows() < maxR) sh.insertRowsAfter(sh.getMaxRows(), maxR - sh.getMaxRows());
  if (sh.getMaxColumns() > COLS.length) sh.deleteColumns(COLS.length + 1, sh.getMaxColumns() - COLS.length);
  const body = r => sh.getRange(2, r, maxR - 1, 1);
  sh.getRange(2, 1, maxR - 1, COLS.length).setVerticalAlignment('top').setFontSize(10);
  body(C('Remarque')).setWrap(true); body(C('Réponse / action TAMAD')).setWrap(true); body(C('Élément commenté')).setWrap(true);
  body(C('Date')).setNumberFormat('dd/mm/yyyy hh:mm');
  body(C('mise à jour')).setNumberFormat('dd/mm/yyyy hh:mm');
  body(C('N°')).setHorizontalAlignment('center').setFontColor('#56656A');

  // menus déroulants
  const dv = list => SpreadsheetApp.newDataValidation().requireValueInList(list, true).setAllowInvalid(false).build();
  body(C('Décision')).setDataValidation(dv(DECISIONS));
  body(C('Priorité')).setDataValidation(dv(PRIOS));
  body(C('Statut')).setDataValidation(dv(STATUTS));
  body(C('Page')).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(Object.values(PAGES), true).setAllowInvalid(true).build());

  // couleurs conditionnelles
  const rules = [];
  const add = (col, txt, bg, fg) => rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(txt).setBackground(bg).setFontColor(fg).setBold(true).setRanges([body(col)]).build());
  add(C('Décision'), 'Garder', '#DDF1DA', '#24622A'); add(C('Décision'), 'Modifier', '#FCEFD2', '#8A5A00'); add(C('Décision'), 'Retirer', '#F9DAD6', '#9C2A1F');
  add(C('Priorité'), 'Haute', '#F9DAD6', '#9C2A1F'); add(C('Priorité'), 'Moyenne', '#FCEFD2', '#8A5A00'); add(C('Priorité'), 'Basse', '#E7ECEB', '#56656A');
  add(C('Statut'), 'À traiter', '#E7ECEB', '#142D35'); add(C('Statut'), 'En cours', '#DCEBF7', '#1D5A8A'); add(C('Statut'), 'Traitée', '#DDF1DA', '#24622A'); add(C('Statut'), 'Refusée', '#EDE7F2', '#5B3F7A');
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(F_('=$I2="Traitée"')).setFontColor('#9AA5A8').setRanges([sh.getRange(2, 1, maxR - 1, C('Auteur'))]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(F_('=AND($A2<>"",ISEVEN(ROW()))')).setBackground('#F7F8F5').setRanges([sh.getRange(2, 1, maxR - 1, C('Voir sur le site'))]).build());
  sh.setConditionalFormatRules(rules);

  // colonnes techniques masquées + protection douce
  sh.hideColumns(C('id'), 5);
  const pr = sh.getRange(1, C('id'), maxR, 5).protect().setDescription('Colonnes techniques du site — ne pas modifier'); pr.setWarningOnly(true);

  // filtre
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1, 1, maxR, COLS.length).createFilter();
  sh.setTabColor('#C9EB4B');

  // reprise des anciennes remarques
  if (old && old.length) old.forEach(n => upsert_(sh, Object.assign({}, n, { st: Object.keys(ST).find(k => ST[k] === n.st) || 'edit', created: n.created instanceof Date ? n.created.getTime() : n.created })));
  renumber_(sh);
  fixLinks_(sh);
  buildDashboard_();
  ss.setActiveSheet(sh);
}

/* ---------- Tableau de bord ---------- */
function buildDashboard_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let d = ss.getSheetByName(DASH); if (d) ss.deleteSheet(d);
  d = ss.insertSheet(DASH, 1); d.setTabColor('#142D35'); d.setHiddenGridlines(true);
  const R = `'${SH}'!`;
  d.setColumnWidth(1, 24); [220, 110, 30, 220, 110, 30, 220, 110].forEach((w, i) => d.setColumnWidth(i + 2, w));
  d.getRange('B2').setValue('Remarques sur le site TAMAD').setFontSize(20).setFontFamily('Georgia').setFontColor('#142D35');
  d.getRange('B3').setFormula(F_(`="Mis à jour le "&TEXT(NOW(),"dd/mm/yyyy à hh:mm")&" · "&COUNTA(${R}F2:F)&" remarques"`)).setFontColor('#56656A');
  // indicateurs
  const kpi = (cell, label, f, bg, fg) => {
    const r = d.getRange(cell); const row = r.getRow(), col = r.getColumn();
    d.getRange(row, col, 1, 2).merge().setValue(label).setFontSize(9).setFontWeight('bold').setFontColor(fg).setBackground(bg);
    d.getRange(row + 1, col, 1, 2).merge().setFormula(F_(f)).setFontSize(26).setFontColor(fg).setBackground(bg).setHorizontalAlignment('left');
  };
  kpi('B5', 'TOTAL', `=COUNTA(${R}F2:F)`, '#142D35', '#FFFFFF');
  kpi('E5', 'À TRAITER', `=COUNTIF(${R}I2:I,"À traiter")+COUNTIF(${R}I2:I,"En cours")`, '#FCEFD2', '#8A5A00');
  kpi('H5', 'TRAITÉES', `=IFERROR(TEXT(COUNTIF(${R}I2:I,"Traitée")/COUNTA(${R}F2:F),"0%"),"—")`, '#DDF1DA', '#24622A');
  // tableaux croisés simples
  const table = (cell, title, items, colLetter) => {
    const r = d.getRange(cell); const row = r.getRow(), col = r.getColumn();
    d.getRange(row, col, 1, 2).setValues([[title, 'Nb']]).setFontWeight('bold').setFontColor('#FFFFFF').setBackground('#24505B');
    items.forEach((it, i) => { d.getRange(row + 1 + i, col).setValue(it); d.getRange(row + 1 + i, col + 1).setFormula(F_(`=COUNTIF(${R}${colLetter}2:${colLetter},"${it.replace(/"/g, '""')}")`)); });
    d.getRange(row + 1, col, items.length, 2).setBorder(null, null, true, null, null, true, '#E2E6E0', SpreadsheetApp.BorderStyle.SOLID);
  };
  table('B9', 'Décision', DECISIONS, 'E');
  table('E9', 'Statut', STATUTS, 'I');
  table('H9', 'Priorité', PRIOS, 'H');
  // par page
  d.getRange('B16').setValue('Par page').setFontWeight('bold').setFontColor('#142D35').setFontSize(12);
  d.getRange('B17').setFormula(F_(`=IFERROR(QUERY(${R}C2:I,"select C, count(F) where F is not null group by C order by count(F) desc label C 'Page', count(F) 'Remarques'",0),"Aucune remarque")`));
  d.getRange('B17:C17').setFontWeight('bold').setBackground('#E7ECEB');
  // à traiter en priorité
  d.getRange('E16').setValue('À traiter en priorité').setFontWeight('bold').setFontColor('#142D35').setFontSize(12);
  const cond = `(${R}I2:I<>"Traitée")*(${R}I2:I<>"Refusée")*(${R}F2:F<>"")`;
  d.getRange('E17').setFormula(F_(`=IFERROR(SORT(FILTER({${R}A2:A,${R}C2:C,${R}E2:E,${R}F2:F,${R}H2:H},${cond}),FILTER(IFERROR(MATCH(${R}H2:H,{"Haute","Moyenne","Basse"},0),2),${cond}),TRUE),"Rien à traiter")`));
  d.getRange('E17').setNote('N° · Page · Décision · Remarque · Priorité — trié de Haute à Basse, mis à jour automatiquement.');
}

/* ---------- Données ---------- */
function rows_(sh) { const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, COLS.length).getValues(); }
function renumber_(sh) {
  const n = sh.getLastRow(); if (n < 2) return;
  const ids = sh.getRange(2, C('id'), n - 1, 1).getValues();
  sh.getRange(2, C('N°'), n - 1, 1).setValues(ids.map((r, i) => [r[0] ? i + 1 : '']));
}
function upsert_(sh, n) {
  const clip = (s, m) => String(s == null ? '' : s).slice(0, m);
  const data = rows_(sh); const i = data.findIndex(r => String(r[C('id') - 1]) === String(n.id));
  const route = clip(n.route, 120);
  const site = {
    'Date': new Date(Number(n.created) || Date.now()), 'Page': pageName_(route), 'Élément commenté': clip(n.label, 200),
    'Décision': ST[n.st] || 'Modifier', 'Remarque': clip(n.txt, 3000), 'Auteur': clip(n.who, 60),
    'Voir sur le site': F_('=HYPERLINK("' + SITE + '#/' + route.replace(/"/g, '') + '","Ouvrir ↗")'),
    'id': clip(n.id, 40), 'sélecteur': clip(n.sel, 600), 'x': Number(n.x) || 0.5, 'y': Number(n.y) || 0.5, 'mise à jour': new Date()
  };
  site['route'] = route;
  if (i >= 0) {
    const row = data[i]; const r = i + 2;
    Object.keys(site).forEach(k => { if (C(k) > 0) sh.getRange(r, C(k)).setValue(site[k]); });
    if (n.done != null) { const cur = row[C('Statut') - 1]; if (n.done && cur !== 'Traitée') sh.getRange(r, C('Statut')).setValue('Traitée'); if (!n.done && cur === 'Traitée') sh.getRange(r, C('Statut')).setValue('À traiter'); }
  } else {
    const row = COLS.map(k => k in site ? site[k] : '');
    row[C('Priorité') - 1] = 'Moyenne'; row[C('Statut') - 1] = n.done ? 'Traitée' : 'À traiter';
    sh.appendRow(row); renumber_(sh);
  }
  // route conservée dans la note de la cellule Page (pour le site)
  const r2 = (i >= 0 ? i + 2 : sh.getLastRow()); sh.getRange(r2, C('Page')).setNote('route:' + route);
}
function list_() {
  const sh = sheet_(); const n = sh.getLastRow(); if (n < 2) return [];
  const v = sh.getRange(2, 1, n - 1, COLS.length).getValues();
  const notes = sh.getRange(2, C('Page'), n - 1, 1).getNotes();
  return v.map((r, i) => [r, notes[i][0]]).filter(([r]) => r[C('id') - 1]).map(([r, note]) => ({
    id: String(r[C('id') - 1]), route: (String(note).match(/^route:(.*)$/) || [, ''])[1], sel: String(r[C('sélecteur') - 1]), label: String(r[C('Élément commenté') - 1]),
    x: Number(r[C('x') - 1]) || 0.5, y: Number(r[C('y') - 1]) || 0.5,
    st: Object.keys(ST).find(k => ST[k] === r[C('Décision') - 1]) || 'edit', txt: String(r[C('Remarque') - 1]), who: String(r[C('Auteur') - 1]),
    created: r[C('Date') - 1] instanceof Date ? r[C('Date') - 1].getTime() : 0, done: r[C('Statut') - 1] === 'Traitée',
    prio: String(r[C('Priorité') - 1]), statut: String(r[C('Statut') - 1]), reponse: String(r[C('Réponse / action TAMAD') - 1])
  }));
}
function doGet(e) {
  try { return out_({ ok: true, notes: list_() }); } catch (err) { return out_({ ok: false, error: String(err) }); }
}
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const b = JSON.parse(e.postData.contents), sh = sheet_();
    if (b.action === 'save') { if (!b.note || !b.note.id) throw 'id manquant'; upsert_(sh, b.note); }
    else if (b.action === 'delete') {
      const i = rows_(sh).findIndex(r => String(r[C('id') - 1]) === String(b.id)); if (i >= 0) { sh.deleteRow(i + 2); renumber_(sh); }
    } else throw 'action inconnue';
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}
function fixLinks_(sh) {
  const n = sh.getLastRow(); if (n < 2) return;
  const notes = sh.getRange(2, C('Page'), n - 1, 1).getNotes();
  const ids = sh.getRange(2, C('id'), n - 1, 1).getValues();
  ids.forEach((r, i) => { if (!r[0]) return; const route = (String(notes[i][0]).match(/^route:(.*)$/) || [, ''])[1]; sh.getRange(i + 2, C('Voir sur le site')).setFormula(F_('=HYPERLINK("' + SITE + '#/' + route.replace(/"/g, '') + '","Ouvrir ↗")')); });
}
