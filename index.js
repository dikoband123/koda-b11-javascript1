function penentuanPi(r) {
  let pi = 0;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  return pi
}

function menghitungLuas(r) {
  return (luas = penentuanPi(r) * r * r);
}

console.log("Luas: " + menghitungLuas(25));

function menghitungKeliling(r) {
  return (keliling = 2 * penentuanPi(r) * r);
}

console.log("Keliling: " + menghitungKeliling(27));
