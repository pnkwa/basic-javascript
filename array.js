const arr = [1, "a"];
console.log(typeof arr === "object");
console.log(Array.isArray(arr));
arr.push("foo");
console.log(arr);
arr.pop(2);
console.log(arr);

const arr2 = ["a", "b", "c"];
console.log(arr2.includes("o"));
console.log(arr2.slice(2, 3)); //ช่วง
console.log(arr2.splice(0, 1, "z"));
console.log(arr2);

for (let index = 0; index < arr2.length; index++) {
  const element = arr2[index];
  console.log("continue");
  break;
  console.log("element");
  //   break;
}

// function
function fn1(params) {
  return;
}

// arrow function
const fn2 = (params) => {
  return;
};

arr2.forEach((params) => {
  console.log("params >>", params);
});

const arr3 = arr2.map((i, index) => {
  return `${index} ${i}`;
});

const findArr = arr2.find((i) => {
  return i === "z";
});
console.log(findArr);

const findIndex = arr2.findIndex((i) => {
  return i === "z";
});
console.log(findIndex);

const arrObj = [
  { name: "Tom", age: 30, score: [100, 60] },
  { name: "Jerry", age: 25, score: [80, 100] },
  { name: "Faris", age: 28, score: [80, 100] },
];

const arr4 = arrObj.map((obj) => {
  //   let totalScore = 0;
  //   for (let index = 0; index < obj.score.length; index++) {
  //     totalScore += obj.score[index];
  //   }

  const totalScore = obj.score.reduce((total, num) => {
    total += num;
    return total;
  }, 0);

  console.log("totalScore >>", totalScore);

  return {
    ...obj,
    totalScore,
  };
});
console.log(arr4);

let maxNumber = Math.max(
  ...arr4.map((score) => {
    console.log(score.totalScore);

    return score.totalScore;
  })
);

console.log(maxNumber);

const findMaxNum = arr4.filter((num) => {
  return num.totalScore === maxNumber;
});

console.log("findMaxNum : ", findMaxNum);

const names = arrObj.reduce((total, obj) => {
  total += obj.name + " ";
  return total;
}, "");

console.log(names);

const ages25up = arrObj.every((value) => {
  return value.age >= 28;
});

console.log("ages25up >>" , ages25up);

const ageSome = arrObj.some((value) => {
  return value.age >= 35;
});

console.log(ageSome);
