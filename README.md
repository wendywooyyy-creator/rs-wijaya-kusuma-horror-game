# RS Wijaya Kusuma — Horror Indonesia

[![make.fun](https://make.fun/badge/best-horror-game-20261220-1600.svg)](https://make.fun/bounty/best-horror-game-20261220-1600)
[![rank](https://make.fun/badge/best-horror-game-20261220-1600/wendywooyyy-creator/rs-wijaya-kusuma-horror-game/rank.svg)](https://make.fun/bounty/best-horror-game-20261220-1600/leaderboard)
[![reward](https://make.fun/badge/best-horror-game-20261220-1600/wendywooyyy-creator/rs-wijaya-kusuma-horror-game/reward.svg)](https://make.fun/bounty/best-horror-game-20261220-1600)

Game horror first-person satu berkas untuk bounty make.fun:
https://make.fun/bounty/best-horror-game-20261220-1600

## Cerita

Rumah sakit ini ditutup tahun 1998, setelah malam ketika Ruang 204 tidak
pernah menjawab panggilan perawat. Kamu terbangun di lobi dengan senter
redup. Tiga kunci terkunci di tiga sayap gedung — Ruang Melati di barat
laut, IGD di timur laut, dan Ruang 204 di tenggara — dan sesuatu masih
melompat di koridor, sementara tawa perempuan menggantung di
langit-langit. Ambil ketiga kunci itu, lalu lari ke pintu **KELUAR**
merah di ujung utara koridor tengah. Jangan biarkan mereka menyentuhmu.

## Isi game

- **Dunia**: labirin rumah sakit dua sayap dengan koridor L/T/zig-zag,
  jalan buntu, dan loop pintas. 14 ruang bernama — Lobi, Ruang Melati,
  Apotek, Ruang Perawat, Ruang Rontgen, Rawat Inap, Toilet, Gudang,
  Kamar Mayat, IGD, Ruang Operasi, Ruang Isolasi, Ruang 204, dan Ruang
  Arsip — masing-masing dengan papan nama di dinding dekat pintunya.
- **Pintu** setiap ruang bisa dibuka dan ditutup (E), berayun dengan
  engsel, dan tabrakannya berubah mengikuti ayunan.
- **Properti prosedural**: ranjang pasien, brankar, kursi roda, lemari
  dan rak obat/arsip, meja perawat, tiang infus, meja operasi, meja
  mayat, tirai, dan reruntuhan yang menutup beberapa ruas koridor.
- **Pocong**: sprite fotorealistik original, muncul mendadak di depan,
  samping, atau belakang pemain, melompat-lompat cepat mengejar dengan
  pencarian jalur BFS, kadang melompat menyamping atau ke belakang
  pemain. Pintu tertutup menahannya — ia menggedor pintu beberapa detik
  (pintu bergetar, suara gedoran) lalu menghilang untuk menyergap lagi.
  Sentuhannya mengurangi 35 nyawa.
- **Kuntilanak**: sprite fotorealistik original, terbang melintasi
  koridor, mengintai melayang di atas, menukik menyerang, dan kadang
  muncul tepat di depan wajah sambil tertawa (jumpscare, layar
  bergetar). Serangannya mengurangi 20 nyawa dan menguras baterai
  senter.
- **Eskalasi**: kedua hantu makin agresif setiap kunci terkumpul.
  Aliran kejadian berbenih deterministik mengatur jeda tenang, suara
  samar, bayangan melintas, bisikan, dan jumpscare.
- **Pemain**: nyawa 100, baterai senter yang terkuras dan berkedip saat
  sekarat, stamina lari, 5 kotak P3K (+40 nyawa), pemulihan nyawa
  perlahan bila hantu jauh, 2 detik kebal setelah terkena serangan.
- **Visual**: WebGL2 mentah satu berkas, tekstur canvas prosedural
  (ubin kotor, cat mengelupas, noda, lantai retak), kabut gelap,
  senter spotlight per-fragment mengikuti arah kamera dengan flicker,
  lampu ruangan berkedip, vignette, butiran film, dan vignette merah
  saat nyawa rendah.
- **Audio**: seluruhnya sintesis WebAudio — drone rendah, disonansi
  lambat, piano/gong jarang, angin, langkah ubin basah, tetes air,
  engsel dan gedoran pintu, dengung lampu, detak jantung saat hantu
  dekat, geraman dan lompatan pocong, tawa formant kuntilanak, bisikan,
  dan swoop. Posisi hantu memakai PannerNode HRTF. Musik mulai saat
  tombol MASUK diklik; M untuk bisu.
- **Tanpa jaringan**: tidak ada CDN, font eksternal, atau library.
  Semua kode, tekstur, dan suara dibuat di dalam berkas itu sendiri.

## Kontrol

| Tombol | Fungsi |
| --- | --- |
| W A S D | Bergerak |
| Mouse | Menoleh (pointer lock; seret sebagai cadangan) |
| Shift | Lari (stamina terbatas) |
| E | Buka/tutup pintu, ambil kunci, pakai P3K, buka pintu KELUAR |
| F | Senter nyala/mati |
| P / Esc | Jeda |
| M | Bisu |
| R | Mulai ulang |

HUD menampilkan bar nyawa, baterai, dan stamina; ikon kunci 0/3;
teks objektif; prompt interaksi; crosshair; dan kompas penunjuk arah
objektif.

## Struktur

```
game/index.html   Seluruh game: WebGL2, tekstur, audio, AI hantu (satu berkas)
main.ts           Pengemasan deterministik + dossier.json untuk make.fun
screenshots/      Empat tangkapan layar pementasan (?shot=pocong/kunti/key/exit)
vendor/           Pembangun dossier resmi make.fun
LICENSE           Lisensi MIT
```

Mode pementasan screenshot deterministik tersedia lewat query
`?shot=pocong`, `?shot=kunti`, `?shot=key`, dan `?shot=exit`: langsung
masuk mode bermain dengan HUD tampil, senter menyala penuh, dan kamera
diposisikan pada adegan itu.

## Lisensi

MIT — lihat berkas `LICENSE`. Sprite pocong dan kuntilanak adalah
karya original yang dibuat untuk entri ini.


## Perbaikan 21 Des — cahaya adalah risiko
- Senter tiga tingkat (F): terang menarik hantu lebih cepat, redup samar, mati menyembunyikan pemain tetapi kewarasan turun.
- Hantu adaptif belajar kebiasaan pemain (pelari, penyuka terang, penyembunyi, pembanting pintu) dan HUD menampilkan yang mereka pelajari.
- HUD vital: detak jantung BPM, meter suara, status keterlihatan senter, kewarasan, baterai, stamina, nyawa, kunci.
