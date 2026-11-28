function User(name) {
  // this = {}
  this.name = name;
  this.isAdmin = false;
  this.sayHi = function () {
    console.log(`My name is : ${this.name}`);
  };

  // return this;
}

let user = new User("jean");
console.log(user);
console.log(user.date ?? user.name); // "?." retourne "undefined" si l'élement à gauche est undefined ou null

let id = Symbol("id");
console.log(id.toString());
