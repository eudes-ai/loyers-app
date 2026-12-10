// exo0
console.log("A"); // premier
setTimeout(() => console.log("B"), 10); //sixième
Promise.resolve().then(() => console.log("C")); //troisième
Promise.resolve().then(() => {
  console.log("D"); //quatrième
  setTimeout(() => console.log("E"), 0); //cinquième
});
console.log("F"); //deuxième
