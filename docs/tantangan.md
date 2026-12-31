# Tantangan

Dari yang paling mudah. Semuanya di `server/Kode.gs`, jadi jangan lupa [New version](langkah.md#terbitkan-new-version).

## 1. Panas menurut kalian

"Kalau panas" sekarang berarti 29°C atau lebih. Buat jadi 28.

<details markdown="1">
<summary>Lihat jawabannya</summary>

```js
const PANAS = 28;
```

Ini cuma dipakai kalau kalian bilang "panas" tanpa angka. "Kalau di atas 31 derajat" tetap memakai 31.

</details>

## 2. Pagar yang lebih ketat

AI boleh menyalakan kipas sampai 480 menit. Batasi jadi 120 menit di mode tugas.

<details markdown="1">
<summary>Lihat jawabannya</summary>

Di `pakaiAlat`, bagian `nyalakan_kipas`:

```js
    if (!Number.isInteger(x.menit) || x.menit < 1 || x.menit > 120) return salah("Menitnya harus 1 sampai 120.");
```

Lalu suruh "nyalain tiga jam, terus bikin aturan nyala di 30 mati di 28". Waktu kami uji 5 kali, AI meminta 180, ditolak, lalu meminta 120, dan menceritakan sebabnya.

Perintah biasa seperti "nyalain tiga jam" saja tidak lewat sini, jadi tidak ikut dibatasi.

</details>

## 3. Beri alat ketujuh

Buat AI bisa melihat suhu di luar rumah. Jadi kalian bisa menyuruh:

> cek suhu di luar, kalau lebih dingin dari kamarku matiin kipasnya

Petunjuk: [Open-Meteo](https://open-meteo.com/) memberi data cuaca tanpa kunci untuk pemakaian pribadi yang tidak komersial.

<details markdown="1">
<summary>Lihat jawabannya</summary>

Perkenalkan alatnya, di dalam `DAFTAR_ALAT`:

```js
  alatAI("cek_cuaca", "Melihat suhu di luar rumah sekarang. Cuma kalau itu ditanyakan atau jadi syarat.", {}),
```

Lalu kerjakan, di dalam `pakaiAlat`, sebelum bagian `matikan_kipas`:

```js
  if (name === "cek_cuaca") {
    try {
      const res = UrlFetchApp.fetch("https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&current=temperature_2m");
      return { nama: "Mengecek cuaca luar", laporan: "Suhu di luar sekarang " + koma(JSON.parse(res.getContentText()).current.temperature_2m) + "°C." };
    } catch (_) { return salah("Cuacanya tidak bisa dibaca."); }
  }
```

Angka di alamatnya letak Jakarta. Ganti dengan **pusat kota** kalian, tidak perlu letak rumah persisnya.

</details>

**Yang perlu diingat:** tiap alat baru berarti satu hal lagi yang bisa dilakukan AI tanpa bertanya. Alat yang cuma membaca, seperti cuaca, risikonya kecil. Alat yang mengubah sesuatu, pikirkan dulu pagarnya.
