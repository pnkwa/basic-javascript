const obj = {
  foo: "foo",
  bar: "bar",
};
obj.boo = "boo";
delete obj.bar;

console.log("rr" in obj);
console.log(obj);

function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      return cache[key];
    }
    return (cache[key] = fn(...args));
  };
}
