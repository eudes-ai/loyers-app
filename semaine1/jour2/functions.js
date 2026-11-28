// les fonctions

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

console.log(statutPaiement(450, 0), `Reste dû : ${calculerReste(450, 0)} €`);
console.log(
  statutPaiement(450, 300),
  `Reste dû : ${calculerReste(450, 300)} €`,
);
console.log(
  statutPaiement(450, 450),
  `Reste dû : ${calculerReste(450, 450)} €`,
);
console.log(
  statutPaiement(450, 800),
  `Reste dû : ${calculerReste(450, 800)} €`,
);
