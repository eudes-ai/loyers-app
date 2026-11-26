// calculs

const loyer = 450;
const moisParAn = 12;
const moisEnRetard = 3;
const loyerAnnuel = loyer * moisParAn;
const loyerEnRetard = loyer * moisEnRetard;
const pourcentageReatard = (moisEnRetard / moisParAn) * 100;
const convertionPourcentage = Number(pourcentageReatard.toFixed(1));

console.log(`Total annuel : ${loyerAnnuel} €`);
console.log(`Total en retard : ${loyerEnRetard} €`);
console.log(`Part de l'année en retard : ${convertionPourcentage} %`);
