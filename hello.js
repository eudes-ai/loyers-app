"use strict";
let people = {
  nom: "Jean",
  age: 30,
};
people.isAdmin = true;
console.log(people);
delete people.age;
console.log(people);
people["age"] = 30;
console.log(people);
people["age"] = 45;
console.log(people);
console.log("mmoney" in people); // "in" verifie si la key exist et retourne true ou false

let person = {};
Object.assign(person, people); // pOur dupliquer un objet dans un autre. le premier argument est l'objet destinantion et les autres paramètres sont les objets sources

person.age = 10;
console.log(people);
console.log(person);

let user = {
  name: "John",
  sizes: {
    height: 182,
    width: 50,
  },
};
let clone = structuredClone(user); // pour dupliquer un objet complex(c'est à dire qui contient un autre objet dans ses propriétés) dans un autre.
// Cependant, il ne marche pas lorque l'objet source à une fonction comme propriété

clone.age = 10;
console.log(user);
console.log(clone);
