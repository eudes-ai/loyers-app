"use strict";
const biens = [
  { id: 1, adresse: "12 rue des Lilas", loyer: 450 },
  { id: 2, adresse: "5 avenue Victor Hugo", loyer: 380 },
  { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
  { id: 4, adresse: "25 avenue Victor Hugo", loyer: 1500 },
  { id: 5, adresse: "30 avenue Victor Hugo", loyer: 200 },
];

function decrireBien(bien) {
  return bien.adresse + ": " + bien.loyer + " € par mois";
}

// utilisation de map
const listAdresse = biens.map((bien) => bien.adresse); // retourne un tableau avec toute les adresses
console.log(listAdresse);

const listLoyerAnnuel = biens.map((bien) => bien.loyer * 12); // retourne un tableau avec les loyers annuel de chaque bien
console.log(listLoyerAnnuel);

const descriptionBien = biens.map((item) => decrireBien(item)); // retourne un tableau avec la description de chaque bien
console.log(descriptionBien);

// utilisation filter
const bienSup500 = biens.filter((item) => item.loyer > 500); // retourne un tableau de bien(bien dont le loyer>500)
console.log(bienSup500);

const bienInfEgal400 = biens.filter((item) => item.loyer <= 400); // retourne un tableau de bien(bien dont le loyer <= 400)
console.log(bienInfEgal400);

const bienSup10000 = biens.filter((item) => item.loyer > 10000); // renvoie un tableau vide car aucun bien n'a de loyer > 10000
console.log(bienSup10000);

//utilisation de find

const bienId3 = biens.find((item) => item.id === 3); // renvoie l'objet : { id: 3, adresse: "15 rue des Lilas", loyer: 700 },
console.log(bienId3);

const bienId99 = biens.find((item) => item.id === 99); // retourne undefined
console.log(bienId99);

const premierBienSup500 = biens.find((item) => item.loyer > 500); // renvoie le premier bien dont le loyer dépasse 500 €
console.log(premierBienSup500);

// Enchaîner
// Les adresses des biens à plus de 400 € : filter puis map sur le résultat.
const bienSup400 = biens.filter((item) => item.loyer > 400); // retourne un tableau de bien(bien dont le loyer>400)
const mapBienSup400 = bienSup400.map((item) => item.adresse);
console.log(mapBienSup400);

//Le loyer annuel du bien d'id 2 : find, puis calcul sur le résultat.
const bien2 = biens.find((item) => item.id === 2);
if (bien2 === undefined) {
  console.log("Bien introuvable");
} else {
  const loyerAnnuelBien2 = bien2.loyer * 12;
  console.log(`Le loyer annuel du bien 2 est de ${loyerAnnuelBien2} € par an`);
}
