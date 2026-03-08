const reverseString1 = (str) => {
  let rev = "";
  if (str.length <= 1) return console.log("please input more 2 string");

  for (let index = str.length - 1; index >= 0; index--) {
    rev += str[index];
  }
  console.log(rev);
};

reverseString1("p");

const reverseString2 = (str) => {
  if (str.length <= 1) {
    return console.log("please input more 2 string");
  } else {
    return console.log(str.split("").reverse().join(""));
  }
};

reverseString2("l");
