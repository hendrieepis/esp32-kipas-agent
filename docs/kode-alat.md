# Bedah kode alat

Perubahannya kecil sekali, dan semuanya di `src/main.cpp`. Alatnya tetap tidak tahu apa-apa soal AI. Dia cuma menerima satu perintah, mengerjakannya, lalu melapor.

## 1. Laporan, atau balasan?

```cpp
      // Bagian dari tugas? Hasilnya dilaporkan ke AI dulu, supaya dia bisa memilih langkah berikutnya
      if (j["tugas"] | false) laporan = b.teks;
      else balas = b.teks;
```

- `j["tugas"] | false` membaca tanda `tugas` dari server. Tandanya tidak ada? Dianggap `false`.
- `b.teks` hasil pekerjaannya, misalnya "Kipas nyala, sisa 60 menit."
- Ada tandanya: jadi `laporan`, dibaca AI. Tidak ada: jadi `balas`, langsung ke Telegram kalian.

## 2. Mengirimnya

```cpp
  if (laporan != "") req["laporan"] = laporan;
```

Laporannya menumpang di permintaan berikutnya ke server. Tidak perlu sambungan baru.

## 3. Tetap diperiksa di alat

```cpp
      Perintah p = periksa(jawaban.c_str());  // tetap diperiksa lagi di alat
```

Perintah dari tugas lewat `periksa()` yang sama dengan perintah biasa. Relaynya cuma digerakkan di `loop()`, dan lama menyalanya tetap dibatasi. Jadi walaupun servernya keliru, alatnya masih punya pagar sendiri.

## 4. Aturan baru tetap ditanyakan

Usulan dari tugas datang ke alat dalam bentuk `suhu` atau `jadwal`, tanpa tanda `tugas`. Jadi dia masuk ke `draf` dan menunggu "ya", sama seperti di [episode 9](https://hendrieepis.github.io/esp32-kipas-saran/kode-alat/#3-disimpan-dulu-belum-dipakai).

**Pelajarannya:** menambah kepintaran di server tidak harus mengubah banyak di alat. Yang memegang relay sebaiknya tetap sederhana.

[Tes kabel jumper](kabel.md){ .tombol }
