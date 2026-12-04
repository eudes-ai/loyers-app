"use strict";
const loyers = [250, 500, 866, 1500];

// réécrire total loyer avec reduce
const biens = [
  { id: 1, adresse: "12 rue des Lilas", loyer: 450 },
  { id: 2, adresse: "5 avenue Victor Hugo", loyer: 380 },
  { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
  { id: 4, adresse: "25 avenue Victor Hugo", loyer: 1500 },
  { id: 5, adresse: "30 avenue Victor Hugo", loyer: 200 },
];

const totalLoyers = loyers.reduce((sum, loyer) => sum + loyer, 0);
console.log(`Le total du loyer est ${totalLoyers} €`);

// calcule du loyer moyen
const loyerMoyen = loyers.length === 0 ? 0 : totalLoyers / loyers.length;

console.log(`Le loyer moyen est ${loyerMoyen} €`);

// calcule total des loyers sur le tableau des 5 biens

const totalLoyersBiens = biens.reduce((sum, bien) => sum + bien.loyer, 0);
console.log(`Le total des loyers des biens est de ${totalLoyersBiens} €`);

// Trouvé le loyer le plus élevé

const loyerEleve = biens.reduce(
  (valeur, bien) => (valeur > bien.loyer ? valeur : bien.loyer),
  -Infinity,
);

console.log(`Le loyer le plus élevé est ${loyerEleve} €`);

// utilisation de sort

console.log(loyers.sort()); // compare les chaînes
//console.log(loyers.sort((a, b) => a - b)); // // négatif, a avant b, positif, b avant a, zéro, inchangé
console.log(biens.sort((a, b) => b.loyer - a.loyer)); //  trie par loyer décroissant. on remarque que sort ne reourne pas un nouveau objet mais plutôt change l'objet qui lui est adressé.
console.log(loyers);
console.log(biens);

// reduce sans valeur de départ

// const tab = [];
// const testReduce = tab.reduce((sum, item) => sum + item);
// console.log(testReduce);
