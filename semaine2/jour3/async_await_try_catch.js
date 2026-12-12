import * as data from "./../donnees.js";

function attendre(ms) {
  return new Promise(function (resolve, reject) {
    if (typeof ms !== "number" || ms < 0 || Number.isNaN(ms)) {
      reject(new Error("Le temps n'est pas conforme à la norme"));
      return;
    } else {
      setTimeout(() => {
        resolve("fini");
      }, ms);
    }
  });
}

//exo 4 révisé
// exo4
// Reçoit : chargerLocataire , chargerPaiements qui prennent respectivement donnees.locataires et donnees.paiements
// Renvoie : renvoie les données reçus en paramètre
// Cas limites : biens est vide, retourne une erreur
// Tests : si donnees.biens est vide, retourne erreur, dans le cas contraire, retourne donnees.biens, si le temps n'est pas conforme, retourne une erreur

const nomSingulier = {
  biens: "bien",
  locataires: "locataire",
  paiements: "paiement",
};

async function chargerData(donnees, typeData) {
  await attendre(500);
  if (!Array.isArray(donnees))
    throw new Error(`Les données ne sont pas une liste de ${typeData}`);
  if (donnees.length === 0) {
    throw new Error(`Il n'y a aucun ${nomSingulier[typeData] ?? "élément"}`);
  }
  return donnees;
}

const debutSeq = Date.now();
try {
  await chargerData(data.biens, "autre");
  await chargerData(data.locataires, "locataires");
  await chargerData(data.paiements, "paiements");
} catch (e) {
  console.log(e.message);
} finally {
  console.log("Séquentiel : ", Date.now() - debutSeq, "ms");
}

const debutPar = Date.now();

try {
  await Promise.all([
    chargerData(data.biens, "biens"),
    chargerData(data.locataires, "locataires"),
    chargerData(data.paiements, "paiements"),
  ]);
} catch (e) {
  console.log(e.message);
} finally {
  console.log("Parallèle : ", Date.now() - debutPar, "ms");
}
