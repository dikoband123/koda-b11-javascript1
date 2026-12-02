# Flowchart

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