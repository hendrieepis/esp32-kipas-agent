# Kalau ada masalah

Buka **Monitor** di PlatformIO dulu. Hampir semua jawabannya ada di sana.

## Tugasnya

| Yang terjadi | Artinya, dan yang dilakukan |
|---|---|
| "Tugasnya terputus di tengah jalan, jadi tidak kulanjutkan." | laporan dari alat tidak sampai. Lihat daftarnya, lalu suruh lagi yang belum. **Selalu** begini? Program alatnya masih yang lama, jadi upload yang baru |
| Cerita dan daftar "Yang kukerjakan" berbeda | percayai daftarnya. Itu ditulis program |
| "Tugasnya selesai." tanpa cerita | cerita AI ditolak pemeriksa. Daftarnya tetap benar |
| "Langkahnya sudah 6, jadi aku berhenti di sini." | pekerjaannya terlalu banyak. Pecah jadi dua pesan |
| "Jatah hari ini habis, jadi aku berhenti di sini." | tiap langkah mengurangi jatah. Naikkan `JATAH_HARIAN`, atau tunggu besok |
| "AI tidak menjawab, jadi aku berhenti di sini." | layanan AI sedang sibuk, atau saldonya habis. Langkah yang sudah dikerjakan tetap ada di daftar |
| Cuma satu pekerjaan yang dikerjakan, tanpa daftar | kalimatnya tidak dikenali sebagai tugas, atau servernya masih versi lama. [Terbitkan New version](langkah.md#terbitkan-new-version) |
| "Kalau semalam panas" selalu dilewati | bukunya belum punya catatan untuk waktu itu |
| Pesan baru lama dijawab | tugas sebelumnya belum selesai. Pesan baru dibaca setelahnya |
| "sejam lagi cek" tidak bisa | memang belum bisa menunggu |

Masalah saran? Lihat [episode 8](https://hendrieepis.github.io/esp32-kipas-saran/masalah/#sarannya).

## Bukunya

| Yang terjadi | Yang dilakukan |
|---|---|
| `buatBuku` tidak ada di daftar fungsi | tekan `Ctrl+S`, tunggu "Unsaved changes" hilang, lalu muat ulang halamannya dengan `F5` |
| Tidak ada baris sama sekali | jalankan `buatBuku`, lalu [terbitkan New version](langkah.md#terbitkan-new-version). Tunggu 5 menit lebih |
| Baris cuma muncul kadang-kadang | lihat monitor. Ada `Interrupt wdt timeout`? Programnya masih memakai library sensor yang lama. Upload yang terbaru |
| Barisnya ada, suhunya kosong | sensornya tidak terbaca. [Tes kabelnya dulu](kabel.md) |
| Jamnya salah beberapa jam | `ZONA` di `Kode.gs` tidak sesuai. Buku yang sudah jadi: buka **File**, **Settings**, lalu ganti **Time zone** |
| Muncul banyak baris sekaligus | wajar, itu catatan yang ditahan waktu internet mati |
| Ada jam yang bolong | listrik alatnya mati, atau internet mati lebih dari sehari |
| Suhunya sama terus | bisa jadi memang begitu. Jepit sensornya dengan jari, lalu tanya suhunya lewat bot |
| Bukunya telanjur dihapus | di **Script Properties**, hapus baris `BUKU`, lalu jalankan `buatBuku` lagi |
| Judul kolomnya berubah | tidak apa-apa, tulis lagi. Yang dibaca server isinya, bukan judulnya |

**Jangan mengubah urutan kolom atau menambah lembar di depan.** Server menulis ke lembar pertama, enam kolom pertama.

Masalah cerita semalam? Lihat [episode 7](https://hendrieepis.github.io/esp32-buku-catatan/masalah/#ceritanya).

## Sensornya

| Yang terjadi | Yang dilakukan |
|---|---|
| "Sensor suhu tidak terbaca." | [tes kabelnya dulu](kabel.md), baru periksa yang lain |
| Modulnya panas waktu disentuh | cabut USB segera. VCC dan GND kemungkinan tertukar |
| Suhunya beda dengan termometer lain | DHT11 bisa meleset sekitar 2 derajat |

## Bot-nya diam saja

| Di monitor | Yang dilakukan |
|---|---|
| `Wi-Fi terputus.`, atau tidak ada tulisan Wi-Fi | cek `WIFI_NAMA` dan `WIFI_SANDI`. Harus Wi-Fi 2,4 GHz |
| `Server tidak menjawab` | cek internet, dan pastikan `SERVER_URL` berakhiran `/exec`. **Who has access** harus **Anyone** |
| `{"galat":"kartu"}` | `KARTU` harus yang terakhir dibuat, dan `NAMA_ALAT` di `secrets.h` harus sama dengan di `Kode.gs` |
| `{"galat":"pemilik"}` | `ID_PEMILIK` belum diisi |
| `{"galat":"server"}` | biasanya `TOKEN_BOT` salah, atau dua alat memakai satu bot |

Masalah aturan suhu? Lihat [episode 6](https://hendrieepis.github.io/esp32-kipas-suhu/masalah/). Voice note? [Episode 5](https://hendrieepis.github.io/esp32-voice-note/masalah/). Jadwal? [Episode 4](https://hendrieepis.github.io/esp32-jadwal-kalimat/masalah/). Kabel USB atau upload? [Episode 1](https://hendrieepis.github.io/esp32-remote-kalimat/masalah/).
