"use strict";
function statutPaiement(loyer, paye) {
  if (loyer === paye) {
    return "Payé";
  } else if (loyer > paye) {
    return paye === 0 ? "Impayé" : "Partiel";
  } else {
    return "Trop-perçu";
  }
}
function calculerReste(loyer, paye) {
  if (paye >= loyer) return 0;
  return loyer - paye;
}

const biens = [
  { id: 1, adresse: "12 rue des Lilas", loyer: 450 },
  { id: 2, adresse: "5 avenue Victor Hugo", loyer: 380 },
  { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
  { id: 4, adresse: "25 avenue Victor Hugo", loyer: 1500 },
  { id: 5, adresse: "30 avenue Victor Hugo", loyer: 200 },
  { id: 6, adresse: "4 Boulevard Jean Jaures", loyer: 1000 },
];

const locataires = [
  { id: 1, nom: "Jean", bienId: 1 },
  { id: 2, nom: "Paul", bienId: 4 },
  { id: 3, nom: "Jennifer", bienId: 3 },
  { id: 4, nom: "Yvan", bienId: 2 },
  { id: 5, nom: "Pierre", bienId: 6 },
  { id: 6, nom: "Abraham", bienId: 5 },
  { id: 7, nom: "Nicolas", bienId: 99 },
];

const paiements = [
  { id: 100, locataireId: 1, mois: "2026-11", montant: 700 },
  { id: 101, locataireId: 2, mois: "2026-12", montant: 700 },
  { id: 102, locataireId: 3, mois: "2026-09", montant: 200 },
  { id: 103, locataireId: 4, mois: "2026-11", montant: 350 },
  { id: 104, locataireId: 5, mois: "2026-11", montant: 400 },
  { id: 105, locataireId: 6, mois: "2026-05", montant: 1000 },
  { id: 106, locataireId: 4, mois: "2026-11", montant: 30 },
];

const mois = "2026-11";

// function pour trouver le bien du locataire
function bienLocataire(biens, locataire) {
  return biens.find((item) => item.id === locataire.bienId);
}

// fonctions pour  filter le paiement du mois du locataire
function paiementsLocataire(paiements, mois, locataire) {
  return paiements.filter(
    (item) => item.locataireId === locataire.id && item.mois === mois,
  );
}

// function bilanLocataire qui retourne le bilan d'un locataire par rapport à un mois
function bilanLocataire(locataire, mois) {
  // trouver le bien du locataire
  const bien = bienLocataire(biens, locataire);
  // filter le paiement du mois
  const paye = paiementsLocataire(paiements, mois, locataire).reduce(
    (sum, item) => sum + item.montant,
    0,
  );

  // afficher le bilan
  if (bien === undefined) {
    return {
      nom: locataire.nom,
      erreur: "Aucun bien attribué",
    };
  } else {
    return {
      nom: locataire.nom,
      loyer: bien.loyer,
      paye: paye,
      statut: statutPaiement(bien.loyer, paye),
      reste: calculerReste(bien.loyer, paye),
      tropPercu: Math.max(0, paye - bien.loyer),
    };
  }
}
// retourne un tableau contenant le bilan mensuel de chaque locataire
const bilan = locataires.map((locataire) => bilanLocataire(locataire, mois));

const bilansValides = bilan.filter((item) => item.erreur === undefined); // supprime le bilan qui a d'erreur

// retourne la liste des impayés du mois ( paiement partiel inclues)
const impayes = bilansValides.filter(
  (item) => item.statut === "Impayé" || item.statut === "Partiel",
);
const listImpaye = impayes
  .map((impaye) => `${impaye.nom}: reste ${impaye.reste} € (${impaye.statut})`)
  .join("\n"); // map la liste des impayé
console.log(listImpaye);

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
