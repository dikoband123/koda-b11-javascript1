## Penjelasan Kode

1. Mulai
2. Buat function dengan nama determinationOfPi(r, callback), yang didalamnya untuk menentukan nilai pi. Jika jari-jari tidak bersisa jika di bagi dengan 7, maka pi sama dengan 22/7, jika tidak, maka pi = 3.14, lalu tambahkan console.log(callback(r, pi))
3. Lalu buat function dengan nama area(r, pi) yang didalamnya mengembalikan nilai luas lingkaran
4. Setelah itu, buat function dengan nama around(r, pi) yang didalamnya mengembalikan nilai keliling lingkaran
5. Tampilkan area maupun around dengan memanggil fungsi determinationOfPi(26, area) atau bisa ditukar menjadi around misalkan determinationOfPi(26, area)

---

## Flowchart

```mermaid
  flowchart TD
    mulai@{ shape: circ, label: "Mulai" }
    masukkan[/r/]
    condition@{ shape: diamond, label: "r % 7 == 0" }
    proses1[pi = 22/7]
    proses2[pi = 3.14]
    proses3[luas = pi * r * r]
    tam-luas[/luas/]
    proses4[keliling = 2 * pi * r]
    tam-keliling[/keliling/]
    selesai@{ shape: dbl-circ, label: "selesai" }

    mulai --> masukkan --> condition
    condition --> | iya | proses1
    condition --> | tidak | proses2
    proses1 --> proses3
    proses2 --> proses3
    proses3 --> tam-luas
    tam-luas --> proses4 --> tam-keliling --> selesai

```
