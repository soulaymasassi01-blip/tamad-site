/* ===================== DONNÉES TAMAD ===================== */
const IMG = {
  logoColor: '__IMG_logo-color__', logoWhite: '__IMG_logo-white__', tids: '__IMG_tids__',

  sketch: '__IMG_sketch__', veneers: '__IMG_veneers__',
  g1: '__IMG_groupe-1__', g2: '__IMG_groupe-2__', g3: '__IMG_groupe-3__',
  handson: '__IMG_hands-on__', endotrip: '__IMG_endotrip-attestations__', micro: '__IMG_microscope__', salle: '__IMG_salle__', tidsStage: '__IMG_tids-stage__', saadP: '__IMG_saad-p__', saadW: '__IMG_saad-w__', slA: '__IMG_slide-a__', slB: '__IMG_slide-b__', spSaad: '__IMG_sp-saad__', spMbarek: '__IMG_sp-mbarek__', spcMbarek: '__IMG_spc-mbarek__', spNebras: '__IMG_sp-nebras__', spDjerfi: '__IMG_sp-djerfi__',
  pBonded: '__IMG_poster-bonded__', pParo: '__IMG_poster-paro__', pMaster: '__IMG_poster-master__', pOrtho: '__IMG_poster-ortho__'
};

const CONTACT = { phones: ['+216 25 343 260', '+216 29 006 481'], place: 'Seltos Training Academy', address: 'Les Berges du Lac 1, Tunis', instagram: 'tamad.tun' };

const STATUS = {
  open: { label: 'Inscriptions ouvertes', cta: "S'inscrire", cls: 'st-open', mode: 'inscription' },
  last: { label: 'Dernières places', cta: 'Réserver ma place', cls: 'st-last', mode: 'inscription' },
  full: { label: 'Complet', cta: "Rejoindre la liste d'attente", cls: 'st-full', mode: 'waitlist' },
  soon: { label: 'Prochainement', cta: 'Être informé(e)', cls: 'st-soon', mode: 'preinscription' },
  ongoing: { label: 'En cours', cta: 'Découvrir la formation', cls: 'st-ongoing', mode: null }
};

const TRAINERS = {
  saad: { id: 'saad', name: 'Dr. Mohamed Saad El Hachemi', short: 'Dr. Saad El Hachemi', spec: 'Dentisterie esthétique', tag: 'Bonded Ceramic Veneers', img: IMG.saadP, sp: IMG.saadW, full: true, right: true, strip: '18% 50%', pos: '50% 10%', country: null },
  mbarek: { id: 'mbarek', name: 'Pr. Ridha Mbarek', short: 'Pr. Ridha Mbarek', spec: 'Parodontologie & implantologie', tag: 'Tunisie · TIDS 2026', img: IMG.spcMbarek, sp: IMG.spcMbarek, strip: '4% 50%', pos: '28% 42%', country: 'Tunisie' },
  nebras: { id: 'nebras', name: 'Dr. Nebras Aldahash', short: 'Dr. Nebras Aldahash', spec: 'Endodontie', tag: 'ENDOTRIP', img: IMG.spNebras, sp: IMG.spNebras, pos: '50% 10%', country: null },
  djerfi: { id: 'djerfi', full: true, name: 'Dr. Djerfi Nedjmeddine', short: 'Dr. Djerfi Nedjmeddine', spec: 'Orthodontie · Smile designer', tag: 'Orthodontics, A New Vision', img: IMG.spDjerfi, sp: IMG.spDjerfi, pos: '50% 10%', country: null,
    creds: ['MDS Orthodontics & DFO', 'International Master continuum', 'Invisalign Provider'] }
};

const FORMATIONS = [
  { id: 'endotrip', shortDur: '4 jours', short: '6–9 janv. 2027', title: 'ENDOTRIP', sub: 'From Basic to Advanced', cat: 'Endodontie', catKey: 'endo', trainer: 'nebras',
    img: IMG.endotrip, imgPos: '50% 30%', status: 'open', start: '2027-01-06', dateBlock: ['06–09', 'JANV. 2027'],
    dates: 'Du 6 au 9 janvier 2027', duration: '4 jours · théorie et hands-on', place: 'Les Berges du Lac 1, Tunis', price: null, capacity: null,
    intro: "Quatre jours pour structurer sa pratique endodontique, des fondamentaux aux situations avancées. Une formation intensive qui alterne enseignement théorique et travaux pratiques encadrés, en petit groupe.",
    program: [
      { t: 'Jours 1 à 4', d: '6 – 9 janv.', items: ['Enseignement théorique et démonstrations', 'Travaux pratiques hands-on encadrés', 'Du cas simple au cas avancé'] }
    ], programNote: 'Le programme détaillé jour par jour sera publié par TAMAD.' },
  { id: 'paro-implantologie', poster: IMG.pParo, shortDur: '4 modules', short: 'Avr. → juil. 27', title: 'Initiation à la paro-implantologie', sub: 'De la planification à la pose : les clés pour débuter', cat: 'Parodontologie · Implantologie', catKey: 'implant', trainer: 'mbarek',
    img: IMG.sketch, imgPos: '30% 40%', status: 'soon', start: '2027-04-02', dateBlock: ['4', 'MODULES'],
    dates: '2 avril → 3 juillet 2027', duration: '4 modules de 2 jours · vendredi et samedi', place: 'Les Berges du Lac 1, Tunis', price: null, capacity: null,
    intro: "Un cycle de quatre modules pour aborder l'implantologie avec méthode : planifier, poser, restaurer et maintenir. Une progression pensée pour les praticiens qui débutent, avec des travaux pratiques à chaque module.",
    program: [
      { t: 'Module 1', d: '2 – 3 avril 2027', items: ['Programme détaillé à venir'] },
      { t: 'Module 2', d: '30 avril – 1er mai 2027', items: ['Programme détaillé à venir'] },
      { t: 'Module 3', d: '4 – 5 juin 2027', items: ['Les implants enfouis et non enfouis', 'La technique flapless', "L'implant unitaire dans un secteur esthétique", 'Le traitement des lésions osseuses péri-implantaires', "La prothèse implanto-portée · TP : l'empreinte sur implant", 'Les thérapeutiques implantaires à la mandibule (projection vidéo)', 'Les thérapeutiques implantaires au maxillaire', "L'implantation immédiate (projection vidéo)"] },
      { t: 'Module 4', d: '2 – 3 juillet 2027', items: ['Programme détaillé à venir'] }
    ], programNote: 'Horaires : 9h00 – 18h00, pauses café et déjeuner incluses.' },
  { id: 'bonded-ceramic-veneers', poster: IMG.pBonded, shortDur: '3 jours', short: '15–17 avr. 2027', title: 'Bonded Ceramic Veneers', sub: 'Facettes céramiques collées, de la préparation au collage', cat: 'Dentisterie esthétique', catKey: 'esth', trainer: 'saad',
    img: IMG.veneers, imgPos: '50% 70%', status: 'open', start: '2027-04-15', dateBlock: ['15–17', 'AVR. 2027'], featured: true,
    dates: '15, 16 & 17 avril 2027', duration: '3 jours · théorie et hands-on', place: 'Les Berges du Lac 1, Tunis', price: 2500, capacity: null,
    partners: 'Seltos Training Academy · GC',
    intro: "Trois jours pour maîtriser les facettes céramiques collées : analyse, préparations, choix des matériaux et protocole de collage, puis un workshop pratique pour mettre chaque étape en œuvre.",
    program: [
      { t: 'Partie 1', d: 'Théorie', items: ['Indications, analyse esthétique et planification'] },
      { t: 'Partie 2', d: 'Préparations', items: ['Principes et séquences de préparation'] },
      { t: 'Partie 3', d: 'Matériaux & collage', items: ['Choix des céramiques et protocole de collage'] },
      { t: 'Partie 4', d: 'Workshop', items: ['Mise en pratique hands-on encadrée'] }
    ], programNote: 'Le minutage détaillé sera communiqué aux inscrits.' },
  { id: 'master-paro-implant', poster: IMG.pMaster, shortDur: '3 modules', short: 'Nov. 26 → janv. 27', title: 'Master Program in Advanced Paro-Implant Surgery', sub: 'Chirurgie paro-implantaire avancée', cat: 'Chirurgie paro-implantaire', catKey: 'implant', trainer: 'mbarek',
    img: IMG.handson, imgPos: '60% 30%', status: 'ongoing', start: '2026-11-06', dateBlock: ['3', 'MODULES'],
    dates: 'Novembre 2026 → janvier 2027', duration: '3 modules', place: 'Les Berges du Lac 1, Tunis', price: null, capacity: null, closedGroup: true,
    intro: "Un master program en trois modules consacré à la chirurgie paro-implantaire avancée. Le groupe est complet depuis le premier module.",
    program: [
      { t: 'Module 1', d: '6 novembre 2026', items: ['Réalisé'] },
      { t: 'Module 2', d: '18 – 19 décembre 2026', items: ['À venir'] },
      { t: 'Module 3', d: '15 – 16 janvier 2027', items: ['Module final'] }
    ] },
  { id: 'orthodontics-new-vision', poster: IMG.pOrtho, shortDur: '7 modules', short: 'Déc. 26 → mai 27', title: 'Orthodontics, A New Vision', sub: 'Une vision globale pour une meilleure maîtrise', cat: 'Orthodontie', catKey: 'ortho', trainer: 'djerfi',
    img: IMG.g2, imgPos: '50% 30%', status: 'full', start: '2026-12-10', dateBlock: ['7', 'MODULES'],
    dates: 'Modules 4 à 7 : déc. 2026 → mai 2027', duration: 'Formation en 7 modules', place: 'Les Berges du Lac 1, Tunis', price: null, capacity: null,
    intro: "Une formation en sept modules pour une approche globale de l'orthodontie. Le groupe est complet depuis le module 1 : inscrivez-vous sur liste d'attente pour la prochaine promotion.",
    program: [
      { t: 'Module 4', d: '10 – 12 décembre 2026', items: [] },
      { t: 'Module 5', d: '28 – 30 janvier 2027', items: [] },
      { t: 'Module 6', d: '25 – 27 mars 2027', items: [] },
      { t: 'Module 7', d: '27 – 29 mai 2027', items: [] }
    ] }
];

const TIDS = {
  name: 'Tunisian International Dental Symposium', edition: '2e édition', year: 2026, tagline: 'Refine the mind. Transform the practice.',
  dates: '30 & 31 octobre 2026', workshops: 'Workshops les 29 octobre et 1er novembre 2026', venue: 'Radisson Blu Hotel, Tunis', site: 'https://www.tidsymposium.com',
  disciplines: ['Endodontie', 'Implantologie', 'Esthétique restauratrice', 'Prévention', 'Psychologie du patient'],
  day1: [
    ['09:00 – 09:45', 'Dr Mohammed Alhasani', 'Irak', 'Penser en 3D : repenser les restaurations postérieures directes', ''],
    ['09:50 – 10:35', 'Dr Aga Wąsewicz', 'Pologne', "La nouvelle ère de l'endodontie", 'Approches numériques, biologiques et mini-invasives'],
    ['brk', 'Pause-café · 10:35 – 11:20'],
    ['11:20 – 12:05', 'Dr Gloria Khalil', 'Liban', 'Le pouvoir de la Guided Biofilm Therapy (GBT)', ''],
    ['12:10 – 13:00', 'Dr Mohamed Salah', 'Égypte', 'Repenser le retrait des instruments fracturés', 'Transformer les cas impossibles en résultats prévisibles'],
    ['brk', 'Déjeuner · 13:00 – 14:00'],
    ['14:00 – 14:45', 'Dr Berna Özkeskin', 'Pologne / Turquie', "Maîtriser l'art des facettes en composite", ''],
    ['14:50 – 15:35', 'Dr Kaloian Penchev', 'Bulgarie', 'Prise en charge des cas antérieurs complexes', "Restaurations de classes III & IV et fermetures d'espaces"],
    ['brk', 'Pause-café · 15:35 – 16:20'],
    ['16:20 – 17:05', 'Dr Remon Raouf', 'Égypte', "La psychologie d'un beau sourire : pourquoi les patients disent-ils OUI ?", "Comprendre les vraies attentes des patients et l'influence de la psychologie sur le smile design"],
    ['17:10 – 18:00', 'Dr Ajay Juneja', 'Inde', 'Les facettes céramiques de A à Z', "L'approche Styleitaliano"]
  ],
  day2: [
    ['09:00 – 09:45', 'Pr Christian Makary', 'États-Unis', 'Applications de pointe de la chirurgie osseuse piézoélectrique', "De l'extraction simple à l'implantologie avancée"],
    ['09:50 – 10:35', 'Pr Ridha Mbarek', 'Tunisie', "De l'infection pré-implantaire précoce à la péri-implantite : que peut-on faire ?", ''],
    ['brk', 'Pause-café · 10:35 – 11:20'],
    ['11:20 – 12:05', 'Dr Samuel Armanious', 'Égypte', "Au-delà de l'ostéointégration : pourquoi l'occlusion implantaire compte", ''],
    ['12:10 – 13:00', 'Dr Ali Gargoum', 'Libye', "Au-delà de l'apex : maîtriser la microchirurgie endodontique", ''],
    ['brk', 'Déjeuner · 13:00 – 14:00'],
    ['14:00 – 14:45', 'Dr Andrea Biglio', 'Italie', 'Réhabilitation des atrophies maxillaires et mandibulaires sévères par implants sous-périostés', 'Indications, techniques chirurgicales et recommandations'],
    ['14:50 – 15:35', 'Dr Achraf Souayah', 'Tunisie', 'La précision numérique au service de la biologie', "De l'implant unitaire à la réhabilitation complète"]
  ],
  workshopLeads: ['Dr Berna Özkeskin', 'Dr Ajay Juneja', 'Pr Ridha Mbarek', 'Dr Andrea Biglio', 'Dr Ali Gargoum']
};
const TIDS_SPEAKERS = [...TIDS.day1, ...TIDS.day2].filter(r => r[0] !== 'brk').map(r => ({ name: r[1], country: r[2], topic: r[3] }));

const PAY = { pending: 'En attente', partial: 'Acompte reçu', paid: 'Payé', refunded: 'Remboursé', cancelled: 'Annulé' };
const REGST = { received: 'En attente de paiement', confirmed: 'Confirmée', waitlist: "Liste d'attente", preinscription: 'Pré-inscription', cancelled: 'Annulée' };
const ADMIN_PASSWORD = 'tamad2027';
