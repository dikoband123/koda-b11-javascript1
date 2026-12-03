let pi = 0;
let luas = 0;
let keliling = 0;

function penentuanPi(r) {
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
}

function menghitungLuas(r) {
  penentuanPi(r)
  return (luas = pi * r * r);
}

console.log("Luas: " + menghitungLuas(25));

function menghitungKeliling(r) {
  penentuanPi(r);
  return (keliling = 2 * pi * r);
}

console.log("Keliling: " + menghitungKeliling(27));
