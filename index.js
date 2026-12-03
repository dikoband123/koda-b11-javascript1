const cirleCalculation = {
  pi: 0,
  determinationOfPi: function(r) {
    if (r % 7 === 0)  {
      this.pi = 22 / 7
    } else {
      this.pi = 3.14;
    }
    return this.pi;
  }
}

function area(r) {
  let area = 0;
  return (area = cirleCalculation.determinationOfPi(r) * r * r);
}

console.log("Area: " + area(25));

function around(r) {
  let around = 0;
  return (around = 2 * cirleCalculation.determinationOfPi(r) * r);
}

console.log("Around: " + around(27));
