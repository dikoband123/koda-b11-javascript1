// const circleCalculation = {
//   pi: 0,
//   result: 0,
//   r: 0,
//   determinationOfPi: function () {
//     if (this.r % 7 === 0) {
//       this.pi = 22 / 7;
//     } else {
//       this.pi = 3.14;
//     }
//     return this.pi;
//   },
//   area: function () {
//     return (this.result =
//       circleCalculation.determinationOfPi() * this.r * this.r);
//   },
//   around: function () {
//     return (this.result =
//       2 * circleCalculation.determinationOfPi() * this.r);
//   },
//   show: function () {
//     console.log("Area: " + circleCalculation.area(this.r));
//     console.log("Around: " + circleCalculation.around(this.r));
//   },
// };

// circleCalculation.r = 25;
// circleCalculation.show();

// circleCalculation.r = 26;
// circleCalculation.show();

// circleCalculation.r = 27;

// circleCalculation.show();

function determinationOfPi(r, callback) {
  let pi = 0;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  console.log(callback(r, pi));
}

function area(r, pi) {
  return (result = pi * r * r);
}

function around(r, pi) {
  return (result = 2 * pi * r);
}

determinationOfPi(26, area);
determinationOfPi(25, around);
