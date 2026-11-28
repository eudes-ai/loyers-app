// Statut simple
const loyer = 450;
const paye = 300;
let statutLoyer;

if (loyer === paye) {
  statutLoyer = "Payé";
} else if (loyer > paye) {
  statutLoyer = paye === 0 ? "Impayé" : "Partiel";
} else {
  statutLoyer = "Trop-perçu";
}
console.log(statutLoyer);
