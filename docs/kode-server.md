# Bedah kode server

Semuanya ada di `server/Kode.gs`. Halaman ini membahas yang **baru**: mode tugas. Saran sudah dibedah di [episode 8](https://hendrieepis.github.io/esp32-kipas-saran/kode-server/), buku catatan di [episode 7](https://hendrieepis.github.io/esp32-buku-catatan/kode-server/).

## 1. Mengenali tugas

Di `ATURAN`, ada satu jawaban baru yang boleh dipilih AI:

```
{"kipas":"tugas"} kalau satu pesan berisi beberapa pekerjaan, atau pekerjaan sekarang yang syaratnya harus diperiksa dulu.
```

Panggilan pertama ini cuma memilah. "Gerah" tetap jadi `nyala`, dan selesai di situ. Mode tugas cuma dipakai kalau perlu, supaya token tidak terbuang.

## 2. Memperkenalkan alat ke AI

```js
  alatAI("nyalakan_kipas", "Menyalakan kipas sekarang juga.", { menit: { type: "integer", description: "1 sampai 480. 60 kalau tidak disebut" } }),
```

Ada tiga bagian: **nama**, **gunanya**, dan **isian yang dibutuhkan**. AI tidak menjalankan apa-apa. Dia cuma menjawab "aku mau memakai `nyalakan_kipas`, menitnya 60". Cara ini namanya *function calling*.

## 3. Intinya: berputar

Potongan dari `kerjakan`, dipendekkan di bagian `...`:

```js
  for (;;) {
    if (!ambilJatah(alat)) return tutupTugas(alat, t, "Jatah hari ini habis, jadi aku berhenti di sini.");
    const habis = t.hitung >= LANGKAH_TERBANYAK;  // tinggal boleh bercerita
    const { galat, pesan } = kirimAI(t.percakapan, { tools: DAFTAR_ALAT, tool_choice: habis ? "none" : "auto" });
    ...
    const hasil = pakaiAlat(pilihan.function, t);
    ...
    terimaLaporan(t, hasil.nama, hasil.laporan);
  }
```

- `for (;;)` artinya berputar terus, sampai ada `return`.
- `t.percakapan` ingatan tugasnya: permintaan kalian, langkah yang dipilih, dan laporannya. AI sendiri tidak ingat apa-apa, jadi semuanya dikirim lagi tiap putaran.
- `terimaLaporan` menambahkan laporan ke ingatan itu, lalu putarannya dimulai lagi.

Kalau AI memilih dua alat sekaligus, yang dipakai cuma yang pertama. Jadi laporannya sempat dibaca dulu.

## 4. Remnya

```js
const LANGKAH_TERBANYAK = 6;       // langkah AI per tugas, lalu harus berhenti
```

Setelah enam langkah, `tool_choice` diisi `"none"`: AI tidak boleh memakai alat lagi, cuma boleh bercerita. Tanpa rem, AI yang bingung bisa berputar terus dan saldo kalian ikut habis.

Rem kedua `ambilJatah`: tiap putaran mengurangi jatah harian.

## 5. Permintaan AI diperiksa

Potongan dari `pakaiAlat`:

```js
    if (!Number.isInteger(x.menit) || x.menit < 1 || x.menit > 480) return salah("Menitnya harus 1 sampai 480.");
```

Permintaannya salah? Tidak dijalankan, dan AI membaca sebabnya sebagai laporan. Biasanya dia mencoba lagi dengan angka yang benar.

Bacaan "panas atau tidak" juga diputuskan program, bukan AI:

```js
  return !t.soalPanas ? "" : "\n" + apa + (suhu >= PANAS ? " termasuk panas" : " tidak termasuk panas") + ", batasnya " + PANAS + "°C.";
```

**Kenapa ada `soalPanas`?** Dulu penilaian ini selalu ditulis. Akibatnya, disuruh "nyalain sejam" tanpa syarat, AI pernah tidak menyalakannya karena membaca "tidak termasuk panas". Sekarang cuma ditulis kalau kalimat kalian memang menyinggung panas atau dingin.

## 6. Menunggu ESP32

Server di Google tidak bisa menyentuh kipas. Jadi tugasnya disimpan dulu:

```js
    if (hasil.kipas) {  // yang ini dikerjakan ESP32. Tugasnya disimpan dulu sampai laporannya datang
      t.menunggu = hasil.nama;
      simpanTugas(alat, t);
      return { kipas: hasil.kipas, ...(hasil.menit && { menit: hasil.menit }), tugas: true };
    }
```

`tugas: true` artinya "tolong lapor lagi". Waktu alat menghubungi server berikutnya, `lanjutkan` membuka simpanan itu dan meneruskan putarannya. Simpanannya hilang sendiri setelah 10 menit.

Laporannya tidak ada? Tugasnya ditutup, tidak diulang:

```js
  if (typeof laporan !== "string" || !laporan) {
    t.langkah.push(t.menunggu + " (laporannya tidak sampai)");
    t.usul = null;
    return tutupTugas(alat, t, "Tugasnya terputus di tengah jalan, jadi tidak kulanjutkan.");
  }
```

## 7. Mencocokkan cerita dengan langkahnya

Potongan dari `bohong`:

```js
    if (/usul/.test(bagian) && !t.usul) return "Kamu menyebut usulan aturan.";
    if (/(aku |ku)nyalakan/.test(bagian) && !pernah("Menyalakan")) return "Kamu menyebut kipasnya dinyalakan.";
```

- `/usul/.test(bagian)` bertanya: ada kata "usul" di potongan kalimat ini?
- `&& !t.usul` dan ternyata tidak ada usulan yang dicatat?
- Berarti ceritanya tidak cocok.

Kalimat yang berisi "belum aku usulkan" atau "tidak aku nyalakan" dilewati lebih dulu, karena itu bukan pengakuan.

## 8. Penutupnya ditulis program

```js
  const daftar = t.langkah.length ? t.langkah.map((l, i) => i + 1 + ". " + l).join("\n") : "Tidak ada.";
  kirimBalasan(cerita.slice(0, 600) + "\n\nYang kukerjakan:\n" + daftar);
```

`cerita` dari AI, `daftar` dari program. Kalau dua-duanya berbeda, percayai daftarnya.

Baris terakhirnya mengirim usulan ke alat, lewat jalan yang sama dengan waktu kalian membuat aturan sendiri:

```js
  return t.usul || { kosong: true };  // aturan baru tetap ditanyakan alat: "ya atau tidak"
```

## Mengubah server

Setelah mengubah `Kode.gs`: **Deploy**, **Manage deployments**, ikon pensil, **New version**, lalu **Deploy**.

Sebelum itu, uji dulu di laptop. Perlu Node.js, tapi tidak perlu internet atau kunci:

```bash
node uji/uji_server.mjs
```

Mengubah kalimat di `TUGAS`? Uji juga ke AI yang asli. Ini memakai saldo:

```bash
DEEPSEEK_API_KEY=... node uji/uji_tugas.mjs
```

Satu kata saja bisa mengubah kelakuan AI di kalimat lain. Jadi ulangi semuanya, bukan cuma yang kalian perbaiki.

[Lanjut ke kode alatnya](kode-alat.md){ .tombol }
