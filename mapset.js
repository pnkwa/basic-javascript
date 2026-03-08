// const map = new Map([
//   [1, "a"],
//   [2, "b"],
//   [3, "c"],
// ]);
// console.log("🚀 ~ map:", map.get(1));
// console.log("🚀 ~ map:", map.has(1)); //หาว่ามีมั้ย T / F
// console.log("🚀 ~ map:", map.set(4, "d"));
// console.log("🚀 ~ map:", map.delete(4));

// map.forEach((n) => console.log(n));
// console.log(map.entries());

// let element = "";
// for (const item of map.entries()) {
//   element = item;
//   console.log("🚀 ~ element:", item);
// }

// const set1 = new Set([1, "a", 2, "b", 3, "c"]);
// console.log("🚀 ~ set:", set1);

// const set2 = new Set([1, "q", 2, "a", 3, "e"]);
// console.log(set1.difference(set2));

const obj = {
  Tom: { age: 30, score: [100, 60] },
  Jerry: { age: 25, score: [80, 100] },
  Faris: { age: 28, score: [80, 100] },
};

const objArr = new Map(Object.entries(obj));
console.log("🚀 ~ objArr:", objArr);
