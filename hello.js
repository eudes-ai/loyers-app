const loyers = [250, 500, 866, 1500];
const loyers2 = [];

function totalLoyer(tableau) {
  if (tableau == null) return 0;
  let sum = 0;

  for (let i = 0; i < tableau.length; i++) {
    sum += tableau[i];
  }
  return sum;
}

console.log(totalLoyer(loyers));
console.log(totalLoyer(loyers2));
