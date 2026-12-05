import { statutPaiement, calculerReste } from "./statuts.js";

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
function bilanLocataire(locataire, mois, biens, paiements) {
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

export { bilanLocataire };
