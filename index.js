const cirleCalculation = {
  pi: 0,
  result: 0,
  determinationOfPi: function (r) {
    if (r % 7 === 0) {
      this.pi = 22 / 7;
    } else {
      this.pi = 3.14;
    }
    return this.pi;
  },
  area: function (r) {
    return (this.result = cirleCalculation.determinationOfPi(r) * r * r);
  },
  around: function (r) {
    return (this.result = 2 * cirleCalculation.determinationOfPi(r) * r);
  },
  show: function () {
    console.log("Area: " + cirleCalculation.area(25));
    console.log("Around: " + cirleCalculation.around(26));
  },
};

cirleCalculation.show();
