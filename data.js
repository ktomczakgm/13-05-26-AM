// ==================== DATA — OUTIL VIERGE ====================
// Aucun dossier de démonstration — prêt pour la production

const CLIENTS = [
  "SMF Serrurerie","SDA L","SMF Industrie","Agence SMF Artois","SMF Collectivité",
  "SDA","Service Chantier CH","SMF Particulier","SDA RM","SMF METALLERIE COURCELLES",
];
const CHARGES_AFFAIRE = ["Aucun","MAXIME MERCIER","CHRISTOPHE FREMINEUR","SAMUEL DUFOREAU",
  "MICKAEL REYNAERT","MAXIME ROTRU","MICKAEL LOCUFIER","MICKAEL LIMOUSIN","GREGORY THOMAS",
  "JIMMY HIMPENS","FABRICE CLEMENT","FREDERIC DAMBRINE","GEOFFREY DHENNIN","SANEL CORBIC",
  "MAXIME CHATELAIN","MAXIME DILLIES","FRANCOIS DESTRUN","VINCENT MULLIER","JEAN MICHEL MAURIZI",
  "STEFAN MAURIZI","SEBASTIEN LABARRE","MHAMED KOUCHA","Nicolas HURON","NORDINE FELLAH",
  "FREDERIC BLONDEAU","LUDIVINE ANDRE","JULIEN DESPREZ","BRYAN DELHOUTE","MICKAEL MAILLARD",
  "ALEXANDRE DALENNE","FLORIAN WALLERAND","JULIEN WILLEMS","SYLVIE DHOTE","ALEXANDRE BEATUS",
  "DANIEL WACHOLSKI","LORENA FLINOIS","DAMIEN COLDITZ","MAXIME MALFAIT","REMI ANTOINE BERNIER",
];
const FABRIQUES_PAR = ["Aucun","Clément Claus","Alexandre Alliot","Jonathan Robin","Benoit Kujawa",
  "Christian Deteve","Jonathan Poirrier","Bryan Bleuzet","Noah Trioux","Nicolas Barbe",
  "Gaetano Inturrizi","Lucas Bower","Théo Thery","Alexis Salingue","Ludovic Dehnin","Christophe Legrand",
];
const TRAITEMENTS = ["Aucun","Galva","Laquage Promerac","Laquage interne","Galva + Laquage",
  "Retour Laquage","Retour Galva","Brut","Thermolaqué","Inox brossé",
];
const STATUTS_DEF = {
  "A l'étude":              { planifiable:true,  bg:"#f1f5f9", color:"#475569" },
  "Planifié":               { planifiable:false, bg:"#dbeafe", color:"#1d4ed8" },
  "En cours de fabrication":{ planifiable:false, bg:"#fef3c7", color:"#92400e" },
  "En attente du contrôle": { planifiable:false, bg:"#ede9fe", color:"#6d28d9" },
  "En zone tôlerie":        { planifiable:false, bg:"#ccfbf1", color:"#0f766e" },
  "Retour Galva":           { planifiable:false, bg:"#fce7f3", color:"#9d174d" },
  "Retour Laquage":         { planifiable:false, bg:"#fce7f3", color:"#9d174d" },
  "Départ Laquage Promerac":{ planifiable:false, bg:"#fef9c3", color:"#854d0e" },
  "Départ Galva":           { planifiable:false, bg:"#fef9c3", color:"#854d0e" },
  "Disponible":             { planifiable:false, bg:"#d1fae5", color:"#065f46" },
  "Commande livrée":        { planifiable:false, bg:"#d1fae5", color:"#065f46" },
  "Terminé":                { planifiable:false, bg:"#f1f5f9", color:"#475569" },
  "Facturé":                { planifiable:false, bg:"#f1f5f9", color:"#475569" },
};
const STATUTS = Object.keys(STATUTS_DEF);
const PHASES = {
  "Laser":      { label:"Débit Laser",       color:"#7c3aed" },
  "Tôlerie":    { label:"Tôlerie / Pliage",  color:"#0891b2" },
  "Serrurerie": { label:"Fabrication",       color:"#059669" },
  "Forster":    { label:"Portes Forster",    color:"#d97706" },
  "Soudure":    { label:"Soudure",           color:"#dc2626" },
  "Peinture":   { label:"Peinture / Laquage",color:"#db2777" },
};
const TYPE_ERREUR = ["Aucune","Interne","Externe"];
const SKILLS_DEF = {
  "Laser":      { label:"Laser (tube & tôle)", color:"#7c3aed" },
  "Tôlerie":    { label:"Tôlerie / Débit-Pliage", color:"#0891b2" },
  "Serrurerie": { label:"Serrurerie (tous ouvrages)", color:"#059669" },
  "Forster":    { label:"Portes Forster", color:"#d97706" },
  "Soudure":    { label:"Soudure", color:"#dc2626" },
  "Peinture":   { label:"Peinture / Laquage interne", color:"#db2777" },
};
const COLLABORATEURS = [
  { id:1,  nom:"Clément Claus",      color:"#4A90D9", skills:["Serrurerie"] },
  { id:2,  nom:"Alexandre Alliot",   color:"#E67E22", skills:["Serrurerie"] },
  { id:3,  nom:"Jonathan Robin",     color:"#2ECC71", skills:["Forster","Serrurerie"] },
  { id:4,  nom:"Benoit Kujawa",      color:"#E74C3C", skills:["Forster"] },
  { id:5,  nom:"Christian Deteve",   color:"#9B59B6", skills:["Serrurerie","Soudure"] },
  { id:6,  nom:"Jonathan Poirrier",  color:"#F39C12", skills:["Serrurerie"] },
  { id:7,  nom:"Bryan Bleuzet",      color:"#1ABC9C", skills:["Serrurerie"] },
  { id:8,  nom:"Noah Trioux",        color:"#3498DB", skills:["Serrurerie"] },
  { id:9,  nom:"Nicolas Barbe",      color:"#E91E63", skills:["Serrurerie"] },
  { id:10, nom:"Gaetano Inturrizi",  color:"#00BCD4", skills:["Serrurerie"] },
  { id:11, nom:"Lucas Bower",        color:"#8BC34A", skills:["Soudure"] },
  { id:12, nom:"Théo Thery",         color:"#FF5722", skills:["Serrurerie"] },
  { id:13, nom:"Alexis Salingue",    color:"#7c3aed", skills:["Laser"] },
  { id:14, nom:"Ludovic Dehnin",     color:"#db2777", skills:["Peinture","Tôlerie"] },
  { id:15, nom:"Christophe Legrand", color:"#9E9E9E", skills:["Peinture"] },
];

const TEMPS_FABRICATION = {
  "Portail battant ECO":       { heures:19,  skills:["Serrurerie"], laser:1,    tolerie:3 },
  "Portail battant QUALI":     { heures:21,  skills:["Serrurerie"], laser:1,    tolerie:3 },
  "Portail battant HERCULE":   { heures:23,  skills:["Serrurerie"], laser:1,    tolerie:3 },
  "Portillon ECO":             { heures:9,   skills:["Serrurerie"], laser:0,    tolerie:2 },
  "Portillon QUALI":           { heures:11,  skills:["Serrurerie"], laser:0,    tolerie:2 },
  "Portillon HERCULE":         { heures:13,  skills:["Serrurerie"], laser:0,    tolerie:2 },
  "Portail coulissant ECO":    { heures:21,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Portail coulissant QUALI":  { heures:21,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Portail coulissant HERCULE":{ heures:25,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Portail autoporté ECO":     { heures:27,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Portail autoporté QUALI":   { heures:27,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Portail autoporté HERCULE": { heures:31,  skills:["Serrurerie"], laser:0,    tolerie:5 },
  "Local grillagé":            { heures:16,  skills:["Serrurerie"], laser:1,    tolerie:0.5 },
  "Escalier":                  { heures:24,  skills:["Serrurerie","Soudure"], laser:0, tolerie:0 },
  "Carport":                   { heures:10,  skills:["Serrurerie"], laser:1,    tolerie:5 },
  "Portique":                  { heures:8,   skills:["Serrurerie"], laser:1,    tolerie:0 },
  "Grille barreaudée":         { heures:6,   skills:["Serrurerie"], laser:1,    tolerie:0 },
  "Grille en maille":          { heures:6,   skills:["Serrurerie"], laser:1,    tolerie:0 },
  "Garde-corps simple tôlé":   { heures:3.5, skills:["Serrurerie"], laser:0.5,  tolerie:1 },
  "Garde-corps barreaudé":     { heures:2.5, skills:["Serrurerie"], laser:0.5,  tolerie:0 },
  "Trappon":                   { heures:9,   skills:["Serrurerie"], laser:1,    tolerie:0 },
  "Ossature":                  { heures:8,   skills:["Serrurerie"], laser:0,    tolerie:0 },
  "Borne de protection":       { heures:1,   skills:["Serrurerie"], laser:0,    tolerie:0 },
  "Porte coulissante (ED)":    { heures:60,  skills:["Serrurerie"], laser:2,    tolerie:0 },
  "Porte coulissante barreaudée (ED)": { heures:16, skills:["Serrurerie"], laser:1, tolerie:0 },
  "Porte IS 1 UP":             { heures:28,  skills:["Serrurerie"], laser:0,    tolerie:0 },
  "Porte IS 2 UP":             { heures:42,  skills:["Serrurerie"], laser:0,    tolerie:0 },
  "Porte Forster Simple":      { heures:20,  skills:["Forster"],    laser:0,    tolerie:0 },
  "Porte Forster Double":      { heures:26,  skills:["Forster"],    laser:0,    tolerie:0 },
  "Porte Métallique":          { heures:11,  skills:["Serrurerie"], laser:0,    tolerie:0 },
};

// ==================== DOSSIERS — VIDE ====================
// Aucun dossier de démonstration. L'outil démarre vierge.
let CHANTIERS = [];
const DOSSIERS_A_PLANIFIER = [];
CHANTIERS.forEach(c => { if (c.en_attente_planning === undefined) c.en_attente_planning = false; });

// ==================== ÉTAT PLANNING ====================
let PLANNING_EVENTS = [];
let IA_EVENTS = [];
let nextEvId = 1;

const HISTORIQUE_EXEMPLE = [];
