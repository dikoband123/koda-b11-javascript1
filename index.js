function determinationOfPi(r) {
  let pi = 0;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  return pi;
}

function area(r) {
  let area = 0;
  return (area = determinationOfPi(r) * r * r);
}

console.log("Area: " + area(25));

function around(r) {
  let around = 0;
  return (around = 2 * determinationOfPi(r) * r);
}

console.log("Around: " + around(27));
