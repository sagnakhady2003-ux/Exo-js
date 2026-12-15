console.log("Bonjour JavaScript !");
console.log(42);
console.log("C'est claire maintenant!");
console.log(2027);



const prenom ="Lina";
const age =22;
let villeExo2 ="Dakar";

console.log("Je m'appelle "+prenom+" ,j'ai "+age+" ans et j'habite à "+villeExo2+". ");
 
villeExo2 = "Thies";
console.log("Je m'appelle "+prenom+" ,j'ai "+age+" ans et j'habite à "+villeExo2+".")

const activitePreferer ="La pâtisserie";
console.log(""+prenom+" a pour activité preferée:"+activitePreferer+".");




const message = "Bonjour";
const quantite = 12;
const reponsePositive =true;
const reponseNegative =false;

console.log("Type de message:", typeof message);
console.log("Type de quatite:", typeof quantite);
console.log("Type de  reponsePositive:", typeof reponsePositive);
console.log("Type de reponseNegative:", typeof reponseNegative);

const valeurDecimale = 15.5;
const chaineChiffres = "15.5";
console.log("Type de valeurDecimale:", typeof valeurDecimale);
console.log("Type de chaineChiffres:", typeof chaineChiffres);




const prenomUtilisateur = prompt("Quel est votre prénom ?");

const ageSaisi = prompt("Quel est votre âge ?");


console.log("Prénom saisi :", prenomUtilisateur, "| Type :", typeof prenomUtilisateur);
console.log("Âge brut saisi :", ageSaisi, "| Type :", typeof ageSaisi);


console.log("Âge utilisé comme texte + 1 :", ageSaisi + 1);

const ageConverti = Number(ageSaisi);
console.log("Âge après Number() :", ageConverti, "| Type :", typeof ageConverti);
console.log("Âge converti + 1 :", ageConverti + 1);


const villeExo4Saisie = prompt("Quelle est votre ville ?");
console.log("Ville saisie :", villeExo4Saisie, "| Type :", typeof villeExo4Saisie);



let nombre1 = Number(prompt("Entrez le premier nombre :"));
let nombre2 = Number(prompt("Entrez le deuxième nombre :"));


console.log("Addition :", nombre1 + nombre2);
console.log("Soustraction :", nombre1 - nombre2);
console.log("Multiplication :", nombre1 * nombre2);
console.log("Division :", nombre1 / nombre2);
console.log("Modulo (reste) :", nombre1 % nombre2);

// 3. Observation sur la division par zéro (Test 3 avec 5 et 0) :
// - La division (5 / 0) ne génère pas d'erreur bloquante en JavaScript, elle affiche "Infinity".
// - Le modulo (5 % 0) affiche "NaN" (Not a Number) car le reste d'une division par zéro n'existe pas.


//Exo6
alert("Bienvenue ! Répondez à quelques petites questions pour personnaliser votre accueil.");

let nom = prompt("Quel est votre prénom ou nom ?");
let villeAcc = prompt("Dans quelle ville habitez-vous ?");
let activite = prompt("Quelle est votre activité préférée ?");

console.log("Nom saisi :", nom);
console.log("Ville saisie :", villeAcc);
console.log("Activité préférée saisie :", activite);

alert("Bienvenue " + nom + " de " + villeAcc + " ! C'est super que vous aimiez : " + activite + ".");

//Exo7

const ageTest1 = 17;
const ageTest2 = 18;
const ageTest3 = 25;

console.log("Majeur (17 >= 18) :", ageTest1 >= 18);
console.log("Majeur (18 >= 18) :", ageTest2 >= 18);
console.log("Majeur (25 >= 18) :", ageTest3 >= 18);

console.log("10 === 10 :", 10 === 10);
console.log("10 !== 12 :", 10 !== 12);
console.log('"5" === 5 :', "5" === 5);
console.log('"Dakar" !== "Thiès" :', "Dakar" !== "Thiès");

//exo8

// Exo8A : positif, négatif ou nul
const nombresExo8 = [-3, 0, 8, 15];

for (const valeur of nombresExo8) {
  if (valeur > 0) {
    console.log(valeur, "-> Positif : ce nombre est strictement supérieur à 0.");
  } else if (valeur < 0) {
    console.log(valeur, "-> Négatif : ce nombre est strictement inférieur à 0.");
  } else {
    console.log(valeur, "-> Nul : ce nombre est exactement égal à 0.");
  }
}

// Exo8B : vérification de note (seuil 10 / 20)
const notesExo8 = [7, 10, 14];
const seuilReussite = 10;

for (const note of notesExo8) {
  if (note < seuilReussite) {
    console.log(note + "/20 -> Échouée : la note est inférieure au seuil de 10.");
  } else if (note === seuilReussite) {
    console.log(note + "/20 -> Réussie : la note atteint exactement le seuil de 10.");
  } else {
    console.log(note + "/20 -> Réussie : la note est strictement supérieure au seuil de 10.");
  }
}


// Exo9 - Situation 2 : accès au cours (connexion ET paiement)
const scenariosAcces = [
  { estConnecte: true, aPaye: true },
  { estConnecte: true, aPaye: false },
  { estConnecte: false, aPaye: true },
  { estConnecte: false, aPaye: false },
];

for (const cas of scenariosAcces) {
  const accesAutorise = cas.estConnecte && cas.aPaye;
  console.log(
    "Connecté :", cas.estConnecte,
    "| Payé :", cas.aPaye,
    "| Accès :", accesAutorise
  );
}

// Effet de la négation (!) sur un booléen
const estConnecteTest = false;
console.log("Négation !estConnecteTest (false -> true) :", !estConnecteTest);

// Bonus Exo9 : accès normal (connecté ET payé) OU accès temporaire
const accesTemporaire = true;
const estConnecteBonus = false;
const aPayeBonus = false;

const accesAvecBonus = (estConnecteBonus && aPayeBonus) || accesTemporaire;
console.log("Accès avec règle temporaire (||) :", accesAvecBonus);

// Exo10 - Partie 1 : menu avec switch
const choixMenu = prompt("Choisissez une option :\n1 - Profil\n2 - Aide\n3 - Quitter");

switch (choixMenu) {
  case "1":
    console.log("Menu (1) : Affichage du profil utilisateur.");
    alert("Profil utilisateur.");
    break;
  case "2":
    console.log("Menu (2) : Affichage de l'aide.");
    alert("Section aide.");
    break;
  case "3":
    console.log("Menu (3) : Message de sortie, à bientôt.");
    alert("Au revoir !");
    break;
  default:
    console.log("Menu (" + choixMenu + ") : Choix inconnu, aucune action déclenchée.");
    alert("Choix inconnu.");
    break;
}


// Exo10 - Partie 2 : ticket de cinéma et bonus âge inattendu
const ageSaisiTicket = prompt("Quel est votre âge pour le ticket de cinéma ?");
const statutEtudiantSaisi = prompt("Êtes-vous étudiant(e) ? (oui / non)");

const ageTicket = Number(ageSaisiTicket);
const estEtudiant = statutEtudiantSaisi === "oui" || statutEtudiantSaisi === "OUI";

if (ageSaisiTicket === null || ageSaisiTicket.trim() === "" || Number.isNaN(ageTicket) || ageTicket < 0) {
  console.log("Ticket : saisie d'âge inattendue (" + ageSaisiTicket + "), tarif non calculé.");
} else if (ageTicket < 18) {
  console.log("Ticket : 7 € (moins de 18 ans — règle prioritaire même si étudiant).");
} else if (estEtudiant) {
  console.log("Ticket : 8 € (tarif étudiant appliqué car âge >= 18 et statut étudiant).");
} else {
  console.log("Ticket : 10 € (tarif plein car majeur de 18 ans ou plus et non étudiant).");
}
