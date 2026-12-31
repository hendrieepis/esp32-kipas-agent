# Satu kalimat, kipasku kerjakan semuanya

![Pak RT menyuruh, peronda mengerjakan lalu melapor](gambar/ronda.png)

Sampai [episode 8](https://hendrieepis.github.io/esp32-kipas-saran/), satu pesan cuma jadi satu tindakan. Di sini satu pesan boleh berisi beberapa pekerjaan, bahkan yang ada syaratnya:

> **Kalian:** cek semalam panas nggak, kalau panas nyalain sejam, terus bikin aturan yang lebih dingin
>
> **Bot:** Semalam panas, rata-ratanya 30,5°C dengan puncak 30,7°C, jadi kipasnya sudah aku nyalakan 60 menit. Aku juga usulkan aturan baru: nyala di 29°C dan mati di 27°C, tapi itu belum berlaku dan nanti kamu yang putuskan.
>
> Yang kukerjakan:<br>
> 1\. Membaca buku, Rabu jam 18.00 sampai Kamis jam 06.00<br>
> 2\. Menyalakan kipas 1 jam<br>
> 3\. Menyiapkan usulan aturan suhu
>
> **Bot:** Aturannya begini?<br>
> \- Nyala mulai 29°C<br>
> \- Mati di 27°C<br>
> Balas ya atau tidak.

Contoh itu dari pengujian di papan dengan **suhu dan buku tiruan**. AI-nya asli.

## Idenya: Pak RT dan peronda

Pak RT menerima permintaan warga. Dia tidak menyuruh semuanya sekaligus. "Tolong buka buku ronda." Laporannya datang: panas, Pak. Baru dia menyuruh lagi: "Kalau begitu, nyalakan kipasnya."

Satu perintah, satu laporan, baru perintah berikutnya. AI yang bekerja seperti ini disebut **AI agent**.

| Tugas | Dikerjakan |
|---|---|
| Memilih langkah berikutnya | AI |
| Memeriksa permintaannya masuk akal atau tidak | program di server |
| Menggerakkan kipas dan membaca suhu | ESP32 |
| Menulis daftar yang sungguh dikerjakan | program di server |
| Memutuskan aturan baru dipakai atau tidak | **kalian** |

![Blok diagram: AI memilih langkah, program memeriksa, alat mengerjakan, laporannya kembali ke AI](gambar/alur.svg)

## Yang akan kalian pelajari

- membuat AI memakai alat (*function calling*) dan membaca hasilnya,
- memberi rem: batas langkah, batas jatah, dan alat yang memang tidak diberikan,
- mengetahui waktu AI bilang [sudah, padahal belum](cara-kerja.md#sudah-padahal-belum),
- menghentikan tugas dengan aman kalau laporannya hilang.

!!! note "Kapan tidak perlu?"

    Untuk "gerah" atau "matiin", tetap pakai kalimat biasa. Cukup sekali memanggil AI. Satu tugas bisa 3 sampai 5 kali.

[Mulai dari yang disiapkan](persiapan.md){ .tombol }
