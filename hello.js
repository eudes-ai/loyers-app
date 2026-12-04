let tab = ["Jean", "Paul", "25 ans"];

let [firstName, lastName, ...rest] = tab;
console.log(firstName);
console.log(lastName);
console.log(rest);

const testObject = {
  title: "Profil",
  width: 500,
  height: 500,
};

function sizeProfilPicture(testObject) {
  return `Le ${testObject.title} est de largeur ${testObject.width} et de hauteur ${testObject.height}`;
}

function showParameters() {
  console.log(arguments);
  console.log(arguments[0].title);
}

console.log(sizeProfilPicture(testObject));

let objet = { ...testObject };
console.log(objet);
objet.title = " Taille";
console.log(objet);
console.log(testObject);

showParameters(testObject);
