class Cat {
  age = 0;
  constructor(name) {
    this.name = name;
    this.age = 1;
  }
  catMeaw() {
    return "meaw";
  }
  get name() {
    return this._name;
  }

  set name(value) {
    this._name = value;
  }
}

const meow = new Cat("som");

console.log("🚀 ~ meow:", meow instanceof Map);

if (meow instanceof Map) {
  meow.catMeaw();
}

console.log("🚀 ~ meow.name:", meow.name);
