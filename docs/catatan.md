# Catatan

## Yang masih harus dijaga

- **AI tetap bisa keliru** memilih langkah. Pagarnya membatasi akibatnya, bukan membuatnya selalu benar.
- **Pemeriksa ceritanya tidak sempurna.** Lihat daftar "Yang kukerjakan".
- **Belum bisa menunggu.** "Sejam lagi cek" belum bisa.
- **Satu tugas dalam satu waktu.** Pesan baru dibaca setelah tugasnya selesai.
- **Lebih banyak memakai token** daripada kalimat biasa.
- **DHT11 bisa meleset sekitar 2 derajat.** Syarat yang selisihnya tipis bisa meleset juga.
- **Menyalakan dan mematikan kipas tidak ditanyakan dulu.** Karena itu, jangan mengganti kipasnya dengan kompor atau pemanas.
- **Proyek Apps Script dan bukunya jangan dibagikan.** Yang bisa mengedit proyeknya bisa membaca kunci dan tokennya.

## Sudah dicoba?

| Yang dicoba | Hasilnya |
|---|---|
| Tiga tugas di alat, server Google, dan Telegram asli | selesai semua, aturan barunya dipakai setelah "ya" |
| "Kalau semalam panas" tanpa catatan, di alat asli setelah diperbaiki | kipas tidak dinyalakan, pekerjaan berikutnya tetap dikerjakan |
| Syarat terpenuhi, syarat tidak terpenuhi, dan sensor tidak terbaca | berhasil di papan, dengan suhu, server, dan Telegram tiruan |
| Laporan yang sengaja dibuang | berhasil di papan, tugasnya dihentikan dan tidak diulang |
| 16 tugas ke AI asli dengan kamar dan buku tiruan, masing-masing 10 kali | benar semua di pengujian terakhir, 5 dari 160 perlu ditegur. AI tetap bisa salah |
| 83 kalimat ke AI asli, masing-masing 5 kali | benar semua di pengujian terakhir |
| "Kalau semalam panas" dengan catatan asli yang memang panas | belum dicatat |
| Lama satu tugas di server Google asli | belum diukur |
| Tantangan 2 dan 3 | diuji di laptop ke AI asli, belum di server Google asli |

## Rujukan

- [Tool calls di DeepSeek](https://api-docs.deepseek.com/guides/tool_calls)
- [CacheService di Apps Script](https://developers.google.com/apps-script/reference/cache/cache-service)
- [RelayAman](https://github.com/hendrieepis/RelayAman)
- [Dokumentasi DeepSeek](https://api-docs.deepseek.com/)

Videonya: [episode 10 seri ESP32 + AI](https://youtu.be/r28LMGd5WZ8). Ini lanjutan dari [episode 9, kipas yang memberi saran](https://hendrieepis.github.io/esp32-kipas-saran/).
