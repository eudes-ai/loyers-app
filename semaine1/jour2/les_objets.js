// les objets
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

const bien = {
  id: "#12",
  adresse: {
    pays: "France",
    rue: "23 champ des Bruyères",
    ville: "Rouen",
  },
  loyer: 450,
};
const bien2 = {
  id: "#13",
  adresse: {
    pays: "France",
    rue: "23 Stade Diochon",
    ville: "Rouen",
  },
  loyer: 800,
};

function decrireBien(bien) {
  return (
    bien.adresse.rue +
    ", " +
    bien.adresse.ville +
    ": " +
    bien.loyer +
    " € par mois"
  );
}

const locataire = {
  nom: "Jean",
  bienId: "#12",
};

function statutDuLocataire(locataire, bien, paye) {
  if (locataire.bienId !== bien.id) return "Locataire non lié à ce bien";

  return "Statut : " + statutPaiement(bien.loyer, paye);
}

locataire["telephone"] = "+33 06 00 00 00 00";
console.log(locataire);
delete locataire["telephone"];
console.log(locataire);

console.log(decrireBien(bien));
console.log(statutDuLocataire(locataire, bien, 0));
console.log(statutDuLocataire(locataire, bien, 450));
console.log(statutDuLocataire(locataire, bien, 300));
console.log(statutDuLocataire(locataire, bien, 800));
console.log(statutDuLocataire(locataire, bien2, 800));

const copie = structuredClone(bien); // Object.assign copie seulement le 1er niveau : les objets imbriqués restent partagés.
// structuredClone copie tout, y compris les objets imbriqués.

console.log(bien);
console.log(copie);
copie.id = "#25";
console.log(bien);
console.log(copie);

let copie2 = Object.assign({}, bien);
console.log(bien);
console.log(copie2);
copie2.adresse.ville = "Marseille";
console.log(bien);
console.log(copie2);
