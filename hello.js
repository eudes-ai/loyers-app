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

await attendre(5000);
console.log("Terminé");
