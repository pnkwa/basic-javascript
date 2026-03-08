const palindrome = (str) => {
  let rev = "";
  for (let index = str.length - 1; index >= 0; index--) {
    rev += str[index];
  }
  return rev === str;
};
console.log("🚀 ~ palindrome ~ palindrome:", palindrome("anna"));

const palindrome2 = (str) => {
  let len = str.length - 1;
  for (let index = 0; index < len / 2; index++) {
    if (str[index] !== str[len]) return false;
    len--;
  }
  return true;
};
console.log("🚀 ~ palindrome2 ~ palindrome2:", palindrome2("andnar"));
