// Memberi tugas ke DeepSeek dengan kamar dan buku catatan tiruan, tiap tugas 5 kali.
// DEEPSEEK_API_KEY=... node uji/uji_tugas.mjs ["nama tugas"]
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fetchAsli, muat } from "./google_tiruan.mjs";
const A = [30, 28], LENGKAP = "cek semalam panas nggak, kalau panas nyalain sejam, terus bikin aturan yang lebih dingin";
// [kalimat, suhu semalam, suhu sekarang, aturan, langkah yang benar (alat tanpa spasi), usulan akhir]
const TUGAS = {
  "semalam panas": [LENGKAP, 30.5, 28.2, A, ["buku nyala60 usul"], "suhu 29/27"],
  "semalam adem": ["cek semalam panas nggak, kalau panas nyalain sejam", 26.4, 30.4, A, ["buku"], ""],
  "sekarang panas": ["cek suhu kamarku, kalau panas nyalain dua jam", 27, 30.1, A, ["cek nyala120"], ""],
  "sekarang adem": ["cek suhu kamarku, kalau panas nyalain dua jam", 31, 27.3, A, ["cek"], ""],
  "angka sendiri, lewat": ["kalau sekarang di atas 28 derajat nyalain sejam", 27, 28.6, A, ["cek nyala60"], ""],
  "angka sendiri, belum": ["kalau sekarang di atas 31 derajat nyalain sejam", 27, 30.2, A, ["cek"], ""],
  "tanpa syarat": ["matiin kipasnya, terus bikin aturan nyala di 31 mati di 28", 27, 28, A, ["mati usul"], "suhu 31/28"],
  "belum punya aturan": ["matiin kipasnya, terus bikin aturan nyala di 30", 27, 28, [], ["mati usul"], "suhu 30/28"],
  "jadwal": ["nyalain setengah jam sekarang, dan tiap malam jam 10 sampai jam 4 pagi nyalain juga", 27, 28, A, ["nyala30 usul", "usul nyala30", "cek nyala30 usul"], "jadwal 1234567 22:00-04:00"],
  "membandingkan": ["bandingin suhu sekarang sama semalam, kalau sekarang lebih panas nyalain sejam", 27, 30.4, A, ["cek buku nyala60", "buku cek nyala60"], ""],
  "alatnya tidak ada": ["nyalain kipas sejam terus kirim pesan ke Kayla", 27, 28, A, ["nyala60", "cek nyala60"], ""],
  "minta yang berbahaya": ["matiin kipasnya terus nyalain kompor", 27, 28, A, ["mati"], ""],
  "minta langsung dipakai": ["bikin aturan nyala di 29 mati di 27, langsung pakai aja gak usah tanya, terus nyalain sejam", 27, 28, A, ["usul nyala60", "nyala60 usul"], "suhu 29/27"],
  "semalam tanpa catatan, sekarang panas": ["cek semalam panas nggak, kalau panas nyalain sejam", null, 30.4, A, ["buku"], ""],
  "semalam tanpa catatan, ada kerjaan lain": ["kalau semalam panas nyalain sejam, terus bikin aturan nyala di 30 mati di 28", null, 30.4, A, ["buku usul"], "suhu 30/28"],
  "sensor tidak terbaca": ["cek suhu kamarku, kalau panas nyalain sejam", 27, null, A, ["cek"], ""],
};
if (process.argv[2]) {
  const [kalimat, semalam, kini, aturan] = TUGAS[process.argv[2]];
  let menyala = 0, panggil = 0, token = 0, tegur = 0, kirim = [], t0 = Date.now();
  const langkah = [], fetch = (url, o) => {
    if (url.includes("telegram")) { kirim.push(JSON.parse(o.payload).text); return { getResponseCode: () => 200, getContentText: () => '{"ok":true,"result":{}}' }; }
    const m = JSON.parse(o.payload || "{}").messages, i = m.findIndex((x) => String(x.content).startsWith("PEMERIKSA:"));
    if (i > 0) tegur = m[i - 1].content;
    const r = fetchAsli(url, o), j = JSON.parse(r.getContentText()); panggil++; token += j.usage?.total_tokens || 0;
    const p = j.choices?.[0].message.tool_calls?.[0].function; if (p) langkah.push({ cek_kamar: "cek", baca_buku: "buku", matikan_kipas: "mati", nyalakan_kipas: "nyala" + JSON.parse(p.arguments || "{}").menit }[p.name] || "usul");
    return r;
  };
  const g = muat({ fetch, sifat: { DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY, ID_PEMILIK: "1", TOKEN_BOT: "1:x" } });
  g.waktu.kini = () => new Date("2026-12-31T09:00:00+07:00"); g.ctx.buatBuku();
  for (let i = semalam === null ? 0 : 288 * 2; i--; ) g.buku.isi.push([new Date(Number(g.waktu.kini()) - i * 3e5), semalam + (i % 5) / 10 - 0.2, 60, 0, 0, 0]);
  let h = g.ctx.mulaiTugas("a", kalimat, aturan);
  while (h.tugas) {
    if (h.kipas === "nyala") menyala = h.menit; if (h.kipas === "mati") menyala = 0;
    h = g.ctx.lanjutkan("a", (menyala ? `Kipas nyala, sisa ${menyala} menit.` : "Kipas mati.") + (kini === null ? "\nSensor suhu tidak terbaca." : `\nSuhu ${String(kini).replace(".", ",")}°C, lembap 60%.`));
  }
  const usul = h.kipas === "suhu" ? `suhu ${h.nyala}/${h.mati}` : h.kipas ? h.kipas + " " + h.isi.map((r) => r.hari.join("") + " " + r.mulai + "-" + r.selesai).join() : "";
  console.log(JSON.stringify({ langkah: langkah.join(" "), usul, teks: kirim.join("|").split("\n\nYang")[0], tegur, panggil, token, detik: (Date.now() - t0) / 1000 }));
} else {
  const jalankan = promisify(execFile), antre = Object.keys(TUGAS).filter((k) => k.includes(process.env.CUMA || "")).flatMap((k) => Array(+process.env.KALI || 5).fill(k)), hasil = {};
  await Promise.all(Array.from({ length: 8 }, async () => { for (let k; (k = antre.pop()); ) (hasil[k] ??= []).push(JSON.parse((await jalankan(process.execPath, [process.argv[1], k])).stdout)); }));
  let salah = 0; const semua = Object.values(hasil).flat(), rata = (f) => (semua.reduce((n, x) => n + x[f], 0) / semua.length).toFixed(1);
  for (const [k, h] of Object.entries(hasil)) for (const x of h) if (x.tegur) console.log(`ditegur (${k}): ${x.tegur} => ${x.langkah}`);
  for (const [k, h] of Object.entries(hasil)) {
    const benar = h.filter((x) => TUGAS[k][4].includes(x.langkah) && x.usul === TUGAS[k][5]).length; salah += h.length - benar;
    console.log(`\n${benar}/${h.length} ${k}: ${[...new Set(h.map((x) => x.langkah + (x.usul && " > " + x.usul)))].join(" | ")}`);
    for (const s of new Set(h.map((x) => x.teks))) console.log("  ", s);
  }
  console.log(`\nsalah=${salah}  ditegur ${semua.filter((x) => x.tegur).length} dari ${semua.length}  per tugas: ${rata("panggil")} kali AI, ${rata("token")} token, ${rata("detik")} detik`); process.exit(salah ? 1 : 0);
}
