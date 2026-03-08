const t = setTimeout(() => {
  console.log("wait 5000");
}, 5000);
clearTimeout(t);
console.log("🚀 ~ t ~ t:", t);

const u = setTimeout(() => {
  console.log("wait 6000");
  clearTimeout(t);
}, 6000);
console.log("🚀 ~ u ~ u:", u);

const i = setInterval(() => {
  console.log("wait 1000");
}, 1000);

setTimeout(() => {
  clearInterval(i);
}, 10000);

const a = () =>
  new Promise((res, rej) => {
    setTimeout(() => {
      res("wait a 5000");
    }, 5000);
  });

const b = () =>
  new Promise((res, rej) => {
    setTimeout(() => {
      res("wait b 5000");
    }, 5000);
  });

const fn = async () => {
  try {
    const resA = await a();
    console.log(resA);
    const resB = await b();
    console.log(resB);
  } catch (error) {
    console.log("error", error);
  } finally{
    
  }
};

fn();

Promise.all([a(), b()]).then((result) => console.log(result));
