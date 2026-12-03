## Penjelasan Kode

1. Mulai
2. Buat *Object* dengan nama **cirleCalculation**, yang didalamnya ada properti dengan nama pi dengan nilai 0 dan method untuk menentukan nilai pi apakah bernilai 22/7 atau 3.14, dengan nama **determinationOfPi** dengan perintah jika nilai jari-jari habis dibagi 7 atau sisa bagi dari r dengan 7 adalah 0, maka this.pi = 22 / 7. Jika tidak, maka this.pi = 3.14, dan nilai yang di kembalikan adalah this.pi.
3. Setelah itu, buat fungsi dengan nama area dengan parameter jari-jari dan didalam fungsi itu inisialisasi nilai variabel area = 0
dan kembalikan nilai area = cirleCalculation.determinationOfPi(r) * r * r
4. Tampilkan area
5. Setelah itu, buat fungsi dengan nama around dengan parameter jari-jari dan didalam fungsi itu inisialisasi nilai variabel around = 0
dan kembalikan nilai around = 2 * cirleCalculation.determinationOfPi(r) * r
6. Tampilkan around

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