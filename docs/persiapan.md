# Yang disiapkan

Barangnya **sama persis dengan episode 8**. Tidak ada yang perlu dibeli lagi.

| Barang | Keterangan |
|---|---|
| Papan relay ESP32-C6 | relay di pin 19 dan tombol BOOT di pin 9 |
| Sensor DHT11 | modul dengan 3 kaki, datanya di pin 6 |
| 3 kabel jumper | siapkan cadangan. [Ini alasannya](kabel.md) |
| Multimeter | untuk mengetes kabel. Yang murah pun cukup |
| Kabel USB data | kabel yang cuma untuk mengisi daya tidak bisa dipakai |
| Akun Telegram dan akun Google | gratis. Google Sheets sudah termasuk di akun Google |
| Kunci DeepSeek dan sedikit saldo | kalau belum punya, ikuti [langkah 2 di episode 1](https://hendrieepis.github.io/esp32-remote-kalimat/langkah/#2-buat-kunci-deepseek) |
| VS Code dan PlatformIO | kalau belum ada, ikuti [langkah 0 di episode 1](https://hendrieepis.github.io/esp32-remote-kalimat/langkah/#0-pasang-alatnya-sekali-saja) |
| Wi-Fi 2,4 GHz | untuk mengirim catatan. Boleh putus-putus, catatannya menyusul |

Tipe ESP32 lain juga bisa, tapi `PIN_RELAY`, `PIN_TOMBOL`, `PIN_SENSOR`, dan isi `platformio.ini` harus disesuaikan.

## Pilih jalan kalian

| Keadaan kalian | Mulai dari |
|---|---|
| Baru mulai di episode ini | [langkah 1](langkah.md#1-ambil-programnya), kerjakan semuanya |
| Alat episode 8 sudah jalan | [jalan pintas](langkah.md#jalan-pintas-dari-episode-8) |

## Istilah yang akan muncul

| Istilah | Artinya di sini |
|---|---|
| **Server** | program kecil di Google yang memegang rahasia dan menulis ke buku |
| **Kartu** | kode panjang yang dibawa alat, supaya server tahu itu alat kalian |
| **Apps Script** | tempat program server itu ditulis, di script.google.com |
| **Aturan suhu** | dua angka: mulai berapa kipas menyala, dan di berapa dia mati |
| **AI agent** | AI yang bekerja bertahap: memilih langkah, membaca hasilnya, lalu memilih lagi |
| **Alat AI** | pekerjaan yang boleh diminta AI, misalnya `baca_buku`. Jumlahnya enam |
| **Laporan** | hasil satu langkah, dibaca AI sebelum memilih langkah berikutnya |
| **Tugas** | satu pesan yang berisi beberapa pekerjaan, atau yang ada syaratnya |
| **Usulan** | aturan baru yang belum berlaku sebelum kalian menjawab "ya" |

!!! warning "Hati-hati"

    - **Jangan dipakai untuk kompor atau pemanas.** Sensornya bisa salah baca, AI bisa salah paham.
    - **Cabut USB sebelum memasang atau melepas kabel sensor.**
    - **Kipas listrik PLN?** Jangan menyentuh papannya waktu tersambung. Untuk belajar, pakai kipas USB.
    - **Buku catatannya bercerita tentang kebiasaan kalian**, misalnya jam berapa kamar mulai dipakai. Jangan asal membagikan link-nya.

[Lanjut ke langkah demi langkah](langkah.md){ .tombol }
