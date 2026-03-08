const fn1 = () =>
  new Promise((reslove, reject) => {
    reject("success la kub");
  });

const fn2 = new Promise((reslove, reject) => {
  reslove();
});

// fn1()
//   .then(() => {
//     fn2().then(() => {
//       console.log("fn2 success");
//     });
//     console.log("then ");
//   })
//   .catch((error) => {
//     console.log("catch ",error);
//   });

const fn3 = async () => {
  try {
    throw new Error();
  } catch (error) {
    console.log("error", error);
  }
};
fn3();


/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {
    return {
         toBe: function(otherVal) {
            if (val === otherVal) return true;
            else throw new Error("Not Equal");
        },
        notToBe: function(otherVal) {
            if (val !== otherVal) return true;
            else throw new Error("Equal");
        }
    }
};


expect(5).toBe(5); // true
expect(5).notToBe(5); // throws "Equal"