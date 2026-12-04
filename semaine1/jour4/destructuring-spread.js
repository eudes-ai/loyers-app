"use strict";
// exo 8
const bien = {
  id: "#12",
  adresse: {
    pays: "France",
    rue: "23 champ des Bruyères",
    ville: "Rouen",
  },
  loyer: 450,
};

const { adresse, loyer } = bien;

console.log(adresse.rue);
console.log(loyer);

console.log(bien);

// exo 9

function decrireBien({ adresse: adresseBien, loyer: loyerBien }) {
  return adresseBien.rue + ": " + loyerBien + " € par mois";
}
console.log("Le bien à l'adresse " + decrireBien(bien));

// exo 10
const loyers = [250, 500, 866, 1500];
const [loyer1, loyer2] = loyers;
console.log(loyer1);
console.log(loyer2);

//exo11

const loyersTries = [...loyers].sort((a, b) => b - a);
console.log(loyersTries);
console.log(loyers);

// exo 12
const bienAugmente = { ...bien, loyer: 500 };
console.log(bienAugmente);
console.log(bien);

// exo 13
const biens = [
  { id: 1, adresse: "12 rue des Lilas", loyer: 450 },
  { id: 2, adresse: "5 avenue Victor Hugo", loyer: 380 },
  { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
  { id: 4, adresse: "25 avenue Victor Hugo", loyer: 1500 },
  { id: 5, adresse: "30 avenue Victor Hugo", loyer: 200 },
];

const biensAvecNouveau = [
  ...biens,
  { id: 6, adresse: "12 rue de Lazarre", loyer: 900 },
];

console.log(biens);
console.log(biensAvecNouveau);
