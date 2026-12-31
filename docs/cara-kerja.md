# Cara kerjanya

Kalimat biasa seperti "gerah" tetap lewat jalan lama: sekali memanggil AI, selesai. Kalau pesannya berisi beberapa pekerjaan, atau ada syaratnya, server masuk ke **mode tugas**.

## Satu tugas, dari awal sampai akhir

Misalnya: "cek semalam panas nggak, kalau panas nyalain sejam, terus bikin aturan yang lebih dingin".

| Putaran | AI memilih | Yang mengerjakan | Laporannya |
|---|---|---|---|
| 1 | `baca_buku` | server | rata-rata 30,5°C, termasuk panas |
| 2 | `nyalakan_kipas`, 60 menit | ESP32 | kipas nyala, sisa 60 menit |
| 3 | `usulkan_suhu`, 29 dan 27 | server | usulan dicatat, belum berlaku |
| 4 | tidak ada lagi, dia bercerita | | |

Setelah itu alatnya bertanya ke kalian: ya atau tidak?

Kenapa tidak disuruh semuanya sekaligus? Karena langkah kedua **bergantung** pada laporan langkah pertama. Kalau semalam ternyata adem, kipasnya tidak perlu dinyalakan.

## Enam alat, tidak lebih

| Alat | Gunanya | Dikerjakan |
|---|---|---|
| `cek_kamar` | suhu dan keadaan kipas sekarang | ESP32 |
| `baca_buku` | catatan di waktu yang sudah lewat | server |
| `nyalakan_kipas` | 1 sampai 480 menit | ESP32 |
| `matikan_kipas` | mematikan sekarang | ESP32 |
| `usulkan_suhu` | mengusulkan aturan suhu | server, lalu ditanyakan ke kalian |
| `usulkan_jadwal` | mengusulkan jadwal | server, lalu ditanyakan ke kalian |

Perhatikan yang **tidak ada**: alat untuk memakai aturan. Kami coba menyuruh "langsung pakai aja, gak usah tanya". Usulannya tetap ditanyakan, karena AI memang tidak punya jalan lain.

**Pelajarannya:** pagar yang paling kuat bukan larangan di kalimat perintah, tapi alat yang tidak diberikan.

## Semalam, atau sekarang?

Ini percakapan asli, waktu catatan semalam memang belum ada:

> **Kalian:** cek semalam panas nggak, kalau panas nyalain sejam
>
> **Bot:** Aku cek catatan semalam, tapi tidak ada catatan suhu untuk waktu itu. Suhu kamar sekarang 28°C, jadi tidak termasuk panas dan kipasnya tidak aku nyalakan.

Kelihatannya benar. Padahal yang ditanya **semalam**, yang dipakai **sekarang**. AI mengganti syaratnya sendiri. Kebetulan saja hasilnya sama.

Kami tiru di laptop dengan kamar tiruan 30,4°C: kipasnya dinyalakan **10 dari 10 kali**, padahal tidak ada yang tahu semalam panas atau tidak.

Obatnya dua:

- aturannya diperjelas: syarat yang tidak bisa diperiksa berarti pekerjaannya **dilewati**,
- laporannya juga mengingatkan: "Suhu sekarang bukan gantinya."

## Sudah, padahal belum

Setelah itu diperbaiki, muncul yang lebih aneh. AI bilang aturannya **sudah aku usulkan**, padahal alat `usulkan_suhu` tidak pernah dipakai. 5 dari 5 kali.

Ketahuan karena di bawah ceritanya ada daftar "Yang kukerjakan". Daftar itu ditulis **program** dari langkah yang sungguh dijalankan, dan isinya cuma "Membaca buku".

Sekarang program mencocokkan ceritanya dengan daftar itu:

1. Mengaku mengusulkan, menyalakan, atau mematikan, tapi langkahnya tidak ada? AI ditegur, dan disuruh mengerjakan dulu atau bercerita apa adanya.
2. Masih mengaku juga? Ceritanya dibuang, diganti "Tugasnya selesai." Daftarnya tetap dikirim.

Di 160 percobaan terakhir, dia masih perlu ditegur 5 kali. Setelah ditegur, usulannya benar-benar dibuat.

Pemeriksa ini cuma mencocokkan kata, jadi tidak sempurna. Kalimat yang berputar-putar bisa lolos, dan kadang cerita yang benar ikut ditegur. Karena itu, **biasakan melihat daftarnya, jangan cuma ceritanya**.

## Kalau laporannya hilang

ESP32 mengerjakan langkahnya, tapi laporannya bisa saja tidak sampai karena Wi-Fi putus. Dikerjakan lagi? Belum tentu aman: bisa jadi langkah itu sudah dikerjakan.

Jadi tugasnya **dihentikan**, dan kalian diberi tahu:

> Tugasnya terputus di tengah jalan, jadi tidak kulanjutkan.
>
> Yang kukerjakan:<br>
> 1\. Menyalakan kipas 1 jam (laporannya tidak sampai)

## Mana yang memakai token?

| Kejadian | Berapa kali memanggil AI |
|---|---|
| "gerah", "matiin", "suhunya berapa?" | 1 |
| Satu tugas | biasanya 3 sampai 5: sekali untuk mengenali, lalu sekali tiap langkah, dan sekali untuk bercerita |
| Menjawab "ya" atau "tidak" | 0 |
| Mencatat, dan kipas yang mengikuti aturan suhu | 0 |

Di pengujian kami, satu tugas rata-rata memakai sekitar 4.100 token, belum termasuk panggilan yang mengenali kalimatnya. Tiap langkah juga mengurangi jatah harian, yang bawaannya 50. Harga token bisa berubah, jadi lihat [halaman harga DeepSeek](https://api-docs.deepseek.com/quick_start/pricing).

[Bedah kode servernya](kode-server.md){ .tombol }
