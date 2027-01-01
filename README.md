# Kipas jadi AI agent: ESP32-C6 + Telegram + DeepSeek

![Pak RT menyuruh, peronda mengerjakan lalu melapor](docs/gambar/ronda.png)

> cek semalam panas nggak, kalau panas nyalain sejam, terus bikin aturan yang lebih dingin

Satu kalimat, tiga pekerjaan. AI memilih **satu langkah**, ESP32 atau server mengerjakannya, laporannya dibaca, baru dia memilih langkah berikutnya. Aturan baru tetap menunggu **"ya"** dari kalian.

**Tutorial lengkap: https://hendrieepis.github.io/esp32-kipas-agent/**

![Blok diagram cara kerja](docs/gambar/alur.svg)

## Cara singkat

1. **Sudah punya [episode 9](https://github.com/hendrieepis/esp32-kipas-saran)?** Kabel dan bukunya tetap. Salin `include/secrets.h` yang lama, upload program ini, ganti isi `Code.gs` dengan `server/Kode.gs`, lalu terbitkan **New version**. [Rinciannya](https://hendrieepis.github.io/esp32-kipas-agent/langkah/#jalan-pintas-dari-episode-9).
2. **Baru mulai di sini?** Ikuti [langkah demi langkah](https://hendrieepis.github.io/esp32-kipas-agent/langkah/).

AI bisa keliru. Lihat daftar "Yang kukerjakan" di akhir pesannya: itu ditulis program, bukan AI.

**Jangan dipakai untuk kompor atau pemanas.**

## Uji di laptop

```bash
node uji/uji_server.mjs                              # tanpa internet, tanpa kunci
DEEPSEEK_API_KEY=... node uji/uji_kalimat.mjs        # tiap kalimat 5 kali
DEEPSEEK_API_KEY=... node uji/uji_tugas.mjs          # tugas bertahap, kamar dan buku tiruan
```

Video: [episode 10 seri ESP32 + AI](https://youtu.be/r28LMGd5WZ8). Lanjutan dari [esp32-kipas-saran](https://github.com/hendrieepis/esp32-kipas-saran). Lisensi: [MIT](LICENSE).
