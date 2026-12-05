import { bilanLocataire } from "./bilan.js";
import { locataires, biens, paiements } from "./donnees.js";

const mois = "2026-11";

// retourne un tableau contenant le bilan mensuel de chaque locataire
const bilan = locataires.map((locataire) =>
  bilanLocataire(locataire, mois, biens, paiements),
);

const bilansValides = bilan.filter((item) => item.erreur === undefined); // supprime le bilan qui a d'erreur
const bilansNonValides = bilan.filter((item) => item.erreur !== undefined);

// retourne la liste des impayés du mois ( paiement partiel inclues)
const impayes = bilansValides.filter(
  (item) => item.statut === "Impayé" || item.statut === "Partiel",
);
const listImpaye = impayes
  .map((impaye) => `${impaye.nom}: reste ${impaye.reste} € (${impaye.statut})`)
  .join("\n"); // map la liste des impayé
console.log(listImpaye);

const locataireSansBiens = bilansNonValides
  .map((bilanNonValide) => bilanNonValide.nom)
  .join(",");
console.log(`Locataires sans bien : ${locataireSansBiens}`);

// retourne le total encaissé
const totalEncaisse = bilansValides.reduce((sum, item) => sum + item.paye, 0);
console.log(`Total encaissé: ${totalEncaisse} €`);

const totalTropPercu = bilansValides.reduce(
  (sum, item) => sum + item.tropPercu,
  0,
);
console.log(`Dont trop-perçu : ${totalTropPercu} €`);

// retourne le total manquant
const totalManquant = bilansValides.reduce((sum, item) => sum + item.reste, 0);
console.log(`Total manquant: ${totalManquant} €`);
