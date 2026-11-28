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
for (let key in people) {
  console.log(`${key} : ${people[key]}`);
}
console.log(people.age);
