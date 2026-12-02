// Les tableaux

const loyers = [250, 500, 866, 1500];
const loyers2 = [];

function totalLoyers(tableau) {
  if (tableau === null || tableau === undefined) return 0;
  let sum = 0;

  for (let i = 0; i < tableau.length; i++) {
    sum += tableau[i];
  }
  return sum;
}

console.log(totalLoyers(loyers));
console.log(totalLoyers(loyers2));
