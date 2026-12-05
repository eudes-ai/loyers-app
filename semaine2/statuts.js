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

export { statutPaiement, calculerReste };
