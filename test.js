const arrObj = [
  { name: "Tom", age: 30, score: [100, 60] },
  { name: "Jerry", age: 25, score: [80, 100] },
  { name: "Faris", age: 28, score: [80, 100] },
];

const names = arrObj.reduce((prav, curr) => {
  console.log("🚀 ~ names ~ prav:", prav);
  return [...prav, curr.name];
}, "");

console.log("🚀 ~ names ~ names:", names);
