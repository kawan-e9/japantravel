const HERO_SLIDES = [
  {
    id:"emperor",
    jp:"令和九年一月二日 · 皇居一般参賀",
    kicker:"01 / SOROTAN UTAMA · 2 JAN 2027",
    title:"Kunjungan Umum Kaisar di Kawasan Istana",
    spec:"Resmi Kunaicho · Masuk Gerbang Utama Nijubashi 09.30-14.10 · Balkon Chowa-Den",
    desc:"Sambutan Tahun Baru resmi 2 Jan 2027. Pilihanmu: penampilan pertama pukul 10.10. Masuk Gerbang Utama Nijubashi mulai 09.30, ada pemeriksaan tas, East Gardens tutup hari itu. Batal hanya bila salju lebat/cuaca buruk.",
    btnText:"Buka Hari 07 (2 Jan)",
    btnAct:"day", btnVal:"7",
    secText:"Sumber Resmi Kunaicho",
    secUrl:"https://www.kunaicho.go.jp/en/visit/greeting/sanga01.html"
  },
  {
    id:"hotel",
    jp:"古河東山田 · 9h浜松町 · 成田美湯",
    kicker:"02 / AKOMODASI TERBARU · 27 DES - 5 JAN",
    title:"Koga (27-31 Des) · 9h Hamamatsucho (1-4 Jan)",
    spec:"27-31 Des Rumah Kawan Koga (dijemput di Stasiun Koga) · 31 Des Rumah Teman Tokyo · 1-4 Jan 9h Hamamatsucho (#1801710619) · 4-5 Jan ART HOTEL Narita",
    desc:"Menginap di Higashiyamata, Koga (Ibaraki) sampai pagi 31 Des; antar-jemput mobil kawan di Stasiun Koga. Malam 31 Des di rumah teman pusat Tokyo, lanjut 9h Hamamatsucho (1-4 Jan) & ART HOTEL Narita (4-5 Jan).",
    btnText:"Buka Hari 04-05",
    btnAct:"day", btnVal:"4",
    secText:"Kartu Hotel JP",
    secSos:"hotel"
  },
  {
    id:"market",
    jp:"豊洲市場・築地場外 · 年末年始案内",
    kicker:"03 / KALENDER LIBUR & PASAR · 30 DES",
    title:"Toyosu & Tsukiji Maju ke 30 Desember",
    spec:"Prioritas Sebelum Libur · Senkyaku Banrai · Museum Sekiyado Tutup 28 Des-4 Jan",
    desc:"Banyak toko Tsukiji libur hingga awal Januari. Shinjuku Gyoen tutup 29 Des-3 Jan & Senin 4 Jan; Museum Edo-Tokyo diumumkan buka 4 Jan.",
    btnText:"Buka Hari 04 (30 Des)",
    btnAct:"day", btnVal:"4",
    secText:"Lihat Plan B",
    secSub:"planb"
  },
  {
    id:"budget",
    jp:"旅費予算管理 · KRW 957,650",
    kicker:"04 / ANGGARAN · DI LUAR PESAWAT + HOTEL",
    title:"Total Disiapkan KRW 957,650",
    spec:"Batas KRW 1.000.000 · Harian ¥64,650 (KRW 581,850 @9.0) · Cadangan KRW 170.000",
    desc:"Sudah termasuk bus Daeso-Incheon PP, eSIM, asuransi, kebutuhan kecil/loker/kairo, duty-free/oleh-oleh, dana darurat KRW 120.000, dan buffer kurs KRW 50.000.",
    btnText:"Buka Anggaran",
    btnAct:"tab", btnVal:"page-budget",
    secText:"Saldo Suica",
    secTab:"page-budget"
  },
  {
    id:"buffet-solo",
    jp:"一人食べ放題 · 東京",
    kicker:"05 / REKOMENDASI BUFFET SOLO · TANPA MINIMAL 2 ORANG",
    title:"Buffet Murah 1 Orang: Shinbashi-ya / Namaste / Shabu-Yo",
    spec:"Shinbashi-ya set sapi ¥1.380 + buffet · Namaste Ueno ¥1.190-1.300 · Shabu-Yo Ginza mulai ¥1.539 · Tajimaya Asakusa set sapi ¥1.950",
    desc:"Semua menerima tamu solo, cukup bilang hitori desu. Shinbashi-ya (Shimbashi, dekat Hamamatsucho) set sapi lada hitam ¥1.380 termasuk buffet 10+ macam 11.00-15.00, hindari shogayaki/tonkatsu babi dan cek isi buffet harian. Namaste Ueno buffet kari+naan+nasi akhir pekan, paling aman soal babi. Shabu-Yo Marronnier Gate Ginza 2 buka tarif libur 29 Des-3 Jan, cocok 2 Jan setelah Ippan Sanga, pesan sapi/ayam saja. Tajimaya Asakusa ROX pas 30 Des: set sapi ¥1.950, sayur/udon/nasi/kari/es krim sepuasnya 70 menit. Harga dicek 13 Des 2026, jam tahun baru Shinbashi-ya perlu dicek mendekati hari H.",
    btnText:"Buka Hari 07 (2 Jan)",
    btnAct:"day", btnVal:"7",
    secText:"Shabu-Yo Ginza",
    secUrl:"https://www.marronniergate.com/shop/index/338"
  },
  {
    id:"onsen-tenang",
    jp:"静かな温泉 · 庭の湯",
    kicker:"06 / REKOMENDASI ONSEN TENANG · TOKYO",
    title:"Toshimaen Niwa-no-Yu: Onsen Dewasa yang Hening",
    spec:"13 tahun ke atas · Taman Jepang 1.200 tsubo · 10.00-23.00 · Hari libur ¥3.300, tarif khusus tahun baru ¥3.400, night spa 18.00+ ¥2.400-2.500",
    desc:"Pilihan onsen paling tenang di dalam Tokyo: khusus 13 tahun ke atas, rotenburo menghadap taman Jepang, handuk dan pakaian santai sudah termasuk. Dari Hamamatsucho naik Oedo Line ke Toshimaen sekitar 40 menit. Periode 26 Des-3 Jan tarif khusus. Tato tidak diperbolehkan. Alternatif yang sudah ada di itinerary: Ichinoyu Koga 28 Des dan onsen ART HOTEL Narita 4 Jan.",
    btnText:"Buka Hari 06 (1 Jan)",
    btnAct:"day", btnVal:"6",
    secText:"Situs Resmi Niwa-no-Yu",
    secUrl:"https://www.seibu-leisure.co.jp/niwanoyu/information/index.html"
  },
  {
    id:"shinkansen-hakone",
    jp:"新幹線 · 箱根天山湯治郷",
    kicker:"07 / REKOMENDASI SHINKANSEN + ONSEN · HAKONE",
    title:"Tokyo-Odawara Shinkansen, Lanjut Tenzan Onsen Hakone",
    spec:"Kodama/Hikari 33-36 menit · Kursi bebas ¥3.280 sekali jalan · Odawara-Hakone Yumoto 15 menit ¥360 · Tenzan ¥1.450, 09.00-23.00",
    desc:"Cara paling berkesan mencoba shinkansen sekaligus onsen pegunungan yang tenang: Tokyo ke Odawara naik Kodama/Hikari (Nozomi tidak berhenti di Odawara), duduk sisi kanan arah barat untuk peluang melihat Gunung Fuji, lanjut kereta Hakone Tozan ke Hakone Yumoto lalu bus sekitar 10 menit ke Tenzan Tojigo, onsen sumber alami mengalir di lembah sungai yang hening, ¥1.450 tanpa reservasi. Tato tidak diperbolehkan, mesin tiket tunai. Sudah dijadikan rencana utama 3 Jan menggantikan Kamakura yang dibatalkan karena keramaian hatsumode; berangkat pagi dan kembali sore ke Hamamatsucho. Alternatif lebih jauh: Tokyo-Atami 35-47 menit, kursi bebas ¥3.740. Harga dicek 13 Des 2026.",
    btnText:"Buka Hari 08 (3 Jan)",
    btnAct:"day", btnVal:"8",
    secText:"Tenzan Tojigo",
    secUrl:"https://www.hakone.or.jp/373"
  }
];

const DAYS = [
  {
    d:1, dt:"27 Des 2026", w:"Minggu", ti:"Daeso to Koga", stay:"Koga, Ibaraki · Malam 1 dari 4 (Rumah Kawan)",
    tr:2500, fd:2500, at:0, krw:45000,
    focus:"Tiba di Koga dan dijemput kawan di stasiun, bukan mengejar atraksi setelah penerbangan.",
    slots:[
      { id:"d1_1", t:"07.00-08.40", n:"Bus Daeso → Incheon T1 (sudah dipesan)", b:"ok", bt:"Kursi 03 · 우등 · 경기고속", d:"Sudah dipesan dan dibayar ₩22.100: Daeso → Incheon T1, 27 Des 2026 pukul 07.00, kursi 03, kelas 우등, operator 경기고속, durasi perkiraan 1 jam 40 menit (tiba sekitar 08.40). Tiba di terminal lebih awal dan siapkan QR tiket di aplikasi pemesanan.", m:"https://www.google.com/maps/search/Daeso+Bus+Terminal+Eumseong" },
      { id:"d1_2", t:"09.00-14.15", n:"Buffer ICN T1: check-in dan duty-free", b:"ok", bt:"Plafon Belanja", d:"Bus 07.00 membuat buffer panjang sebelum ZE603 15.20; cek jam buka counter check-in Eastar Jet di e-ticket/aplikasi. Setelah urusan penerbangan selesai, beli 1 slop rokok dan ginseng stick. Gunakan batas belanja gabungan pada anggaran, bukan belanja tanpa plafon.", m:"https://www.google.com/maps/search/Incheon+International+Airport+Terminal+1" },
      { id:"d1_3", t:"15.20-17.45", n:"Eastar Jet ZE603 (ICN T1 -> NRT T3)", b:"ok", bt:"Sesuai E-Ticket", d:"Jam mengikuti dokumen perjalananmu. Cocokkan kembali terminal, jadwal, dan ketentuan bagasi dengan e-ticket terbaru.", m:"https://www.google.com/maps/search/Narita+Airport+Terminal+3" },
      { id:"d1_4", t:"17.45-19.15", n:"Narita: QR VJW, Welcome Suica & ATM Konbini (7 Langkah)", b:"ok", bt:"Isi Awal ~¥3.000", d:"Checklist mendarat anti-ribet: (1) Aktifkan eSIM/roaming sebelum mendarat; (2) Siapkan screenshot QR Visit Japan Web (Imigrasi & Bea Cukai) offline + naikkan kecerahan layar; (3) Ambil Welcome Suica di stasiun T2/3 (~¥3.000) tanpa beli pass wisata yang tidak terpakai; (4) Tarik tunai yen secukupnya di ATM 7-Eleven / FamilyMart bandara (hindari tukar uang besar di counter money changer); (5) One-bag langsung jalan tanpa jasa kirim bagasi Yamato.", m:"https://www.google.com/maps/search/Narita+Airport+Terminal+2+3+Station" },
      { id:"d1_5", t:"19.15-22.30", n:"Kereta Narita → Ueno → Koga, dijemput kawan", b:"ok", bt:"Jemputan di Stasiun Koga", d:"Rute kerja: Keisei Main Line (特急 tanpa biaya tambahan, ±¥1.052 IC, ±75-80 mnt) dari Narita T2/3 ke Keisei-Ueno, jalan kaki singkat ke JR Ueno, lalu JR Utsunomiya Line ke Koga (±¥1.221 IC, ±62 mnt). Total tarif ±¥2.273; alokasi transport ¥2.500. Kawan menjemput dengan mobil di Stasiun Koga menuju rumah di 1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang (〒306-0112 茨城県古河市東山田1815-506), jadi bus terakhir ke Higashiyamata tidak jadi masalah. Kabari kawan saat kereta berangkat dari Ueno; waktu ini alokasi, bukan jadwal kereta terpesan, cek jadwal akhir tahun di aplikasi rute.", m:"https://www.google.com/maps/dir/Narita+Airport+Terminal+2/Koga+Station,+Ibaraki" }
    ],
    move:"Narita T3 ke stasiun T2/3 dahulu. Keisei dan JR menerima Suica. Titik jemput: Stasiun Koga (古河駅), sepakati pintu keluar dan jam perkiraan tiba dengan kawan sebelum berangkat.",
    food:"Pilih lauk ayam, sapi, telur, atau ikan tanpa bahan babi. Malam dikoordinasikan di rumah kawan. Mirin/sake boleh; sertifikat halal bukan syarat.",
    planb:"Jika ZE603 terlambat, cek kereta Keisei/JR terakhir ke Koga sebelum meninggalkan bandara dan kabari kawan untuk menggeser jam jemput di Stasiun Koga. Bila kereta terakhir terlewat, taksi atau hotel darurat memakai dana cadangan."
  },
  {
    d:2, dt:"28 Des 2026", w:"Senin", ti:"Tone River, Sekiyado & hot spring", stay:"Koga, Ibaraki · Malam 2 dari 4 (Rumah Kawan)",
    tr:1000, fd:2500, at:1200, krw:42300,
    focus:"Hari lokal santai dari basecamp Koga: tepi Sungai Tone, eksterior Sekiyado, masak, lalu berendam.",
    slots:[
      { id:"d2_1", t:"08.00-09.00", n:"Sarapan dan cek rute lokal Koga", b:"ok", bt:"Basecamp Higashiyamata", d:"Berangkat dari rumah kawan (1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang). Hari ini lokal saja di sekitar Koga/Tone; antar-jemput mobil kawan dipakai bila perlu ke Stasiun Koga.", m:"https://www.google.com/maps/search/1815-506+Higashiyamata,+Koga,+Ibaraki+306-0112,+Japan" },
      { id:"d2_2", t:"09.00-11.30", n:"Sungai Tone dan eksterior Sekiyado Castle", b:"red", bt:"Museum Tutup 28 Des-4 Jan", d:"Foto eksterior Sekiyado Castle (Noda, seberang Sungai Tone dari Koga) dan tepi sungai dari jalur publik. Museum di dalamnya tutup Senin dan akhir tahun 28 Des-4 Jan, jadi jangan berharap masuk; bila kawan tidak bisa mengantar, ganti jalan santai lokal Higashiyamata/Koga saja.", m:"https://www.google.com/maps/search/Sekiyado+Castle+Museum+Noda" },
      { id:"d2_3", t:"12.00-14.00", n:"Masak sambal homemade & siapkan bekal", b:"ok", bt:"Dapur Kawan", d:"Belanja bahan lokal, masak bersama kawan, makan siang. Ayam, sapi, ikan, atau telur boleh; hindari daging, lemak, dan kaldu babi. Siapkan bekal untuk Nikko besok.", m:"https://www.google.com/maps/search/Supermarket+near+Higashiyamata+Koga" },
      { id:"d2_4", t:"15.00-18.00", n:"Ichinoyu Koga (sento/onsen lokal)", b:"warn", bt:"±¥900-1.000 · Cek Jam Akhir Tahun", d:"Berendam di Ichinoyu Koga (Sakama, Koga), super sento lokal dengan rotenburo dan sauna; tarif dewasa sekitar JPY 900-1.000 menurut sumber terakhir, cek tarif dan jam akhir tahun sebelum berangkat. Alokasi atraksi hari ini ¥1.200 termasuk handuk.", m:"https://www.google.com/maps/search/Ichinoyu+Koga+Sakama" },
      { id:"d2_5", t:"18.00-20.00", n:"Makan dan pulang santai", b:"ok", bt:"Cek Bahan Kuah", d:"Makan dari dapur kawan atau pilih ikan/ayam/sapi yang bahan babinya dapat diperiksa. Jangan menebak isi kuah hanya dari nama lauk.", m:"https://www.google.com/maps/search/Ichinoyu+Koga+Sakama" }
    ],
    move:"Anggaran lokal JPY 1.000 mengasumsikan antar-jemput mobil kawan di sekitar Koga/Stasiun Koga. Cadangan tanpa jemputan: bus JR Bus Kanto rute 51 Higashiyamata ↔ Stasiun Koga ¥570 sekali jalan, cek jadwal akhir tahun.",
    food:"Masak nasi, sambal, dan lauk ayam/ikan/sapi. Di onsen, periksa kaldu, lard, dan saus; hindari tonjiru atau babi. Mirin/sake boleh.",
    planb:"Jika hujan atau kawan tidak bisa mengantar, kurangi foto luar, perpanjang waktu memasak, dan istirahat di rumah; Ichinoyu bisa digeser/dilewati tanpa mengganggu hari Nikko besok."
  },
  {
    d:3, dt:"29 Des 2026", w:"Selasa", ti:"Nikko Toshogu day trip", stay:"Koga, Ibaraki · Malam 3 dari 4 (Rumah Kawan)",
    tr:3900, fd:2500, at:1600, krw:72000,
    focus:"Dari Koga ke Nikko itu dekat: Toshogu, Jembatan Shinkyo, dan pegunungan musim dingin, pulang sore ke Koga.",
    slots:[
      { id:"d3_1", t:"07.00-09.30", n:"Diantar ke Stasiun Koga, kereta ke Nikko", b:"warn", bt:"Jadwal Libur Akhir Tahun", d:"Diantar kawan ke Stasiun Koga. Pola normal: JR Utsunomiya Line Koga 07.30 → Utsunomiya 08.14, sambung JR Nikko Line 08.46 → Nikko 09.28 (±¥1.600 sekali jalan). Cek jadwal libur 29 Des di aplikasi rute dan sesuaikan jam antar.", m:"https://www.google.com/maps/dir/Koga+Station,+Ibaraki/Nikko+Station" },
      { id:"d3_2", t:"09.30-10.00", n:"Bus Stasiun Nikko ke area Toshogu (~¥350)", b:"warn", bt:"Pola Libur 29 Des", d:"Bus Tobu dari JR Nikko Station / Tobu Nikko Station ke halte Omotesando atau Shinkyo, ±7-10 menit, alokasi ¥350 sekali jalan. Cek jadwal liburan akhir tahun.", m:"https://www.google.com/maps/search/Nikko+Toshogu+bus+stop+Omotesando" },
      { id:"d3_3", t:"10.00-13.00", n:"Nikko Toshogu (Yomeimon, Nemuri-neko, Okumiya)", b:"ok", bt:"Buka 09.00-16.00 · ¥1.600", d:"Musim dingin Toshogu buka 09.00-16.00, penerimaan terakhir 15.30, tiket dewasa ¥1.600. Urutan santai: Omotemon → Yomeimon → Nemuri-neko → Okumiya (makam Tokugawa Ieyasu). Tangga Okumiya licin musim dingin, pakai sepatu grip.", m:"https://www.google.com/maps/search/Nikko+Toshogu" },
      { id:"d3_4", t:"13.00-15.00", n:"Makan siang yuba/soba & Jembatan Shinkyo", b:"ok", bt:"Cek Bahan Kuah", d:"Makan yuba (kulit tahu khas Nikko), soba, atau bekal dari Koga; periksa kaldu/lard babi. Lanjut foto Jembatan Shinkyo merah di atas Sungai Daiya, lalu jalan turun ke stasiun.", m:"https://www.google.com/maps/search/Shinkyo+Bridge+Nikko" },
      { id:"d3_5", t:"15.00-18.00", n:"Kembali ke Koga, dijemput di stasiun", b:"warn", bt:"Lindungi Kepulangan", d:"Pola normal Nikko 15.19 → Utsunomiya 16.01, lanjut JR Utsunomiya Line tiba Koga sekitar 17.00; atau Nikko 16.19 tiba Koga sekitar 17.50. Kabari kawan jam tiba untuk jemputan di Stasiun Koga. Cek jadwal libur akhir tahun.", m:"https://www.google.com/maps/dir/Nikko+Station/Koga+Station,+Ibaraki" }
    ],
    move:"Antar-jemput kawan di Stasiun Koga; kereta Koga ↔ Nikko ±¥3.200 PP plus bus Nikko ±¥700 PP, alokasi transport ¥3.900. Tiket Toshogu ¥1.600 di alokasi atraksi.",
    food:"Yuba, soba, atau bekal Koga. Periksa kaldu/lard babi; mirin/sake boleh. Bekal Koga jadi cadangan hemat.",
    planb:"Jika cuaca pegunungan buruk, batalkan Nikko dan jalankan hari lokal di Koga (belanja bahan, foto singkat, masak), atau geser ke Ashikaga Flower Park illumination + drone show 19.00 (29 Des termasuk malam spesial 24-30 Des, tiket malam ¥1.500). Menghemat sebagian besar plafon transport."
  },
  {
    d:4, dt:"30 Des 2026", w:"Rabu", ti:"Markets, Asakusa Walk & return to Koga", stay:"Koga, Ibaraki · Malam 4 dari 4 (Rumah Kawan)",
    tr:3800, fd:3500, at:0, krw:65700,
    focus:"Pasar Tokyo sebelum libur (tanpa bawa ransel besar), rute jalan Asakusa 8 titik, cek HP second Akihabara, lalu pulang ke Koga dan dijemput di stasiun.",
    slots:[
      { id:"d4_1", t:"06.45-09.00", n:"Koga -> Tokyo (day trip bawa daypack kecil)", b:"ok", bt:"Ransel di Koga · Diantar ke Stasiun", d:"Ransel utama tetap di rumah kawan di Higashiyamata, Koga. Diantar kawan ke Stasiun Koga, naik JR Utsunomiya/Ueno-Tokyo Line langsung ke Ueno/Tokyo (±62-74 menit, ±¥1.221 IC ke Ueno), lanjut Metro Ginza Line Ueno → Asakusa atau JR ke Akihabara/Toyosu sesuai urutan hari ini. Cek jadwal libur 30 Des.", m:"https://www.google.com/maps/dir/Koga+Station,+Ibaraki/Ueno+Station,+Tokyo" },
      { id:"d4_2", t:"10.30-12.00", n:"Toyosu Market / Senkyaku Banrai", b:"warn", bt:"Hari Dagang Terakhir", d:"30 Des buka sebagai hari dagang terakhir tahun ini, lalu tutup 31 Des-4 Jan. Targetkan koridor pengunjung pasar; dek lelang tuna tidak beroperasi 25 Des-5 Jan. Bila akses dibatasi, pilih Senkyaku Banrai (footbath lt. 8 gratis).", m:"https://www.google.com/maps/search/Toyosu+Senkyaku+Banrai" },
      { id:"d4_3", t:"12.30-13.30", n:"Tsukiji Outer Market", b:"warn", bt:"Hari Dagang Terakhir", d:"30 Des hari dagang terakhir sebelum tutup 31 Des-4 Jan; antisipasi sangat ramai. Makan seafood/ikan dan jelajahi lorong; jam tiap toko berbeda.", m:"https://www.google.com/maps/search/Tsukiji+Outer+Market+Tokyo" },
      { id:"d4_4", t:"14.30-15.45", n:"Asakusa Walk Bagian 1: Kaminarimon → Senso-ji → Denboin", b:"ok", bt:"Ginza Line Exit 1", d:"(1) Mulai Asakusa Station (Metro Ginza Line Exit 1) → (2) Kaminarimon Gate (3 mnt jalan) → (3) Nakamise Street (3 mnt) → (4) Senso-ji Temple (4 mnt) → (5) Asakusa Shrine (3 mnt, kuil Shinto tenang di sisi kanan) → (6) Denboin Street (5 mnt, lorong retro Edo).", m:"https://www.google.com/maps/search/Kaminarimon+Asakusa" },
      { id:"d4_4b", t:"15.45-16.45", n:"Asakusa Walk Bagian 2: Kappabashi Street → Sumida Park", b:"ok", bt:"Total ~4 km · 8 Titik", d:"(7) Kappabashi Street (15 mnt dari Denboin — sentra alat dapur, pisau chef Jepang, keramik & replika makanan) → (8) Sumida Park (15 mnt ke tepi Sungai Sumida untuk duduk santai dengan latar panorama Tokyo Skytree).", m:"https://www.google.com/maps/search/Sumida+Park+Asakusa" },
      { id:"d4_5", t:"17.00-18.45", n:"Akihabara (Electric Town Exit): Berburu HP Second & Makan", b:"warn", bt:"Iosis · Janpara · Sofmap", d:"Keluar JR Akihabara Electric Town Exit menuju Chuo-dori. Cek etalase Iosis, Janpara, atau Sofmap: wajib tertulis SIMフリー (SIM-Free), cek status jaringan ○ (Maru) dan hindari △/×, tes fisik/kamera (suara shutter Jepang permanen), dan bawa paspor asli untuk Tax-Free 10% (min. ¥5.000).", m:"https://www.google.com/maps/search/Iosis+Akihabara+Chuo+Dori" },
      { id:"d4_6", t:"19.00-21.00", n:"Kembali ke Koga (malam terakhir di Ibaraki)", b:"ok", bt:"Dijemput di Stasiun Koga", d:"Dari Akihabara naik JR Yamanote/Keihin-Tohoku ke Ueno, lanjut JR Utsunomiya Line ke Koga (±62 menit dari Ueno). Kabari kawan jam tiba untuk jemputan mobil di Stasiun Koga, jadi tidak terikat bus terakhir ke Higashiyamata. Siapkan barang karena besok pagi 31 Des pindah ke Tokyo.", m:"https://www.google.com/maps/dir/Akihabara+Station/Koga+Station,+Ibaraki" }
    ],
    move:"Pulang-pergi Koga ↔ Ueno/Tokyo naik JR Utsunomiya Line (±¥2.442 IC PP) plus metro Tokyo; alokasi transport ¥3.800. Antar-jemput kawan di Stasiun Koga pagi dan malam.",
    food:"Siang: ikan/seafood di Tsukiji (cek kaldu/lard). Malam: gyudon dasar (hindari butadon/tonjiru), Ayam-YA, atau Honolu di Asakusa.",
    planb:"Jika tiba Tokyo lebih siang, pilih satu: Toyosu/Senkyaku Banrai ATAU Tsukiji. Pertahankan rute jalan Asakusa dan sepakati jam jemput malam di Stasiun Koga dengan kawan."
  },
  {
    d:5, dt:"31 Des 2026", w:"Kamis", ti:"Koga -> Tokyo, bay & year-end bells", stay:"Rumah Teman · 2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang (1 Malam)",
    tr:2500, fd:3500, at:500, krw:58500,
    focus:"Berangkat pagi dari Koga (Ibaraki) bawa ransel ke rumah teman di Ōmorihonchō (Ota City), lalu ketemu teman & Zojo-ji.",
    slots:[
      { id:"d5_1", t:"07.30-10.00", n:"Berangkat dari Koga (Ibaraki) menuju Ōmorihonchō, Tokyo", b:"ok", bt:"Bawa Ransel Kabin · Diantar ke Stasiun", d:"Pamit dari rumah kawan (1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang) pagi 31 Des membawa seluruh barang, diantar kawan ke Stasiun Koga. Naik JR Utsunomiya/Ueno-Tokyo Line ke Tokyo/Shinagawa, lanjut JR Keihin-Tohoku Line ke Omori (area Ōmorihonchō, Ota City). Cek jadwal libur 31 Des; alokasi waktu longgar agar tiba sekitar 09.45-10.00.", m:"https://www.google.com/maps/dir/Koga+Station,+Ibaraki/Omori+Station,+Tokyo" },
      { id:"d5_2", t:"10.00-12.15", n:"Titip ransel di rumah teman (Ōmorihonchō) & ketemu teman", b:"warn", bt:"Koordinasi Titik Temu", d:"Simpan ransel di rumah teman (2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang) atau loker stasiun bila teman baru bisa bertemu siang/sore; sebelum ketemu teman bisa jalan santai singkat di sekitar Ueno (Park Exit) atau Omori.", m:"https://www.google.com/maps/search/2-chome-30+Omorihoncho,+Ota+City,+Tokyo+143-0011" },
      { id:"d5_3", t:"13.30-15.15", n:"Odaiba waterfront & Senja Teluk (Opsional)", b:"ok", bt:"Bisa Dilewati", d:"Via Shimbashi (Ginza Exit) lalu Yurikamome ke Daiba/Odaiba-kaihinkoen. Fokus tepi teluk, garis pantai, dan suasana senja kota sebelum bergeser ke area Tokyo Tower.", m:"https://www.google.com/maps/search/Odaiba+Marine+Park+Tokyo" },
      { id:"d5_4", t:"16.00-17.15", n:"Tokyo Tower: 6 Spot Foto & Koordinat (Area Publik)", b:"ok", bt:"6 Koordinat GPS", d:"Berburu angle Tokyo Tower dari area sekitar Shiba Park, Akabanebashi, Kamiyacho/Atago, & Zojo-ji (akses JR Hamamatsucho North Exit): (1) Shiba Park / Prince Park Tower (35.656226, 139.748226), (2) Trotoar malam dekat Akabanebashi / 7-Eleven (35.653083, 139.745201), (3) Tangga bawah tanah / Tokyo Tower Underground Parking Stairs di depan Tofuya Ukai (35.657059, 139.745761), (4) Gedung atap piramida Reiyukai Shakaden di dekat Kamiyacho (35.662218, 139.741905), (5) Sudut jalan / tikungan dekat Koshin-do / Shiba (35.6580261, 139.7440429), (6) Gang sempit Mamianazaka / arah Azabudai (35.658421, 139.743677).", m:"https://www.google.com/maps/search/35.657059,139.745761" },
      { id:"d5_5", t:"17.30-20.30", n:"Hangaku, makan, dan jeda", b:"warn", bt:"Diskon Tidak Dijamin", d:"Cari diskon makanan di supermarket yang masih buka sepanjang rute (50% tidak dijamin). Pilih lauk tanpa babi, makan, lalu istirahat.", m:"https://www.google.com/maps/search/Supermarket+near+Shimbashi+or+Hamamatsucho" },
      { id:"d5_6", t:"21.30-23.00", n:"Zojo-ji: Joya no Kane & pulang ke Ōmorihonchō", b:"warn", bt:"Resmi 31 Des 2026", d:"Upacara 21.30, lonceng 21.45-sekitar 23.00. Menonton gratis; ikut membunyikan lonceng butuh tiket ¥2.000 yang dijual terbatas di kantor kuil sejak 1 Des dan belum masuk anggaran Hari 5. Gerbang Sangedatsumon tutup 31 Des 19.00-3 Jan 17.00 karena renovasi, masuk lewat Gerbang Kuromon. Setelah selesai, kembali menginap di rumah teman (2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang).", m:"https://www.google.com/maps/search/Zojo-ji+Temple+Tokyo" }
    ],
    move:"Perjalanan pagi dari Koga ke Ōmorihonchō, Ota City (2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang); simpan ransel sebelum ke area teluk/Zojo-ji. Cek kereta malam arah Omori / Keikyu.",
    food:"Hangaku: cari bento ikan/ayam/sapi atau sushi sederhana, cek label bahan babi. Hindari ham, bacon, tonkatsu, gyoza, kaldu & lard babi.",
    planb:"Bila lelah setelah pindah dari Ibaraki, lewati Odaiba, istirahat di rumah teman di Ōmorihonchō, lalu sore fokus Tokyo Tower dan Zojo-ji bersama teman."
  },
  {
    d:6, dt:"1 Jan 2027", w:"Jumat", ti:"Quiet New Year: Sengakuji, Zojoji & Gotoku-ji", stay:"9h nine hours Hamamatsucho · Malam 1 dari 3",
    tr:1800, fd:2500, at:1000, krw:47700,
    focus:"Rute tenang menggantikan Meiji Jingu, Takeshita, Shibuya, dan Shinjuku yang sangat ramai pada 1 Jan. Sengakuji dan Zojoji pagi hari, buffet solo di Shimbashi, Gotoku-ji sore, lalu check-in 9h Hamamatsucho.",
    slots:[
      { id:"d6_1", t:"08.00-09.00", n:"Dari rumah teman ke Sengakuji", b:"ok", bt:"1 Menit dari Stasiun", d:"Berangkat pagi dari rumah teman di Ota menuju Sengakuji, kuil makam 47 ronin Ako, sekitar 1 menit jalan dari Stasiun Sengakuji. Tidak ada acara hatsumode besar di sini sehingga suasananya cenderung hening dan khidmat.", m:"https://www.google.com/maps/search/Sengakuji+Temple+Tokyo" },
      { id:"d6_2", t:"09.00-10.30", n:"Zojoji & Shiba Park sebelum jam ramai", b:"warn", bt:"Ramai 10.00-14.00", d:"Lanjut ke Zojoji dan Shiba Park dengan latar Tokyo Tower, sekitar 10 menit jalan dari Hamamatsucho. Datang sebelum jam ramai hatsumode 10.00-14.00. Gerbang utama Sangedatsumon direnovasi dan tidak bisa dilewati 31 Des-3 Jan, ikuti rute yang diarahkan petugas.", m:"https://www.google.com/maps/search/Zojoji+Temple+Tokyo" },
      { id:"d6_3", t:"11.00-12.30", n:"Buffet solo Shinbashi-ya, Shimbashi", b:"warn", bt:"Set Sapi ¥1.380 · Cek Buka 1 Jan", d:"Makan siang set daging sapi lada hitam JPY 1.380 termasuk buffet 10+ macam sepuasnya. Hindari shogayaki dan tonkatsu babi, cek isi buffet harian. Jam buka 1 Jan belum terkonfirmasi, cek mendekati hari H; bila tutup, makan di area Hamamatsucho/Shimbashi dari pilihan ayam, ikan, atau sapi yang bahan babinya jelas.", m:"https://www.google.com/maps/search/Shinbashiya+Ekimae+Honten+Shimbashi" },
      { id:"d6_4", t:"13.30-15.30", n:"Gotoku-ji Temple (Kuil Maneki-neko Setagaya)", b:"ok", bt:"Gratis · Tutup 17.00", d:"Naik kereta ke area Gotoku-ji, lihat ribuan patung kucing Maneki-neko. Loket suvenir kucing biasanya tutup sekitar 15.00-16.00 dan gerbang kompleks tutup 17.00, jadi tiba sebelum 15.00.", m:"https://www.google.com/maps/search/Gotokuji+Temple+Setagaya+Tokyo" },
      { id:"d6_5", t:"16.00-17.30", n:"Ambil ransel di rumah teman", b:"ok", bt:"Jangan Tertinggal", d:"Kembali mengambil ransel dan barang yang dititipkan di rumah teman di Ota sebelum check-in. Periksa paspor, charger, dan obat pribadi.", m:"https://www.google.com/maps/search/Omorihoncho+Ota+Tokyo" },
      { id:"d6_6", t:"18.00-21.00", n:"Check-in 9h nine hours Hamamatsucho (1-4 Jan)", b:"ok", bt:"Bawa Paspor", d:"Check-in di 9h nine hours Hamamatsucho, tunjukkan paspor/ID berfoto. Istirahat awal untuk Ippan Sanga besok pagi.", m:"https://www.google.com/maps/search/9h+nine+hours+Hamamatsucho" }
    ],
    move:"Rute hari ini sengaja pendek dan searah: Ota -> Sengakuji -> Zojoji/Shiba -> Shimbashi -> Gotoku-ji -> ambil ransel -> Hamamatsucho. Tidak ada Meiji Jingu, Takeshita, Shibuya Crossing, atau Shinjuku pada 1 Jan.",
    food:"Buffet Shinbashi-ya set sapi JPY 1.380 bila buka 1 Jan. Alternatif area Hamamatsucho/Shimbashi: ayam, ikan, sapi, atau telur, cek kuah dan lemak babi.",
    planb:"Jika Zojoji sudah ramai saat tiba, cukup foto dari Shiba Park dan lanjut makan siang. Jika Shinbashi-ya tutup 1 Jan, buffet digeser ke Shabu-Yo Ginza pada 2 Jan setelah Ippan Sanga."
  },
  {
    d:7, dt:"2 Jan 2027", w:"Sabtu", ti:"The Emperor comes first", stay:"9h nine hours Hamamatsucho · Malam 2 dari 3",
    tr:1500, fd:3000, at:3000, krw:67500,
    focus:"Kaisar menjadi prioritas. Kabuki, belanja, dan night walk menyesuaikan.",
    slots:[
      { id:"d7_1", t:"08.00-09.00", n:"Hamamatsucho -> Tokyo Station -> antre Nijubashi", b:"ok", bt:"Target Penampilan 10.10", d:"Berangkat 08.00 agar dapat penampilan pertama 10.10. Bawa daypack kecil; ransel utama di loker 9h Hamamatsucho. Naik JR Yamanote/Keihin-Tohoku ke Tokyo Station (~6 mnt), keluar Marunouchi Central Exit, jalan ke Gerbang Utama Nijubashi dan ikut antrean sebelum gerbang dibuka 09.30.", m:"https://www.google.com/maps/search/Tokyo+Station+to+Nijubashi+Bridge", x:"https://www.kunaicho.go.jp/wp-content/uploads/2026/11/sanga-map9.pdf", xl:"案内図 Peta Resmi Kunaicho (PDF)" },
      { id:"d7_2", t:"09.30-10.30", n:"PRIORITAS: Penampilan Pertama Kaisar 10.10 (Nijubashi → Chowa-Den)", b:"ok", bt:"Resmi Kunaicho · Pagi", d:"Pilihanmu: penampilan pertama. Masuk hanya lewat Gerbang Utama Nijubashi mulai 09.30, ada pemeriksaan tas. Kaisar & Permaisuri tampil di balkon Chowa-Den pukul 10.10; setelah itu langsung keluar mengikuti arus (Sakashita-mon/Kikyo-mon/Ote-mon/Inui-mon) agar sore bebas. Penampilan lain 11.00, 11.50, 13.30, 14.20 tidak diambil. East Gardens tutup hari itu. Bawa barang seminimal mungkin. Batal hanya bila salju lebat/cuaca buruk.", m:"https://www.google.com/maps/search/Nijubashi+Bridge+Imperial+Palace+Tokyo", x:"https://www.kunaicho.go.jp/wp-content/uploads/2026/11/sanga-map9.pdf", xl:"案内図 Peta Resmi Kunaicho (PDF)" },
      { id:"d7_3", t:"10.30-12.00", n:"Keluar istana, makan dan waktu bebas", b:"ok", bt:"Sore Bebas", d:"Setelah penampilan 10.10, keluar mengikuti arus lalu makan di sekitar Tokyo/Marunouchi atau Ginza. Karena ambil yang pagi, siang-sore jadi longgar; Kabuki/Ginza tidak perlu terburu-buru.", m:"https://www.google.com/maps/search/Ginza+Tokyo" },
      { id:"d7_4", t:"15.00-18.30", n:"Ginza / Kabuki-za bersyarat (Plafon ¥3.000)", b:"warn", bt:"Jangan Dikunci Dini", d:"Satu babak (hitomaku-mi) hanya dibeli bila waktu keluar istana dan jadwal teater cocok. Alternatif: jalan Ginza.", m:"https://www.google.com/maps/search/Kabukiza+Theatre+Ginza" },
      { id:"d7_5", t:"18.00-20.30", n:"Tokyo Station / pulang Hamamatsucho", b:"ok", bt:"Fasad Marunouchi", d:"Foto fasad bata Marunouchi dan makan bila belum. Roppongi Hills-Tokyo Midtown hanya pengganti Ginza/Kabuki bila sempat.", m:"https://www.google.com/maps/search/Tokyo+Station+Marunouchi+Building" }
    ],
    move:"Hari ini dilindungi dari tiket berjam-masuk pagi/siang. Siapkan rute kembali dari gerbang keluar yang berlaku.",
    food:"Sushi ikan, tendon udang/sayur, gyudon dasar yang jelas bahannya, atau restoran terverifikasi. Bawa air & camilan untuk jeda antre.",
    planb:"Jika acara batal atau penuh, pilih Kokyo Gaien yang dibuka, Tokyo Station, lalu Ginza. East Gardens tutup 28 Des-3 Jan."
  },
  {
    d:8, dt:"3 Jan 2027", w:"Minggu", ti:"Shinkansen to Hakone, Tenzan onsen", stay:"9h nine hours Hamamatsucho · Malam 3 dari 3",
    tr:8100, fd:3000, at:1450, krw:112950,
    focus:"Kamakura dibatalkan karena hatsumode awal Januari sangat ramai. Gantinya: shinkansen Tokyo-Odawara dan onsen pegunungan yang tenang di Tenzan, Hakone.",
    slots:[
      { id:"d8_1", t:"07.30-08.30", n:"Hamamatsucho -> Tokyo Station, beli tiket shinkansen", b:"ok", bt:"Kursi Bebas ¥3.280", d:"Naik JR Yamanote/Keihin-Tohoku ke Tokyo Station. Beli tiket Kodama/Hikari ke Odawara kursi bebas JPY 3.280 sekali jalan. Nozomi tidak berhenti di Odawara, jangan salah beli. Periode tahun baru sangat ramai, datang lebih awal dan pertimbangkan kursi reservasi.", m:"https://www.google.com/maps/search/Tokyo+Station+Shinkansen" },
      { id:"d8_2", t:"08.30-09.15", n:"Shinkansen Tokyo -> Odawara", b:"ok", bt:"33-36 Menit", d:"Kodama/Hikari 33-36 menit. Duduk sisi kanan arah barat untuk peluang melihat Gunung Fuji bila cuaca cerah. Simpan tiket untuk keluar di Odawara.", m:"https://www.google.com/maps/search/Odawara+Station" },
      { id:"d8_3", t:"09.15-10.00", n:"Odawara -> Hakone Yumoto -> Tenzan Tojigo", b:"ok", bt:"Tozan ¥360 + Bus", d:"Kereta Hakone Tozan ke Hakone Yumoto sekitar 15 menit JPY 360, lanjut bus sekitar 10 menit ke Tenzan Tojigo (halte Okuyumoto Iriguchi, jalan sekitar 3-5 menit) atau bus sirkulasi ryokan.", m:"https://www.google.com/maps/search/Tenzan+Tojigo+Hakone" },
      { id:"d8_4", t:"10.00-14.00", n:"Tenzan Tojigo: onsen lembah yang tenang", b:"ok", bt:"¥1.450 · Tunai", d:"Onsen sumber alami mengalir terus, 5 bak luar ruang dengan suhu berbeda di lembah sungai yang hening. Tiket dewasa JPY 1.450, buka 09.00-23.00, tanpa reservasi, mesin tiket tunai, tato tidak diperbolehkan. Berendam santai, istirahat, makan siang ringan di dalam area bila memilih menu ayam/ikan/sapi dan bahan babinya jelas.", m:"https://www.google.com/maps/search/Tenzan+Tojigo+Hakone" },
      { id:"d8_5", t:"14.00-16.30", n:"Jalan santai Hakone Yumoto", b:"ok", bt:"Oleh-oleh Secukupnya", d:"Turun kembali ke Hakone Yumoto, jalan di tepi sungai dan toko oleh-oleh secukupnya. Jangan memaksakan loop Hakone penuh agar sore tetap tenang.", m:"https://www.google.com/maps/search/Hakone+Yumoto+Station" },
      { id:"d8_6", t:"16.30-18.30", n:"Hakone Yumoto -> Odawara -> Tokyo -> Hamamatsucho", b:"warn", bt:"Cek Shinkansen Pulang", d:"Kembali via Odawara, shinkansen Kodama/Hikari ke Tokyo lalu JR ke Hamamatsucho. Beli tiket pulang lebih awal karena arus balik tahun baru ramai.", m:"https://www.google.com/maps/search/9h+nine+hours+Hamamatsucho" },
      { id:"d8_7", t:"19.00-21.00", n:"Hamamatsucho: packing ransel kabin", b:"ok", bt:"Timbang Ransel", d:"Rapikan dokumen dan timbang ransel untuk pindah ke Narita esok hari.", m:"https://www.google.com/maps/search/9h+nine+hours+Hamamatsucho" }
    ],
    move:"Transport hari ini sekitar JPY 8.100: JR Hamamatsucho-Tokyo PP, shinkansen Tokyo-Odawara PP JPY 6.560, Hakone Tozan PP JPY 720, dan bus lokal. Beli tiket shinkansen pulang lebih awal.",
    food:"Makan siang ringan di Tenzan/Hakone Yumoto: pilih ayam, ikan, sapi, atau telur dan cek kuah/lemak babi. Bawa camilan konbini tanpa babi untuk kereta.",
    planb:"Jika cuaca buruk atau shinkansen sangat penuh, ganti dengan onsen tenang di Tokyo: Toshimaen Niwa-no-Yu (13 tahun ke atas, tarif khusus tahun baru JPY 3.400, night spa setelah 18.00 JPY 2.500). Kamakura tetap dibatalkan karena keramaian hatsumode."
  },
  {
    d:9, dt:"4 Jan 2027", w:"Senin", ti:"Edo memories, onsen night", stay:"ART HOTEL Narita · 1 Malam",
    tr:2500, fd:3000, at:800, krw:56700,
    focus:"Museum lalu pindah Narita; jangan melewatkan shuttle demi tambahan kawasan.",
    slots:[
      { id:"d9_1", t:"08.00-09.00", n:"Check-out dan titip ransel", b:"ok", bt:"Check-out Reguler 10.00", d:"Selesaikan check-out dari 9h Hamamatsucho pagi hari; bawa ransel lalu titip di loker stasiun (Ryogoku/Ueno/Asakusa) sebelum ke museum.", m:"https://www.google.com/maps/search/Ryogoku+Station+Coin+Lockers" },
      { id:"d9_2", t:"09.30-12.00", n:"Museum Edo-Tokyo (Alokasi Tiket ¥800)", b:"ok", bt:"4 Jan Diumumkan Buka", d:"4 Jan buka 09.30-17.30 meski Senin; targetkan koleksi tetap dengan alokasi tiket ¥800. Opsi belum diputuskan: pameran permanen gratis 2-3 Jan (2 Jan sampai 19.30) bila kunjungan dipindah ke 2 Jan sore setelah istana, hemat ¥800; pameran khusus tidak termasuk gratis.", m:"https://www.google.com/maps/search/Edo-Tokyo+Museum+Ryogoku" },
      { id:"d9_3", t:"12.00-14.00", n:"Makan dan ambil tas", b:"ok", bt:"Makan Utama di Ueno", d:"Makan siang di area Ryogoku/Ueno/Asakusa dari pilihan yang sudah dikenal. Ambil seluruh barang sebelum berangkat ke bandara.", m:"https://www.google.com/maps/search/Ueno+Station" },
      { id:"d9_4", t:"14.00-17.30", n:"Kereta dan shuttle hotel (Batas Keluar Ueno ~15.00)", b:"warn", bt:"T2 Halte 26 · ~30-35m", d:"Keisei Ueno ke Narita Airport T2/3. Dari T2 lantai 1 halte 26 (atau T1 halte 16), naik shuttle gratis ART HOTEL (~30-35 menit).", m:"https://www.google.com/maps/search/ART+HOTEL+Narita" },
      { id:"d9_5", t:"18.00-21.30", n:"Garden Twin Lake View dan Biyu Hot Springs", b:"ok", bt:"Termasuk Voucher Terbaru", d:"Voucher terbaru mencantumkan akses Biyu & sarapan esok (Sora-ben lama tidak berlaku). Cek jam shuttle T2 besok pagi.", m:"https://www.google.com/maps/search/ART+HOTEL+Narita" }
    ],
    move:"Kunci batas meninggalkan Ueno sekitar 15.00 agar leluasa menunggu shuttle bandara ke hotel.",
    food:"Makan utama di Ueno sebelum pindah. Di Narita T2: Sojibo atau T's Tantan. Di hotel: pilih ikan/ayam/sapi & cek kuah/lemak/babi.",
    planb:"Jika museum batal dibuka atau waktu mepet, lewati museum dan pindah ke Narita lebih awal. Jika Biyu dibatasi, gunakan mandi kamar."
  },
  {
    d:10, dt:"5 Jan 2027", w:"Selasa", ti:"One last tap, then home", stay:"Kembali ke Daeso, Eumseong",
    tr:0, fd:1500, at:0, krw:13500,
    focus:"Sarapan sudah termasuk; tiba di Narita T2 sekitar 09.30.",
    slots:[
      { id:"d10_1", t:"07.00-08.00", n:"Sarapan hotel sudah termasuk", b:"ok", bt:"NARITA BOLD KITCHEN 06.30-10.00", d:"Voucher baru menulis sarapan; layanan reguler hotel adalah buffet 06.30-10.00. Pilih menu tanpa babi; rencana Sora-ben lama dicabut.", m:"https://www.google.com/maps/search/ART+HOTEL+Narita" },
      { id:"d10_2", t:"08.00-09.30", n:"Check-out dan shuttle gratis ke NRT T2", b:"ok", bt:"Target Tiba T2 ~09.30", d:"Pilih shuttle yang memberi target tiba T2 sekitar 09.30. Pastikan jam bus di resepsionis malam sebelumnya.", m:"https://www.google.com/maps/search/Narita+International+Airport+Terminal+2" },
      { id:"d10_3", t:"09.30-11.30", n:"Urus penerbangan dan habiskan saldo IC", b:"ok", bt:"Tap Terakhir Welcome Suica", d:"Check-in, lalu gunakan sisa Welcome Suica pada toko yang menerima IC. Habiskan saldo seperlunya.", m:"https://www.google.com/maps/search/Narita+International+Airport+Terminal+2+Shops" },
      { id:"d10_4", t:"12.30-15.20", n:"Penerbangan pulang YP732 (NRT T2 -> ICN T1)", b:"ok", bt:"Cek E-Ticket & Gate", d:"Jam dan terminal mengikuti dokumenmu: NRT T2 menuju ICN T1. E-ticket terbaru dan gate bandara menjadi acuan akhir.", m:"https://www.google.com/maps/search/Incheon+International+Airport+Terminal+1" },
      { id:"d10_5", t:"16.20 / 18.10", n:"Bus Incheon T1 → Daeso", b:"warn", bt:"16.20 Mepet · 18.10 Aman", d:"YP732 mendarat ICN T1 pukul 15.20. Bus 16.20 hanya realistis bila sudah keluar imigrasi/bagasi sebelum sekitar 16.00; bus 18.10 adalah cadangan aman, tiba Daeso sekitar 20.10. Pilihan pesan dari sekarang atau beli di bandara belum diputuskan.", m:"https://www.google.com/maps/search/Incheon+Airport+Terminal+1+Bus+Terminal" }
    ],
    move:"Tidak ada kereta bandara Jepang pada hari ini bila shuttle hotel digunakan. Bus Korea masuk pos PP terpisah.",
    food:"Sarapan hotel sudah dibayar dalam paket akomodasi (pilih telur, ikan, nasi, ayam/sapi; hindari ham/bacon/sosis babi). Jatah ¥1.500 untuk siang/minum/pulang.",
    planb:"Jika shuttle penuh, ambil bus sebelumnya sejak malam. Jika bus Korea terlewat, pakai keberangkatan berikutnya dengan dana cadangan."
  }
];

const SCHEMATIC_LINES = [
  { id:"ginza", name:"Ginza / Utsunomiya", color:"#F3A712" },
  { id:"marunouchi", name:"Marunouchi / Keisei", color:"#E63946" },
  { id:"hibiya", name:"Hibiya / Yokosuka", color:"#A8ADC0" },
  { id:"tozai", name:"Tōzai / Enoden", color:"#2EC4B6" },
  { id:"yamanote", name:"Yamanote / Joban", color:"#9EF01A" },
  { id:"yurakucho", name:"Yūrakuchō / Rinkai", color:"#F4A261" }
];

const CORRIDORS = {
  ibaraki:{
    title:"古河・日光・成田 · KOGA & NIKKO",
    sub:"JR Utsunomiya/Nikko Line · Keisei Narita · Bus 51 Higashiyamata",
    stations:[
      { id:"koga", name:"Koga", jp:"古河駅", x:95, y:95,
        addr:"Ibaraki-ken, Koga-shi (JR Utsunomiya Line / Ueno-Tokyo Line)",
        slots:["Antar pagi","Jemput malam","Ke Ueno ~62m","Ke Oyama ~17m"],
        note:"Basecamp Koga (27-31 Des pagi) · Rumah kawan: 1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang (〒306-0112 茨城県古河市東山田1815-506). Antar-jemput mobil kawan di Stasiun Koga; cadangan bus JR Bus Kanto rute 51 Higashiyamata ↔ Koga ¥570, cek jadwal akhir tahun.",
        q:"Koga+Station+Ibaraki", yq:"古河" },
      { id:"oyama", name:"Oyama", jp:"小山駅", x:240, y:95,
        addr:"Tochigi-ken, Oyama-shi (JR Utsunomiya <-> JR Mito Line)",
        slots:["Pola ~07:05","Pola ~08:20","Pola ~17:25","Pola ~18:40"],
        note:"Simpul transfer JR Utsunomiya Line untuk rute Koga ↔ Tokyo/Narita dan ke Oyama (Ryomo Line ke Ashikaga); kartu IC/Suica bisa dipakai.",
        q:"Oyama+Station+Tochigi", yq:"小山" },
      { id:"nikko", name:"Nikko", jp:"日光駅", x:395, y:60,
        addr:"Tochigi-ken, Nikko-shi (JR Nikko Line / Tobu Nikko)",
        slots:["Koga 07:30","Nikko 09:28","Pulang 15:19","Koga ~17:00"],
        note:"Bus ke area Toshogu ±¥350. Toshogu musim dingin 09.00-16.00, tiket ¥1.600. Pulang pola Nikko 15.19, dijemput kawan di Stasiun Koga.",
        q:"Nikko+Station+Tochigi", yq:"日光" },
      { id:"nrt", name:"Narita T2/3", jp:"成田空港第2・第3ビル駅", x:520, y:125,
        addr:"〒282-0004 Chiba-ken, Narita-shi, Furugome 1-1 (T2 Lt. 1 Halte 26 / T1 Halte 16)",
        slots:["Pola ~18:10","Pola ~19:05","Shuttle ~08:30","Shuttle ~09:00"],
        note:"Beli Welcome Suica fisik di stasiun T2/3. Shuttle gratis ART HOTEL: T2 Halte 26 / T1 Halte 16 (~30-35 mnt).",
        q:"Narita+Airport+Terminal+2+3+Station", yq:"成田空港" }
    ],
    edges:[[0,1],[1,2],[1,3]]
  },
  tokyo:{
    title:"TOKYO 東京 · SCHEMATIC RAIL & HUBS",
    sub:"TRAINS, TRAMS & CITY BUSES · 30 DES - 4 JAN",
    stations:[
      { id:"akabane", name:"Akabane", jp:"赤羽駅", x:185, y:36,
        addr:"〒115-0045 Tokyo-to, Kita-ku, Akabane 1-chome (Akses Utara JR Keihin-Tohoku / Saikyo)",
        slots:["Pola ~07:30","Pola ~09:00","Pola ~18:30","Pola ~21:30"],
        note:"Simpul utara jalur kereta Tokyo; koneksi cepat ke pusat kota & jalur arah utara.",
        q:"Akabane+Station+Tokyo", yq:"赤羽" },
      { id:"ikebukuro", name:"Ikebukuro", jp:"池袋駅", x:145, y:76,
        addr:"〒171-0022 Tokyo-to, Toshima-ku, Minami-Ikebukuro 1-chome (JR Yamanote / Metro)",
        slots:["Pola ~08:15","Pola ~10:00","Pola ~17:00","Pola ~21:00"],
        note:"Pintu keluar utama: JR Ikebukuro East Exit. Simpul barat-utara Yamanote & jalur metro; perpindahan mudah ke Shinjuku & Ueno.",
        q:"Ikebukuro+Station+Tokyo", yq:"池袋" },
      { id:"shinjuku", name:"Shinjuku", jp:"新宿駅", x:118, y:126,
        addr:"〒160-0022 Tokyo-to, Shinjuku-ku, Shinjuku 3-chome (Meiji Jingu · Tocho · Suehirotei)",
        slots:["Pola ~09:00","Pola ~13:15","Pola ~16:30","Pola ~19:00"],
        note:"Pintu keluar utama: JR Shinjuku East Exit (arah Kabukicho/Omoide Yokocho) & JR Harajuku Takeshita Exit (arah Meiji Jingu/Takeshita Street).",
        q:"Shinjuku+Station+Tokyo", yq:"新宿" },
      { id:"shibuya", name:"Shibuya", jp:"渋谷駅", x:152, y:172,
        addr:"〒150-0002 Tokyo-to, Shibuya-ku, Dogenzaka / Shibuya Crossing & Hachiko",
        slots:["Pola ~11:30","Pola ~13:15","Pola ~15:00","Pola ~18:00"],
        note:"Pintu keluar utama: JR Shibuya Hachiko Exit (langsung ke patung Hachiko & Shibuya Scramble Crossing) & transit ke Gōtoku-ji.",
        q:"Shibuya+Station+Tokyo", yq:"渋谷" },
      { id:"gotokuji", name:"Gōtoku-ji", jp:"豪徳寺・宮の坂", x:68, y:166,
        addr:"〒154-0021 Tokyo-to, Setagaya-ku, Gotokuji 2-24-7 (Odakyu Gōtoku-ji / Setagaya Line Miyanosaka)",
        slots:["Buka 06:00","Loket ~15:30","Tutup 17:00","Odakyu 15m"],
        note:"Kuil Maneki-neko (1 Jan siang): ~5 mnt jalan dari Stasiun Miyanosaka (Setagaya Line) atau ~10 mnt jalan dari Stasiun Gōtoku-ji (Odakyu Line dari Shinjuku).",
        q:"Gotokuji+Temple+Setagaya+Tokyo", yq:"豪徳寺" },
      { id:"shinagawa", name:"Shinagawa", jp:"品川駅", x:235, y:214,
        addr:"〒108-0074 Tokyo-to, Minato-ku, Takanawa 3-chome (JR Yamanote / Yokosuka / Keikyu)",
        slots:["Pola ~07:45","Pola ~15:30","Pola ~18:45","Pola ~22:10"],
        note:"Pintu keluar utama: JR Hamamatsucho North Exit (arah Tokyo Tower & Zojo-ji) & JR Shimbashi Ginza Exit (transit Yokosuka Line ke Kamakura).",
        q:"Shinagawa+Station+Tokyo", yq:"品川" },
      { id:"ueno", name:"Ueno / Keisei Ueno", jp:"上野駅・京成上野駅", x:332, y:86,
        addr:"〒110-0005 Tokyo-to, Taito-ku, Ueno 7-chome (Simpul JR Ueno & Keisei Narita)",
        slots:["Pola ~08:30","Pola ~10:15","Pola ~14:30","Pola ~15:00"],
        note:"Pintu keluar utama: JR Ueno Park Exit (Taman Ueno & museum) · Keisei Ueno ke Narita T2/3 (~15.00 pada 4 Jan).",
        q:"Ueno+Station+Tokyo", yq:"上野" },
      { id:"kitasenju", name:"Kita-Senju", jp:"北千住駅", x:435, y:44,
        addr:"〒120-0026 Tokyo-to, Adachi-ku, Senju 2-chome (Tsukuba Express / JR Joban / Metro)",
        slots:["Pola ~07:10","Pola ~08:00","Pola ~19:00","Pola ~21:20"],
        note:"Simpul timur-utara penghubung jalur TX / Joban & metro.",
        q:"Kita-Senju+Station+Tokyo", yq:"北千住" },
      { id:"asakusa", name:"Asakusa & Skytree", jp:"浅草駅・東京スカイツリー", x:425, y:92,
        addr:"〒111-0032 Tokyo-to, Taito-ku, Asakusa 2-chome (Senso-ji · Kaminarimon · Sumida)",
        slots:["Pola ~10:00","Pola ~14:30","Pola ~16:45","Pola ~19:00"],
        note:"Pintu keluar utama: Metro Ginza Line Exit 1. Rute jalan 8 titik (~4 km): Exit 1 → Kaminarimon → Nakamise → Senso-ji → Asakusa Shrine → Denboin → Kappabashi → Sumida Park.",
        q:"Asakusa+Station+Tokyo", yq:"浅草" },
      { id:"tokyo", name:"Tokyo Station & Istana", jp:"東京駅・皇居東御苑周辺", x:338, y:144,
        addr:"〒100-0005 Tokyo-to, Chiyoda-ku, Marunouchi 1-chome & Chiyoda 1-1 (Gerbang Utama Nijubashi)",
        slots:["Pola ~08:30","Pola ~09:30","Pola ~13:30","Pola ~15:30"],
        note:"Pintu keluar utama: JR Tokyo Marunouchi Central Exit (arah Imperial Palace / Gerbang Utama Nijubashi untuk agenda 2 Jan).",
        q:"Tokyo+Station", yq:"東京" },
      { id:"odaiba", name:"Odaiba", jp:"お台場海浜公園周辺", x:335, y:218,
        addr:"〒135-0091 Tokyo-to, Minato-ku, Daiba 1-chome (Yurikamome / Waterfront)",
        slots:["Pola ~13:00","Pola ~14:00","Pola ~15:00","Pola ~16:30"],
        note:"Opsional siang 31 Des via Shimbashi & Yurikamome; fokus tepi teluk & Rainbow Bridge.",
        q:"Odaiba+Marine+Park+Tokyo", yq:"お台場海浜公園" },
      { id:"shinkiba", name:"Shin-Kiba", jp:"新木場駅", x:452, y:186,
        addr:"〒136-0082 Tokyo-to, Koto-ku, Shin-Kiba 2-chome (JR Keiyo / Yurakucho / Rinkai)",
        slots:["Pola ~10:45","Pola ~12:00","Pola ~13:30","Pola ~18:00"],
        note:"Simpul pesisir timur menuju kawasan Toyosu / teluk.",
        q:"Shin-Kiba+Station+Tokyo", yq:"新木場" },
      { id:"tokyotower", name:"Tokyo Tower (6 Spot)", jp:"東京タワー周辺・芝公園", x:245, y:176,
        addr:"35.657059, 139.745761 (Tangga Bawah Tanah) · 35.656226, 139.748226 (Shiba Park) · 35.653083, 139.745201 (Akabanebashi) · 35.662218, 139.741905 (Kamiyacho)",
        slots:["16:00 Shiba Park","16:30 Tangga Beton","17:00 Gang Barat","20:30 Malam Akabanebashi"],
        note:"6 titik foto Tokyo Tower di sekitar Shiba Park, Akabanebashi, Kamiyacho & Zojo-ji (31 Des). Akses JR Hamamatsucho North Exit.",
        q:"35.657059,139.745761", yq:"赤羽橋" }
    ],
    edges:[
      [0,1],[1,2],[2,3],[3,4],[4,11],[11,8],[4,9],[9,10],[10,8],[8,5],[5,1],[1,8],[5,7],[7,8],[6,7],[6,5],[2,8],[2,12],[3,12]
    ]
  },
  kamakura:{
    title:"鎌倉日帰り · KAMAKURA (3 JAN)",
    sub:"JR Yokosuka Line -> Enoden -> Yokohama Opsional",
    stations:[
      { id:"u2", name:"Ueno / Tokyo", jp:"上野駅・東京駅", x:85, y:95,
        addr:"〒100-0005 Tokyo-to, Chiyoda-ku, Marunouchi 1-chome (JR Yokosuka Line)",
        slots:["Pola ~07:30","Pola ~08:00","Pola ~08:30","Pola ~19:00"],
        note:"Berangkat pagi menuju Kamakura via JR Yokosuka Line.",
        q:"Tokyo+Station", yq:"東京" },
      { id:"kam", name:"Kamakura", jp:"鎌倉駅", x:255, y:95,
        addr:"〒248-0006 Kanagawa-ken, Kamakura-shi, Komachi 1-1-1 (JR <-> Enoden)",
        slots:["Pola ~08:40","Pola ~09:10","Pola ~13:00","Pola ~16:00"],
        note:"Dekat Komachi Street & Tsurugaoka Hachimangu; pindah ke kereta Enoden menuju Hase & pesisir Shichirigahama.",
        q:"Kamakura+Station", yq:"鎌倉" },
      { id:"hase", name:"Hase", jp:"長谷駅", x:405, y:95,
        addr:"〒248-0016 Kanagawa-ken, Kamakura-shi, Hase 1-chome (Kotoku-in & Hasedera)",
        slots:["Pola ~09:30","Pola ~11:00","Pola ~12:30","Pola ~15:30"],
        note:"Kotoku-in (Daibutsu ¥300, s/d 17.00) & Hasedera (¥400, penerimaan s/d 16.30).",
        q:"Hase+Station+Kamakura", yq:"長谷" },
      { id:"yok", name:"Yokohama (Opsi)", jp:"横浜中華街", x:535, y:95,
        addr:"〒231-0023 Kanagawa-ken, Yokohama-shi, Naka-ku, Yamashitacho (via JR Ishikawacho)",
        slots:["Pola ~16:00","Pola ~17:00","Pola ~18:00","Pola ~18:30"],
        note:"Singgah opsional pada rute pulang 3 Jan; lewati jika sore agar packing 9h Hamamatsucho santai.",
        q:"Yokohama+Chinatown", yq:"石川町" }
    ],
    edges:[[0,1],[1,2],[2,3]]
  }
};

const KANA_SAMPLE = [
  ["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
  ["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
  ["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
  ["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
  ["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
  ["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
  ["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
  ["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"]
];

const JP_TERMS = [
  ["豚肉 / 豚 / 豚骨", "Butaniku / Buta / Tonkotsu", "Daging babi / babi / kaldu tulang babi (hindari)"],
  ["ラード / ゼラチン", "Rādo / Zerachin", "Lemak babi (lard) / gelatin (cek asal bahan)"],
  ["鶏肉 / 牛肉 / 魚", "Toriniku / Gyūniku / Sakana", "Ayam / daging sapi / ikan (aman)"],
  ["駅 / 改札 / 出口", "Eki / Kaisatsu / Deguchi", "Stasiun / gerbang tiket / pintu keluar"],
  ["終電 / 始発", "Shūden / Shihatsu", "Kereta terakhir / kereta pertama"],
  ["温泉 / 朝食 / 部屋", "Onsen / Chōshoku / Heya", "Pemandian air panas / sarapan / kamar"],
  ["SIMフリー / ネットワーク利用制限", "SIM-Furī / Nettowāku Riyō Seigen", "HP bebas kartu operator / status blokir jaringan (pilih ○)"]
];

const ROUTES = [
  { id:"rt1", n:"Narita T2/3 -> Keisei-Ueno -> Koga", yen:2273, t:"~2j 20m", note:"Keisei Main Line + JR Utsunomiya Line malam 27 Des; dijemput kawan di Stasiun Koga." },
  { id:"rt2", n:"Koga -> Nikko (PP kereta)", yen:3200, t:"~1j 58m/arah", note:"Via Utsunomiya 29 Des; bus Nikko ±¥700 PP + tiket Toshogu ¥1.600 terpisah, jemputan di Stasiun Koga." },
  { id:"rt3", n:"Koga -> Ueno (JR Utsunomiya)", yen:1221, t:"~1j 02m", note:"Kereta langsung 30 Des; antar-jemput kawan di Stasiun Koga." },
  { id:"rt4", n:"Hamamatsucho -> Kamakura -> Hase (PP)", yen:2350, t:"~1j 15m/arah", note:"JR Yokosuka Line (via Shimbashi) + Enoden pada 3 Jan." },
  { id:"rt5", n:"Keisei Ueno -> Narita T2", yen:1050, t:"~45-60m", note:"Keluar Ueno ~15.00 pada 4 Jan; shuttle hotel di T2 Halte 26." }
];

const FOODS_FULL = [
  { n:"Yoshinoya (Gyudon Dasar)", area:"Ueno", p:"¥498-1.000", tag:"Cek Bahan", d:"Pilih gyudon sapi dasar; hindari butadon dan tonjiru (sup babi). Mirin/sake boleh.", q:"Yoshinoya+Tokyo" },
  { n:"Tendon Tenya", area:"Asakusa", p:"¥800-1.400", tag:"Cek Bahan", d:"Targetkan udang, ikan, atau sayur setelah Senso-ji; cek tabel komposisi bahan.", q:"Tendon+Tenya+Asakusa" },
  { n:"Ayam-YA Shin-Okachimachi", area:"Ueno", p:"¥1.200-2.000", tag:"Ramen Ayam", d:"3-10-3 Motoasakusa, Taito. Opsi ramen tanpa babi dekat rute Ueno/Asakusa.", q:"Ayam-YA+Shin-Okachimachi" },
  { n:"T's Tantan (ecute Ueno)", area:"Ueno", p:"¥1.000-1.600", tag:"100% Vegan", d:"Dalam gate JR Stasiun Ueno. Semua menu nabati/vegan tanpa bahan hewani.", q:"T's+Tantan+ecute+Ueno" },
  { n:"GYUMON Ueno", area:"Ueno", p:"¥2.000-6.000", tag:"Halal · 4.8★", d:"2-18-1 Higashiueno, Taito (2F). Wagyu Ramen & Gyukatsu; ada fasilitas sholat.", q:"GYUMON+Ueno+Tokyo" },
  { n:"KAGAYAKI HALAL RESTAURANT", area:"Ueno", p:"¥2.000-3.000", tag:"Halal · 4.9★", d:"3-28-4 Higashiueno, Taito. Gyukatsu, A5 Wagyu Steak & Hamburg; ada fasilitas sholat.", q:"Kagayaki+Halal+Restaurant+Ueno" },
  { n:"Sankyu Halal Ramen Ueno", area:"Ueno", p:"¥1.000-2.000", tag:"Halal · 4.8★", d:"1-2-9 Ueno, Taito (1F). Ramen, Gyoza & Karaage tanpa babi/alkohol.", q:"Sankyu+Halal+Ramen+Ueno" },
  { n:"Honolu Premier Asakusa Hanare", area:"Asakusa", p:"~¥1.500", tag:"Ramen Ayam", d:"3-17-3 Asakusa, Taito. Opsi menu ayam dekat kawasan Asakusa.", q:"Honolu+Premier+Asakusa" },
  { n:"GYUMON Tokyo Asakusa Kaminarimon", area:"Asakusa", p:"¥2.000-6.000", tag:"Halal · 4.8★", d:"1-18-11 Asakusa, Taito (3F). Wagyu Ramen, Gyukatsu & Tempura.", q:"GYUMON+Asakusa+Kaminarimon" },
  { n:"HALAL WAGYU RAMEN SHINJUKU-TEI Asakusa", area:"Asakusa", p:"¥2.000-6.000", tag:"Halal · 4.8★", d:"1-10-2 Asakusa, Taito (2F). Wagyu Ramen & Wagyu Nigiri; ada fasilitas sholat.", q:"Halal+Wagyu+Ramen+Shinjuku-tei+Asakusa" },
  { n:"Sankyu Halal Ramen Asakusa", area:"Asakusa", p:"¥1.000-2.000", tag:"Halal · 4.9★", d:"2-25-7 Nishiasakusa, Taito (1F). Ramen, Karaage & Gyoza; ada fasilitas sholat.", q:"Sankyu+Halal+Ramen+Asakusa" },
  { n:"Asakusa Halal Wagyu Steak HACHISAN", area:"Asakusa", p:"¥3.000-9.000", tag:"Halal · 5.0★", d:"3-30-12 Asakusa, Taito. Halal A5 Wagyu Steak & Tempura; ada fasilitas sholat.", q:"Hachisan+Asakusa+Halal+Wagyu" },
  { n:"Shinjuku-tei Tokyo Shinjuku", area:"Shinjuku", p:"¥1.500-6.000", tag:"Halal · 4.8★", d:"3-11-6 Shinjuku (B103). Ramen ayam/Wagyu dekat rute Shinjuku & Suehirotei.", q:"Shinjuku-tei+Shinjuku" },
  { n:"GYUMON Shinjuku Kabukicho / East Exit", area:"Shinjuku", p:"¥2.000-7.000", tag:"Halal · 4.8-4.9★", d:"Kabukicho 1-17-7 & Shinjuku 3-34-11. A5 Wagyu Ramen, Gyukatsu & Tempura.", q:"GYUMON+Shinjuku+Kabukicho" },
  { n:"Gyumon Halal Wagyu Ramen Shibuya", area:"Shibuya", p:"¥2.000-7.000", tag:"Halal · 4.9★", d:"2-19-17 Shibuya (B1F) & Center Gai / Jinnan. Ramen Wagyu & Vegan; ada fasilitas sholat.", q:"Gyumon+Halal+Wagyu+Ramen+Shibuya" },
  { n:"HALAL WAGYU YAKINIKU & RAMEN NARUTO Shibuya", area:"Shibuya", p:"¥1.000-6.000", tag:"Halal · 4.8★", d:"1-13-8 Udagawacho, Shibuya (2F). A5 Wagyu Yakiniku, Ramen & Tempura.", q:"Halal+Wagyu+Yakiniku+Naruto+Shibuya" },
  { n:"SHINJUKU-TEI TOKYO Ginza", area:"Ginza", p:"¥2.000-6.000", tag:"Halal · 4.9★", d:"1-6-6 Uchisaiwaicho, Chiyoda (2F) & cabang Ginza. Wagyu Ramen & Beef Sushi.", q:"Shinjuku-tei+Ginza+Tokyo" },
  { n:"GYUMON Ginza (Ramen & A5 Burger)", area:"Ginza", p:"¥2.000-7.000", tag:"Halal · 4.8★", d:"6-12-1 Ginza, Chuo (B1F / 1F). Wagyu Ramen, Gyukatsu & Smash Burger.", q:"GYUMON+Ginza+Tokyo" },
  { n:"Halal SUKIYAKI Restaurant Diyafa", area:"Ginza", p:"¥10.000+", tag:"Halal · 4.9★", d:"2-18-4 Shiba, Minato (dekat Tokyo Tower). Wagyu Sukiyaki & Bento; ada fasilitas sholat.", q:"Halal+Sukiyaki+Diyafa+Shiba+Tokyo" },
  { n:"Washoku Kondo Kamakura", area:"Kanagawa", p:"¥1.870-2.420", tag:"Muslim Menu", d:"Alternatif terpublikasi di Kamakura (Menu A ¥1.870 / B ¥2.420) selain shirasu-don & ikan.", q:"Washoku+Kondo+Kamakura" },
  { n:"Cinta Jawa Café / Ceyhan / CARVAAN Yokohama", area:"Kanagawa", p:"¥1.000-7.000", tag:"Yokohama", d:"Opsi jika singgah Yokohama: Cinta Jawa (Kannai), Ceyhan (Ishikawacho), atau CARVAAN.", q:"Cinta+Jawa+Cafe+Yokohama" },
  { n:"Sojibo / T's Tantan / Kineya / La Toque NRT", area:"Narita", p:"¥1.000-2.000", tag:"Narita T1/T2", d:"Pilihan di Bandara Narita: T's Tantan / Sojibo / La Toque (T2) & Kineya Mugimaru (T1).", q:"Narita+Airport+Terminal+2+Restaurants" },
  { n:"Dapur Koga & Yuba Nikko", area:"Koga", p:"¥0-2.500", tag:"Masak & Yuba", d:"Masak sambal & lauk ayam/sapi/ikan di Koga; yuba/soba atau bekal di Nikko, cek kaldu/lard babi.", q:"Nikko+yuba+soba" }
];

const BAG_LIST = [
  { id:"p1", n:"Ransel Kabin Utama", g:1100 },
  { id:"p2", n:"Jaket Musim Dingin & Lapisan Dasar", g:1850 },
  { id:"p3", n:"Celana, Kaus Kaki & Sarung Tangan", g:1150 },
  { id:"p4", n:"Paspor, E-Ticket, Voucher & Dompet Yen", g:250 },
  { id:"p5", n:"Charger, Kabel & Power Bank (Sesuai Aturan)", g:650 },
  { id:"p6", n:"Alat Mandi, Obat, Kairo & Alat Makan Ringkas", g:500 },
  { id:"p7", n:"Daypack Kecil & Botol Minum", g:350 },
  { id:"p8", n:"Duty-Free (1 Slop Rokok & Ginseng Stick)", g:450 }
];

const PLAN_B_LIST = [
  ["IF 01 · ZE603 Terlambat", "Cek kereta Keisei/JR terakhir ke Koga sebelum keluar bandara; kabari kawan untuk menggeser jemputan di Stasiun Koga. Pakai dana cadangan jika butuh taksi/hotel."],
  ["IF 02 · Cuaca Nikko Buruk", "Ganti dengan hari lokal Koga (masak & belanja bahan) atau Ashikaga Flower Park illumination + drone show 19.00. Hemat sebagian plafon transport."],
  ["IF 03 · Diskon Hangaku Kosong", "Beli makanan sederhana dengan bahan jelas atau makan di restoran pilihan (50% bukan jaminan)."],
  ["IF 04 · Odaiba/Zojo-ji Terlalu Lelah", "Lewati Odaiba, istirahat di rumah teman di Ōmorihonchō (Ota City), lalu pilih acara Zojo-ji yang nyaman pulangnya."],
  ["IF 05 · Zojoji Ramai / Buffet Tutup 1 Jan", "Bila Zojoji sudah ramai, cukup foto dari Shiba Park lalu lanjut makan siang. Bila Shinbashi-ya tutup 1 Jan, makan di Hamamatsucho/Shimbashi. Opsi sore bila tenaga sisa: dek Tocho resmi buka 1 Jan 07.30-17.30, masuk terakhir 17.00, gratis."],
  ["IF 06 · Acara Kaisar Batal (Salju/Cuaca)", "Acara 2 Jan sudah resmi; hanya batal bila salju lebat/cuaca buruk. Cadangan: Kokyo Gaien, Tokyo Station, lalu Ginza. East Gardens tutup pada 2 Jan."],
  ["IF 07 · Hakone Cuaca Buruk / Shinkansen Penuh", "Ganti 3 Jan dengan Toshimaen Niwa-no-Yu di Tokyo (onsen dewasa yang tenang) dan kembali ke 9h Hamamatsucho untuk packing. Kamakura tetap dibatalkan karena hatsumode sangat ramai."],
  ["IF 08 · Rute Narita Terganggu", "Potong museum/Akihabara dan berangkat ke Narita lebih awal (dana museum ¥800 tersimpan)."],
  ["IF 09 · Biyu Dibatasi", "Akses Biyu & sarapan tercantum pada voucher baru ART HOTEL; jika dibatasi, gunakan mandi kamar (¥700 tidak dibudgetkan lagi)."],
  ["IF 10 · Shuttle Penuh / Bus Korea Terlewat", "Minta jadwal sebelumnya & alternatif sejak malam; gunakan cadangan darurat jika perlu koneksi berikutnya."]
];

const FCS = {
  pork:{
    jp:"すみません、豚肉・豚骨スープ・ラード・豚由来ゼラチンは食べられません。鶏肉・牛肉・魚・みりん・お酒は大丈夫です。豚が入っていないメニューはどれですか？",
    ro:"Sumimasen, butaniku, tonkotsu sūpu, rādo, buta-yurai zerachin wa taberaremasen. Toriniku, gyūniku, sakana, mirin, osake wa daijōbu desu. Buta ga haitteinai menyū wa dore desu ka?",
    id:"Permisi, saya tidak makan daging babi, kaldu tulang babi, lard, atau gelatin babi. Ayam, sapi, ikan, mirin, dan alkohol boleh. Menu mana yang tanpa babi?"
  },
  hotel:{
    jp:"チェックインをお願いします。ナインアワーズ浜松町（予約番号 1801710619 / 5238062011、1月1日〜4日・男性専用カプセル）または ART HOTEL 成田（予約番号 1758916550、1月4日〜5日）の予約です。",
    ro:"Chekku-in o onegai shimasu. Nain Awāzu Hamamatsuchō (yoyaku bangō 1801710619 / 5238062011, 1-gatsu 1-nichi kara 4-ka, dansei sen'yō kapuseru) mata wa ART HOTEL Narita (yoyaku bangō 1758916550) no yoyaku desu.",
    id:"Saya ingin check-in: 9h nine hours Hamamatsucho (Agoda #1801710619 / Ref #5238062011, 1-4 Jan, kapsul khusus pria) atau ART HOTEL Narita (Ref #1758916550, 4-5 Jan)."
  },
  train:{
    jp:"すみません、終電に乗り遅れました。古河駅（宇都宮線）または浜松町駅・上野駅まで戻る方法はありますか？始発は何時ですか？",
    ro:"Sumimasen, shūden ni noriokuremashita. Koga-eki (Utsunomiya-sen) mata wa Hamamatsuchō-eki / Ueno-eki made modoru hōhō wa arimasu ka? Shihatsu wa nan-ji desu ka?",
    id:"Permisi, saya tertinggal kereta terakhir. Bagaimana cara kembali ke Stasiun Koga (Utsunomiya Line) atau Stasiun Hamamatsucho / Ueno? Jam berapa kereta pertama?"
  },
  lost:{
    jp:"すみません、パスポート／財布／Welcome Suicaカードを紛失しました。保険請求のために遺失届（紛失証明書）を発行していただけますか？",
    ro:"Sumimasen, pasupōto / saifu / Welcome Suica kādo o funshitsu shimashita. Hoken seikyū no tame ni ishitsutodoke o hakkō shite itadakemasu ka?",
    id:"Permisi, saya kehilangan paspor / dompet / Welcome Suica. Bisakah dibuatkan surat tanda lapor kehilangan (Ishitsu Todoke) untuk klaim asuransi?"
  }
};

const SOURCES = [
  ["01","Sekiyado Castle Museum - Tutup Senin & 28 Des-4 Jan","https://www.chiba-muse.or.jp/SEKIYADO/visit/"],
  ["02","Ichinoyu Koga - Tarif & jam sento lokal","https://www.itinoyu.com/koga/index.html"],
  ["03","JR Bus Kanto - Bus cadangan Higashiyamata/Koga","https://www.jrbuskanto.co.jp"],
  ["04","Nikko Toshogu - Jam & tiket resmi","https://toshogu.jp/pages/25/"],
  ["05","JR Bus Kanto rute 51 - Jadwal Higashiyamata","https://www.jrbuskanto.co.jp"],
  ["06","9h nine hours Hamamatsucho - Agoda & Info Properti","https://ninehours.co.jp"],
  ["07","Zojo-ji - Joya no Kane","https://www.zojoji.or.jp"],
  ["08-09","Suehirotei - Tiket & program Tahun Baru","https://suehirotei.com"],
  ["10","Shochiku - Kabuki-za Januari 2027","https://www.kabuki-bito.jp"],
  ["11-12","Edo-Tokyo Museum (Buka 4 Jan) & Tiket","https://www.edo-tokyo-museum.or.jp"],
  ["13","Kotoku-in - Jam & tarif Daibutsu","https://www.kotoku-in.jp"],
  ["14","Hasedera - Jam & tiket","https://www.hasedera.jp"],
  ["15-16","ART HOTEL Narita - Shuttle, Biyu & Sarapan","https://iconia.co.jp"],
  ["17-18","JR East Welcome Suica, Utsunomiya/Mito Line & Keisei Narita","https://www.jreast.co.jp"],
  ["19-29","JNTO, GO TOKYO, T's Tantan, Kondo & Narita","https://www.gotokyo.org"],
  ["31 & 41-43","Kunaicho - Sambutan Tahun Baru 2 Jan 2027 (resmi)","https://www.kunaicho.go.jp/en/visit/greeting/sanga01.html"],
  ["31b","Kunaicho - Peta Resmi 新年一般参賀 案内図 Reiwa 9 (PDF)", "https://www.kunaicho.go.jp/wp-content/uploads/2026/11/sanga-map9.pdf"],
  ["44-49","Shinjuku Gyoen, Tocho, Tsukiji, Toyosu & Senkyaku Banrai","https://www.toyosu-senkyakubanrai.jp"],
  ["50-56","GO TOKYO Kawasan & Yokohama Chinatown","https://www.yokohamajapan.com"]
];

const SKEY = "jwfg_zen_pwa_v29";
let st = {
  light:true, page:"page-schedule", heroIdx:0, day:1,
  done:{}, notes:{}, corr:"ibaraki", stIdx:0,
  suica:3000, fx:9.0, exps:[],
  bag:{ p1:true, p2:true, p3:true, p4:true, p5:true, p6:true, p7:true },
  refs:{ narita:"ART HOTEL Narita · Ref 1758916550 (4-5 Jan · Biyu + Sarapan)", ueno:"", flight:"", sos:"" },
  hotels:[
    { id:"h_koga_higashiyamata", name:"Rumah Kawan · 1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang", provider:"Host Kawan", dates:"27 Des - 31 Des 2026 (4 Malam)", ref:"〒306-0112", note:"Alamat: 1815-506 Higashiyamata, Koga, Ibaraki 306-0112, Jepang (〒306-0112 茨城県古河市東山田1815-506). Basecamp awal tiba dari Narita (27 Des malam) sampai berangkat pagi ke Tokyo (31 Des pagi). Antar-jemput mobil kawan di Stasiun Koga (JR Utsunomiya Line); cadangan bus JR Bus Kanto rute 51 Higashiyamata ↔ Stasiun Koga ¥570, cek jadwal akhir tahun." },
    { id:"h_friend_tokyo", name:"Rumah Teman · 2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang", provider:"Host Teman", dates:"31 Des 2026 - 1 Jan 2027 (1 Malam)", ref:"〒143-0011", note:"Alamat: 2-chōme-30 Ōmorihonchō, Ota City, Tokyo 143-0011, Jepang. Menginap malam Tahun Baru (31 Des - 1 Jan) setelah Zojo-ji Joya no Kane; koordinasikan jam titip & ambil ransel sebelum ke 9h Hamamatsucho." },
    { id:"h_9h_hamamatsucho", name:"9h nine hours Hamamatsucho (ナインアワーズ浜松町)", provider:"Agoda / Booking.com", dates:"1 Jan - 4 Jan 2027 (3 Malam)", ref:"1801710619 / 5238062011", note:"Kapsul Khusus Pria Bebas Asap Rokok · 1-25-20 Hamamatsucho, Minato-ku, Tokyo 105-0013 · WiFi gratis · Bayar nanti ~¥10.593 (+ pajak kota saat check-in) · Batal gratis sebelum 31 Des 2026 · Wajib tunjukkan paspor/ID berfoto & alamat saat check-in." },
    { id:"h_art", name:"ART HOTEL Narita (成田)", provider:"Voucher", dates:"4 Jan - 5 Jan 2027 (1 Malam)", ref:"1758916550", note:"Garden Twin Lake View + Biyu Hot Springs Spa + Sarapan buffet (06.30-10.00) + Shuttle gratis T2 Halte 26 / T1 Halte 16 (~30-35 mnt). Pembatalan gratis < 7 Des 2026." }
  ],
  editingHotelId: null,
  tickets: [
    { id:"tk_ze603", title:"Eastar Jet ZE603 (ICN T1 -> NRT T3)", provider:"Penerbangan", day:1, code:"ZE603", note:"27 Des 2026 · 15.20 - 17.45 (cek e-ticket & bagasi terbaru).", imgData:"" },
    { id:"tk_yp732", title:"Penerbangan Pulang YP732 (NRT T2 -> ICN T1)", provider:"Penerbangan", day:10, code:"YP732", note:"5 Jan 2027 · 12.30 - 15.20 (target tiba NRT T2 ~09.30 via shuttle).", imgData:"" }
  ],
  lastScan: null,
  stNotes: {},
  stamps: {},
  prep: {},
  furi: true,
  customSlots: {},
  sub:"exits"
};
/* ---------- Helpers: escaping, URL safety, state validation ---------- */
const IS_ANDROID_APP = !!(window.AndroidBridge) || /JapanWinterGuideApp/.test(navigator.userAgent || "");
function esc(v){
  return String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}
function safeUrl(u){
  try {
    const url = new URL(String(u || ""), location.href);
    return (url.protocol === "https:" || url.protocol === "http:") ? url.href : "#";
  } catch(e){ return "#"; }
}
function safeImg(u){
  const v = String(u || "");
  return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v) ? v : "";
}
function isPlainObj(v){ return !!v && typeof v === "object" && !Array.isArray(v); }
function asStr(v, max=2000){ return typeof v === "string" ? v.slice(0, max) : (v == null ? "" : String(v).slice(0, max)); }
function asInt(v, lo, hi, dflt){
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt;
}
function boolMap(v){
  const out = {};
  if (isPlainObj(v)) for (const [k,val] of Object.entries(v)) out[String(k).slice(0,80)] = !!val;
  return out;
}
function strMap(v){
  const out = {};
  if (isPlainObj(v)) for (const [k,val] of Object.entries(v)) out[String(k).slice(0,80)] = asStr(val, 1000);
  return out;
}
/* Repair/validate any state coming from localStorage or an imported backup.
   A malformed backup must never brick the app on every launch. */
function normalizeState(raw, base){
  const out = { ...base };
  if (!isPlainObj(raw)) return out;
  if (typeof raw.light === "boolean") out.light = raw.light;
  if (["page-schedule","page-map","page-food","page-budget","page-more"].includes(raw.page)) out.page = raw.page;
  out.heroIdx = asInt(raw.heroIdx, 0, HERO_SLIDES.length - 1, 0);
  out.day = asInt(raw.day, 1, DAYS.length, 1);
  out.done = boolMap(raw.done);
  out.notes = strMap(raw.notes);
  if (CORRIDORS[raw.corr]) out.corr = raw.corr;
  out.stIdx = asInt(raw.stIdx, 0, (CORRIDORS[out.corr] || CORRIDORS.ibaraki).stations.length - 1, 0);
  out.suica = asInt(raw.suica, 0, 20000, 3000);
  out.fx = [8.5, 9.0, 10.0].includes(Number(raw.fx)) ? Number(raw.fx) : 9.0;
  out.exps = (Array.isArray(raw.exps) ? raw.exps : []).filter(isPlainObj).map(e => ({
    id: asStr(e.id, 40) || String(Date.now()),
    dayIdx: asInt(e.dayIdx, 0, DAYS.length - 1, 0),
    cat: asStr(e.cat, 40) || "Makan",
    amt: asInt(e.amt, 0, 10000000, 0),
    note: asStr(e.note, 200), img: safeImg(e.img)
  })).filter(e => e.amt > 0).slice(0, 500);
  out.bag = { ...base.bag, ...boolMap(raw.bag) };
  out.refs = { ...base.refs };
  if (isPlainObj(raw.refs)) for (const k of Object.keys(out.refs)) out.refs[k] = asStr(raw.refs[k], 500);
  out.hotels = (Array.isArray(raw.hotels) ? raw.hotels : base.hotels).filter(isPlainObj).map(h => ({
    id: asStr(h.id, 60) || ("h_" + Math.random().toString(36).slice(2, 9)),
    name: asStr(h.name, 300), provider: asStr(h.provider, 80),
    dates: asStr(h.dates, 120), ref: asStr(h.ref, 120),
    note: asStr(h.note, 1000), imgData: safeImg(h.imgData)
  })).filter(h => h.name).slice(0, 100);
  /* Migrasi akomodasi 27-31 Des: Ishige/Jōsō lama diganti total ke
     Higashiyamata, Koga. Hanya kartu lama itu yang diperbarui;
     pengeluaran, catatan, dan data lain tidak disentuh. */
  out.hotels = out.hotels.map(h => {
    const isOldBase = h.id === "h_joso_ishige" ||
      /1425-4 Shinishige|300-2706/.test(h.name + " " + h.ref + " " + h.note);
    if (!isOldBase) return h;
    const fresh = (base.hotels || []).find(x => x.id === "h_koga_higashiyamata") || {};
    return { ...h, id:"h_koga_higashiyamata", name:fresh.name || h.name,
      provider:fresh.provider || h.provider, dates:fresh.dates || h.dates,
      ref:fresh.ref || h.ref, note:fresh.note || h.note };
  });
  out.tickets = (Array.isArray(raw.tickets) ? raw.tickets : base.tickets).filter(isPlainObj).map(t => ({
    id: asStr(t.id, 60) || ("tk_" + Math.random().toString(36).slice(2, 9)),
    title: asStr(t.title, 300), provider: asStr(t.provider, 80),
    day: asInt(t.day, 1, DAYS.length, 1), code: asStr(t.code, 120),
    note: asStr(t.note, 1000), imgData: safeImg(t.imgData)
  })).filter(t => t.title).slice(0, 100);
  out.editingHotelId = (typeof raw.editingHotelId === "string" && out.hotels.some(h => h.id === raw.editingHotelId))
    ? raw.editingHotelId : null;
  out.lastScan = isPlainObj(raw.lastScan) ? {
    kind: ["hotel","ticket","auto"].includes(raw.lastScan.kind) ? raw.lastScan.kind : "auto",
    provider: asStr(raw.lastScan.provider, 80) || "Voucher / Web",
    title: asStr(raw.lastScan.title, 300), dates: asStr(raw.lastScan.dates, 120),
    code: asStr(raw.lastScan.code, 120), day: asInt(raw.lastScan.day, 1, DAYS.length, 1),
    amountJpy: asInt(raw.lastScan.amountJpy, 0, 10000000, 0),
    tokens: (Array.isArray(raw.lastScan.tokens) ? raw.lastScan.tokens : []).map(t => asStr(t, 40)).filter(Boolean).slice(0, 8),
    summary: asStr(raw.lastScan.summary, 500), rawText: asStr(raw.lastScan.rawText, 5000),
    preview: safeImg(raw.lastScan.preview), fileName: asStr(raw.lastScan.fileName, 200),
    committed: !!raw.lastScan.committed
  } : null;
  out.stNotes = strMap(raw.stNotes);
  out.stamps = boolMap(raw.stamps);
  out.prep = boolMap(raw.prep);
  if (typeof raw.furi === "boolean") out.furi = raw.furi;
  out.customSlots = {};
  if (isPlainObj(raw.customSlots)) {
    for (const [k, arr] of Object.entries(raw.customSlots)) {
      const day = asInt(k, 1, DAYS.length, 0);
      if (!day || !Array.isArray(arr)) continue;
      out.customSlots[day] = arr.filter(isPlainObj).map(x => ({
        id: asStr(x.id, 60) || ("cs_" + Math.random().toString(36).slice(2, 9)),
        t: asStr(x.t, 80), n: asStr(x.n, 300),
        b: ["ok","warn","red","gold"].includes(x.b) ? x.b : "gold",
        bt: asStr(x.bt, 80), d: asStr(x.d, 1000), m: safeUrl(x.m)
      })).filter(x => x.n).slice(0, 50);
    }
  }
  if (["exits","kana","alternatives","logistics","onebag","planb","backup","sources"].includes(raw.sub)) out.sub = raw.sub;
  return out;
}

let _hadSavedState = false;
try {
  const raw = JSON.parse(localStorage.getItem(SKEY) || "null");
  if (isPlainObj(raw)) { _hadSavedState = true; st = normalizeState(raw, st); }
} catch(e){}
if (!_hadSavedState && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) st.light = false;

let _saveWarned = false;
function save(){
  try { localStorage.setItem(SKEY, JSON.stringify(st)); return true; }
  catch(e){
    /* Quota full (usually voucher photos): retry without preview images so
       the rest of the data (budget, notes, bookings) still persists. */
    try {
      const slim = JSON.parse(JSON.stringify(st));
      if (slim.lastScan) slim.lastScan.preview = "";
      (slim.hotels || []).forEach(h => h.imgData = "");
      (slim.tickets || []).forEach(t => t.imgData = "");
      localStorage.setItem(SKEY, JSON.stringify(slim));
      if (!_saveWarned) { _saveWarned = true; toast("Penyimpanan penuh: foto voucher tidak ikut tersimpan, data lain aman"); }
      return true;
    } catch(e2){
      if (!_saveWarned) { _saveWarned = true; toast("Gagal menyimpan: penyimpanan perangkat penuh"); }
      return false;
    }
  }
}
function toast(m){
  const t = document.getElementById("toast");
  t.textContent = m; t.classList.add("show");
  clearTimeout(window._tt); window._tt = setTimeout(()=>t.classList.remove("show"), 1900);
}

function findJapaneseVoice(){
  if (!("speechSynthesis" in window) || !window.speechSynthesis.getVoices) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return (
    voices.find(v => /^ja[-_]JP$/i.test(v.lang || "")) ||
    voices.find(v => /^ja$/i.test(v.lang || "")) ||
    voices.find(v => /japanese|日本語/i.test(v.name || "")) ||
    null
  );
}

function speakJapanese(text, label){
  const clean = String(text || "").replace(/[／・·]/g, "、").trim();
  if (!clean) return;
  if (!("speechSynthesis" in window)) {
    toast("Perangkat tidak mendukung sintesis suara");
    return;
  }
  try {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    const jpVoice = findJapaneseVoice();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "ja-JP";
    utter.rate = 0.9;
    utter.pitch = 1.0;
    if (jpVoice) {
      utter.voice = jpVoice;
      utter.lang = jpVoice.lang || "ja-JP";
    }
    utter.onstart = () => toast(label ? `Audio JP: ${label}` : "Audio JP diputar");
    utter.onerror = () => toast("Gagal memutar suara Jepang; cek paket suara ja-JP di pengaturan TTS HP");
    window.speechSynthesis.speak(utter);
  } catch (err) {
    toast("Gagal memutar audio bahasa Jepang");
  }
}

if ("speechSynthesis" in window && window.speechSynthesis.addEventListener) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    findJapaneseVoice();
  });
}

function copyStr(txt, msg){
  const done = ok => toast(ok ? (msg || "Disalin!") : "Gagal menyalin; salin manual teksnya");
  try {
    if (window.AndroidBridge && window.AndroidBridge.copyText) {
      window.AndroidBridge.copyText(String(txt)); done(true); return;
    }
  } catch(e){}
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(String(txt)).then(() => done(true)).catch(() => copyFallback(txt, done));
    return;
  }
  copyFallback(txt, done);
}
function copyFallback(txt, done){
  const ta = document.createElement("textarea");
  ta.value = txt; ta.style.position="fixed"; ta.style.left="-9999px";
  document.body.appendChild(ta); ta.focus(); ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch(e){}
  document.body.removeChild(ta);
  done(ok);
}
/* Save a text file: native bridge inside the APK (blob downloads do not work
   in Android WebView), Blob download in a regular browser. */
function saveTextFile(name, mime, content){
  try {
    if (window.AndroidBridge && window.AndroidBridge.saveFile) {
      const b64 = btoa(unescape(encodeURIComponent(content)));
      window.AndroidBridge.saveFile(name, mime, b64);
      return true;
    }
  } catch(e){}
  try {
    const blob = new Blob([content], { type: mime });
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = u; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(u), 800);
    return true;
  } catch(e){ return false; }
}

let curExt = "";
function openExt(url, title){
  const safe = safeUrl(url);
  if (safe === "#") { toast("Tautan tidak valid"); return; }
  curExt = safe;
  document.getElementById("ext-title").textContent = title || "Tautan Eksternal";
  document.getElementById("ext-url").textContent = safe;
  document.getElementById("ext-link").href = safe;
  try {
    if (window.AndroidBridge && window.AndroidBridge.openExternal) {
      window.AndroidBridge.openExternal(safe);
      document.getElementById("ext-strip").classList.remove("open");
      return;
    }
  } catch(e){}
  let win = null;
  try { win = window.open(safe, "_blank", "noopener,noreferrer"); } catch(e){}
  /* Only show the fallback strip when the popup was actually blocked,
     otherwise the user gets two copies of the same page. */
  document.getElementById("ext-strip").classList.toggle("open", !win);
}

let autoPlayTimer = null;
function renderHeroCarousel(){
  const track = document.getElementById("hero-track");
  if (!track) return;
  track.innerHTML = HERO_SLIDES.map((s, i)=>{
    let secBtn = "";
    if (s.secUrl) secBtn = `<button type="button" class="btn btn-sm" data-act="ext" data-t="${String(s.title||'').replace(/"/g,'&quot;')}" data-u="${s.secUrl}">${s.secText}</button>`;
    else if (s.secSos) secBtn = `<button type="button" class="btn btn-sm" data-act="sos" data-k="${s.secSos}">${s.secText}</button>`;
    else if (s.secSub) secBtn = `<button type="button" class="btn btn-sm" data-act="sub" data-s="${s.secSub}">${s.secText}</button>`;
    else if (s.secTab) secBtn = `<button type="button" class="btn btn-sm" data-act="tab" data-p="${s.secTab}">${s.secText}</button>`;

    return `
      <div class="slide-card" data-slide-i="${i}">
        <div class="slide-visual">
          <div class="slide-head-jp">
            <span class="slide-kicker">${s.kicker}</span>
            <span class="jp-kanji-stamp">${s.jp}</span>
          </div>
          <div class="slide-h">${s.title}</div>
          <div class="slide-spec">${s.spec}</div>
        </div>
        <div class="slide-p">${s.desc}</div>
        <div class="row">
          <button type="button" class="btn btn-sm btn-matcha" data-act="${s.btnAct}" data-v="${s.btnVal}" data-p="${s.btnVal}" data-d="${s.btnVal}">${s.btnText}</button>
          ${secBtn}
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("hero-dots").innerHTML = HERO_SLIDES.map((_, i)=>`
    <button type="button" class="dot-b ${i===st.heroIdx?'active':''}" data-act="go-hero" data-i="${i}" aria-label="Slide ${i+1}"></button>
  `).join("");
}

function goHeroSlide(idx, smooth=true){
  const total = HERO_SLIDES.length;
  st.heroIdx = ((idx % total) + total) % total;
  save();
  const track = document.getElementById("hero-track");
  if (track && track.children[st.heroIdx]) track.scrollTo({ left: track.children[st.heroIdx].offsetLeft - track.offsetLeft, behavior: smooth ? "smooth" : "auto" });
  document.querySelectorAll("#hero-dots .dot-b").forEach((d, i)=> d.classList.toggle("active", i === st.heroIdx));
}

function toggleAutoPlay(){
  const btn = document.getElementById("auto-btn");
  if (autoPlayTimer) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
    btn.textContent = "▶";
    btn.classList.remove("active");
    toast("Putar otomatis dijeda");
  } else {
    btn.textContent = "❚❚";
    btn.classList.add("active");
    toast("Geser otomatis aktif");
    autoPlayTimer = setInterval(()=>{
      if (document.hidden || st.page !== "page-schedule") return;
      if (document.getElementById("sos-bg")?.classList.contains("open")) return;
      goHeroSlide(st.heroIdx + 1);
    }, 4200);
  }
}

document.getElementById("hero-track")?.addEventListener("scroll", e=>{
  const tr = e.target;
  if (!tr.clientWidth || !tr.children.length) return;
  let idx = 0, best = Infinity;
  [...tr.children].forEach((ch, i) => {
    const d = Math.abs((ch.offsetLeft - tr.offsetLeft) - tr.scrollLeft);
    if (d < best) { best = d; idx = i; }
  });
  if (idx !== st.heroIdx && idx >= 0 && idx < HERO_SLIDES.length) {
    st.heroIdx = idx;
    save();
    document.querySelectorAll("#hero-dots .dot-b").forEach((d, i)=> d.classList.toggle("active", i === st.heroIdx));
  }
}, { passive: true });


const DAY_HEADLINES = {
  1: { kicker:"令和八年十二月二十七日・日曜日", vertical:"古河到着",
       html:'<ruby>空<rt>そら</rt></ruby>から<ruby>古河<rt>こが</rt></ruby>へ、<br><ruby>冬<rt>ふゆ</rt></ruby>の<ruby>始<rt>はじ</rt></ruby>まり。',
       subJp:"大素・仁川・成田・古河", subId:"Dari Daeso menyeberang langit ke Koga. Hari pertama, awal perjalanan musim dingin.",
       meta:["第一日","十二月二十七日","古河"] },
  2: { kicker:"令和八年十二月二十八日・月曜日", vertical:"古河散策",
       html:'<ruby>川<rt>かわ</rt></ruby>と<ruby>城<rt>しろ</rt></ruby>と、<br><ruby>湯<rt>ゆ</rt></ruby>の<ruby>香<rt>かお</rt></ruby>り。',
       subJp:"利根川・関宿城・温泉", subId:"Sungai, kastel, dan aroma air panas. Hari santai menyusuri Koga dan sekitarnya.",
       meta:["第二日","十二月二十八日","古河"] },
  3: { kicker:"令和八年十二月二十九日・火曜日", vertical:"日光東照宮",
       html:'<ruby>山<rt>やま</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>、<br><ruby>金<rt>きん</rt></ruby>の<ruby>門<rt>もん</rt></ruby>。',
       subJp:"日光・東照宮・神橋", subId:"Musim dingin di pegunungan Nikko. Gerbang emas Yomeimon dan Jembatan Shinkyo.",
       meta:["第三日","十二月二十九日","日光"] },
  4: { kicker:"令和八年十二月三十日・水曜日", vertical:"豊洲・浅草",
       html:'<ruby>市場<rt>いちば</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>、<br><ruby>浅草<rt>あさくさ</rt></ruby>の<ruby>昼<rt>ひる</rt></ruby>。',
       subJp:"豊洲・築地・浅草", subId:"Pagi di pasar Toyosu dan Tsukiji, siang berjalan di Asakusa, lalu pulang ke Koga.",
       meta:["第四日","十二月三十日","東京"] },
  5: { kicker:"令和八年十二月三十一日・木曜日", vertical:"大晦日",
       html:'<ruby>除夜<rt>じょや</rt></ruby>の<ruby>鐘<rt>かね</rt></ruby>、<br><ruby>東京<rt>とうきょう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>。',
       subJp:"お台場・増上寺・年越し", subId:"Lonceng malam tahun baru di Zojo-ji. Menutup tahun di tepi Teluk Tokyo.",
       meta:["第五日","十二月三十一日","東京"] },
  6: { kicker:"令和九年一月一日・金曜日", vertical:"元日東京",
       html:'<ruby>森<rt>もり</rt></ruby>と<ruby>街<rt>まち</rt></ruby>と、<br><ruby>新年<rt>しんねん</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>。',
       subJp:"明治神宮・表参道・都庁", subId:"Hutan Meiji, jalanan Omotesando, dan cahaya tahun baru dari dek Tocho.",
       meta:["第六日","一月一日","東京"] },
  7: { kicker:"令和九年一月二日・土曜日", vertical:"新年一般参賀",
       html:'<ruby>皇居<rt>こうきょ</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>、<br><ruby>静<rt>しず</rt></ruby>かな<ruby>祝賀<rt>しゅくが</rt></ruby>。',
       subJp:"二重橋・長和殿・午前十時十分", subId:"Pagi di Istana Kekaisaran. Sambutan Tahun Baru penampilan pertama pukul 10.10 lewat Gerbang Utama Nijubashi.",
       meta:["第七日","一月二日","皇居"] },
  8: { kicker:"令和九年一月三日・日曜日", vertical:"箱根湯治",
       html:'<ruby>箱根<rt>はこね</rt></ruby>の<ruby>湯<rt>ゆ</rt></ruby>、<br><ruby>山<rt>やま</rt></ruby>の<ruby>静<rt>しず</rt></ruby>けさ。',
       subJp:"新幹線・小田原・天山湯治郷", subId:"Shinkansen ke Odawara dan onsen lembah yang tenang di Hakone. Kamakura dibatalkan karena hatsumode sangat ramai.",
       meta:["第八日","一月三日","鎌倉"] },
  9: { kicker:"令和九年一月四日・月曜日", vertical:"江戸・成田",
       html:'<ruby>江戸<rt>えど</rt></ruby>の<ruby>記憶<rt>きおく</rt></ruby>、<br><ruby>成田<rt>なりた</rt></ruby>の<ruby>湯<rt>ゆ</rt></ruby>。',
       subJp:"江戸東京博物館・成田の夜", subId:"Kenangan Edo di museum, lalu malam terakhir berendam dan beristirahat di Narita.",
       meta:["第九日","一月四日","成田"] },
  10: { kicker:"令和九年一月五日・火曜日", vertical:"帰路",
       html:'<ruby>最後<rt>さいご</rt></ruby>の<ruby>一歩<rt>いっぽ</rt></ruby>、<br><ruby>帰路<rt>きろ</rt></ruby>へ。',
       subJp:"成田・仁川・大素", subId:"Satu ketukan terakhir Welcome Suica, lalu pulang ke Daeso. Perjalanan selesai, kenangan tinggal.",
       meta:["第十日","一月五日","帰路"] }
};
function renderMasthead(dayNum){
  const h = DAY_HEADLINES[dayNum];
  if (!h) return;
  const set = (id, val, isHtml) => { const el = document.getElementById(id); if (el) { if (isHtml) el.innerHTML = val; else el.textContent = val; } };
  set("jp-mast-kicker", h.kicker);
  set("jp-headline", h.html, true);
  set("jp-mast-sub-jp", h.subJp);
  set("jp-mast-sub-id", h.subId);
  set("jp-vertical", h.vertical);
  const meta = document.getElementById("jp-mast-meta");
  if (meta) meta.innerHTML = h.meta.map((m,i)=> (i? "<i></i>" : "") + "<span>" + m + "</span>").join("");
  const shell = document.getElementById("jp-masthead");
  if (shell) shell.setAttribute("aria-label", h.subJp);
}

function renderSchedule(){
  document.getElementById("q-suica-sub").textContent = `Saldo ¥${st.suica.toLocaleString("id-ID")}`;
  const chipsHtml = DAYS.map(x=>`
    <button type="button" class="day-chip ${st.day===x.d?'active':''}" data-act="day" data-d="${x.d}">D${String(x.d).padStart(2,"0")} · ${x.dt.slice(0,6)}</button>
  `).join("");
  ["day-chips-top","day-chips"].forEach(id=>{
    const el = document.getElementById(id);
    if (!el) return;
    const sl = el.scrollLeft;
    el.innerHTML = chipsHtml;
    el.scrollLeft = sl;
    const act = el.querySelector(".day-chip.active");
    if (act) el.scrollLeft = Math.max(0, act.offsetLeft - el.clientWidth/2 + act.clientWidth/2);
  });

  const cur = DAYS.find(x=>x.d===st.day) || DAYS[0];
  renderMasthead(cur.d);
  const jpyTotal = cur.tr + cur.fd + cur.at;
  const noteVal = st.notes[cur.d] || "";

  const extraDaySlots = (st.customSlots && Array.isArray(st.customSlots[cur.d])) ? st.customSlots[cur.d] : [];
  const mergedSlots = [...cur.slots, ...extraDaySlots];
  const slotsHtml = mergedSlots.map(s=>{
    const chk = !!st.done[s.id];
    const tc = s.b==="ok"?"tag-ok":(s.b==="warn"?"tag-warn":(s.b==="red"?"tag-red":"tag-gold"));
    return `
      <div class="slot ${chk?'done':''}">
        <div class="slot-top">
          <input type="checkbox" ${chk?'checked':''} data-act="done" data-id="${s.id}">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="slot-tm">${esc(s.t)}</span>
              <span class="tag ${tc}">${esc(s.bt)}</span>
            </div>
            <div class="slot-nm">${esc(s.n)}</div>
            <div class="slot-ds">${esc(s.d)}</div>
            <div class="row" style="margin-top:7px;">
              <button type="button" class="btn btn-sm" data-act="ext" data-t="${esc(s.n)}" data-u="${esc(safeUrl(s.m))}">Peta</button>
              ${s.x ? `<button type="button" class="btn btn-sm btn-hanko" data-act="ext" data-t="${esc(s.xl || 'Tautan Resmi')}" data-u="${esc(safeUrl(s.x))}">${esc(s.xl || 'Tautan Resmi')}</button>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("day-detail").innerHTML = `
    <div class="card">
      <div class="card-hd">
        <div>
          <strong style="font-size:15px;">DAY ${String(cur.d).padStart(2,"0")} / ${cur.w.toUpperCase()} · ${cur.dt} — ${cur.ti}</strong>
          <div style="font-size:12px;color:var(--sumi);">Akomodasi: <strong>${cur.stay}</strong> · Fokus: ${cur.focus}</div>
        </div>
        <span class="tag tag-gold">KRW ${cur.krw.toLocaleString("id-ID")} (¥${jpyTotal.toLocaleString("id-ID")})</span>
      </div>

      ${slotsHtml}

      ${cur.d === 5 ? `
      <div class="note-box" style="border-left-color:var(--hanko);">
        <strong style="color:var(--hanko);">📸 6 Spot Foto Tokyo Tower (Peta & Koordinat)</strong>
        <div style="display:grid;gap:6px;margin-top:6px;">
          ${[
            ["Spot 1 · Shiba Park / Sisi Timur", "35.656226, 139.748226", "Framing menara di antara pepohonan taman & gedung kaca."],
            ["Spot 2 · Trotoar Malam Akabanebashi", "35.653083, 139.745201", "Trotoar lurus menghadap menara menyala di malam hari (dekat 7-Eleven)."],
            ["Spot 3 · Tangga Parkir Bawah Tanah", "35.657059, 139.745761", "Tangga dinding beton ikonik di seberang Tokyo Tower / Tofuya Ukai."],
            ["Spot 4 · Reiyukai Shakaden (Kamiyacho)", "35.662218, 139.741905", "Komposisi atap piramida gelap dengan puncak Tokyo Tower di belakangnya."],
            ["Spot 5 · Tikungan Jalan Shiba", "35.6580261, 139.7440429", "Sudut jalan lingkungan lama dengan tiang listrik & gerbang kuil."],
            ["Spot 6 · Gang Sempit Sisi Barat", "35.658421, 139.743677", "Lorong sempit mengarah langsung ke rangka baja merah-putih."]
          ].map(([lbl, coord, desc]) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding:5px 7px;background:var(--paper);border:1px solid var(--rule);border-radius:8px;">
              <div style="flex:1;min-width:170px;">
                <div style="font-weight:700;font-size:11.5px;">${lbl}</div>
                <div style="font-size:10.5px;color:var(--sumi);">${desc} (<code>${coord}</code>)</div>
              </div>
              <div class="row">
                <button type="button" class="btn btn-sm" data-act="copy-txt" data-txt="${coord}">Salin GPS</button>
                <button type="button" class="btn btn-sm btn-kincha" data-act="ext" data-t="${lbl}" data-u="https://www.google.com/maps/search/${encodeURIComponent(coord)}">Maps</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>` : ''}
      <div class="note-box"><strong>Move Smart / Transportasi</strong>${cur.move}</div>
      <div class="note-box"><strong>Food Finder / Tanpa Babi</strong>${cur.food}</div>
      <div class="note-box planb"><strong>Plan B / Jika Berubah</strong>${cur.planb}</div>

      <div style="margin-top:9px;padding-top:8px;border-top:1px dashed var(--rule);font-size:11.5px;color:var(--sumi);">
        Alokasi: Transport ¥${cur.tr.toLocaleString("id-ID")} · Makan ¥${cur.fd.toLocaleString("id-ID")} · Atraksi ¥${cur.at.toLocaleString("id-ID")} · Total KRW ${cur.krw.toLocaleString("id-ID")} (semua angka adalah alokasi perencanaan).
      </div>

      <div style="margin-top:8px;">
        <div class="row">
          <input type="text" id="d-note-in" value="${esc(noteVal)}" placeholder="Catatan pribadimu untuk Hari ${cur.d}..." style="flex:1;">
          <button type="button" class="btn btn-sm btn-matcha" data-act="save-note" data-d="${cur.d}">Simpan</button>
        </div>
      </div>
    </div>
  `;
}


const ROUTE_STATIONS = [
  ["成田空港第2・第3ビル","Narita T2/3"],["古河","Koga"],["小山","Oyama"],["上野","Ueno"],
  ["日光","Nikko"],["宇都宮","Utsunomiya"],["浅草","Asakusa"],["東京","Tokyo"],
  ["浜松町","Hamamatsucho"],["新橋","Shimbashi"],["品川","Shinagawa"],["新宿","Shinjuku"],
  ["渋谷","Shibuya"],["池袋","Ikebukuro"],["北千住","Kita-Senju"],["豊洲","Toyosu"],
  ["鎌倉","Kamakura"],["長谷","Hase"],["横浜","Yokohama"],["成田","Narita"]
];
const ROUTE_PRESETS = [
  ["成田空港第2・第3ビル","古河","2026-12-27T19:15"],
  ["古河","日光","2026-12-29T07:30"],
  ["古河","浅草","2026-12-30T07:00"],
  ["浜松町","鎌倉","2027-01-03T07:30"],
  ["上野","成田空港第2・第3ビル","2027-01-04T15:00"]
];
function initRoutePlanner(){
  const from = document.getElementById("route-from"), to = document.getElementById("route-to");
  if (!from || !to || from.options.length) return;
  const opts = ROUTE_STATIONS.map(([jp,en])=>`<option value="${jp}">${jp} · ${en}</option>`).join("");
  from.innerHTML = opts; to.innerHTML = opts;
  from.value = ROUTE_PRESETS[0][0]; to.value = ROUTE_PRESETS[0][1];
}
function routeParts(){
  initRoutePlanner();
  const from = document.getElementById("route-from")?.value || "古河";
  const to = document.getElementById("route-to")?.value || "東京";
  const when = document.getElementById("route-when")?.value || "2026-12-27T18:30";
  const [date, time] = when.split("T");
  const [y,m,d] = (date || "2026-12-27").split("-");
  const [hh,mm] = (time || "08:00").split(":");
  return { from, to, y, m, d, hh, mm };
}
function openRouteApp(app){
  const r = routeParts();
  const enc = encodeURIComponent;
  if (app === "yahoo") {
    openExt(`https://transit.yahoo.co.jp/search/result?from=${enc(r.from)}&to=${enc(r.to)}&y=${r.y}&m=${r.m}&d=${r.d}&hh=${r.hh}&m1=${r.mm[0]}&m2=${r.mm[1]}&type=1&ticket=ic&expkind=1&userpass=1&ws=3&s=0&al=1&shin=1&ex=1&hb=1&lb=1&sr=1`, "Yahoo! 乗換案内");
  } else if (app === "google") {
    openExt(`https://www.google.com/maps/dir/?api=1&origin=${enc(r.from + "駅")}&destination=${enc(r.to + "駅")}&travelmode=transit`, "Google Maps Transit");
  } else if (app === "jorudan") {
    openExt(`https://www.jorudan.co.jp/norikae/cgi/nori.cgi?eki1=${enc(r.from)}&eki2=${enc(r.to)}&Dym=${r.y}${r.m}&Ddd=${r.d}&Dhh=${r.hh}&Dmn=${r.mm}&Cway=0&Cfp=1&Czu=2&S.x=42&S.y=18&S=検索&Csg=1`, "ジョルダン乗換案内");
  } else if (app === "navitime") {
    copyStr(`${r.from} → ${r.to} · ${r.y}-${r.m}-${r.d} ${r.hh}:${r.mm}`, "Rute disalin, tempel di NAVITIME");
    openExt("https://japantravel.navitime.com/en/area/jp/route/", "NAVITIME Route Search");
  }
}
function shareTripApp(app){
  const text = "冬の関東を、静かに歩く。Japan Winter Field Guide — Koga · Tokyo · Hakone, 27 Des 2026–5 Jan 2027. Sambutan Tahun Baru Kaisar 2 Jan, Hakone 3 Jan. #JapanWinter #Kanto #Hakone #Tokyo";
  if (app === "share") {
    if (navigator.share) { navigator.share({ title:"Japan Winter Field Guide", text }).catch(()=>{}); }
    else copyStr(text, "Ringkasan perjalanan disalin");
  } else if (app === "facebook") {
    copyStr(text, "Teks disalin, tempel di Facebook");
    if (/^https?:$/.test(location.protocol)) openExt("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(location.href), "Bagikan ke Facebook");
    else openExt("https://www.facebook.com/", "Facebook");
  } else if (app === "instagram") {
    copyStr(text, "Caption disalin, tempel di Instagram");
    openExt("https://www.instagram.com/", "Instagram");
  } else if (app === "trip") {
    openExt("https://www.trip.com/trains/", "Trip.com Trains");
  } else if (app === "gmaps") {
    openExt("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("東京駅"), "Google Maps");
  } else if (app === "gtranslate") {
    openExt("https://translate.google.com/?sl=ja&tl=id&op=translate", "Google Translate JP→ID");
  }
}


/* ===== Mode Hari-H, offline, darurat, kereta terakhir, cuaca, sholat, stamp ===== */
const TRIP_START = "2026-12-27";
function jstParts(){
  const f = new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false});
  const o = {}; f.formatToParts(new Date()).forEach(x=>o[x.type]=x.value);
  return { date:`${o.year}-${o.month}-${o.day}`, hh:parseInt(o.hour,10)%24, mm:parseInt(o.minute,10) };
}
function tripDayToday(){
  const { date } = jstParts();
  const diff = Math.round((Date.parse(date+"T00:00:00Z") - Date.parse(TRIP_START+"T00:00:00Z")) / 86400000);
  return (diff >= 0 && diff < 10) ? diff + 1 : 0;
}
function slotStartMin(t){
  const m = String(t||"").match(/(\d{1,2})[.:](\d{2})/);
  return m ? parseInt(m[1],10)*60 + parseInt(m[2],10) : null;
}
function renderHariH(){
  const el = document.getElementById("harih-card");
  if (!el) return;
  const today = tripDayToday();
  const { hh, mm } = jstParts();
  const nowMin = hh*60 + mm;
  const online = navigator.onLine;
  let body = "";
  if (today) {
    const cur = DAYS[today-1];
    const next = cur.slots.find(sl => !st.done[sl.id] && (slotStartMin(sl.t) ?? 9999) >= nowMin)
      || cur.slots.find(sl => !st.done[sl.id]);
    const doneCount = cur.slots.filter(sl=>st.done[sl.id]).length;
    let countdown = "";
    if (next && slotStartMin(next.t) !== null && slotStartMin(next.t) >= nowMin) {
      const d = slotStartMin(next.t) - nowMin;
      countdown = d >= 60 ? ` · ${Math.floor(d/60)}j ${d%60}m lagi` : ` · ${d} menit lagi`;
    }
    body = `
      <div style="font-size:15px;font-weight:900;">今日は第${today}日 · Hari ke-${today}: ${esc(cur.ti)}</div>
      <div style="color:var(--sumi);font-size:12.5px;margin:4px 0 8px;">Selesai ${doneCount}/${cur.slots.length} slot · ${esc(cur.stay.split("·")[0])}</div>
      ${next ? `<div style="border-left:5px solid var(--shu);padding:7px 10px;background:var(--tatami);">
        <strong>Berikutnya ${esc(next.t)}${countdown}</strong><br>${esc(next.n)}
      </div>` : `<div>Semua slot hari ini selesai. お疲れさま。</div>`}
      <div class="row" style="margin-top:10px;">
        <button type="button" class="btn btn-sm btn-matcha" data-act="day" data-d="${today}">Buka Hari Ini</button>
        <button type="button" class="btn btn-sm btn-hanko" data-act="open-emg">緊急 Kartu Darurat</button>
      </div>`;
  } else {
    const diff = Math.ceil((Date.parse(TRIP_START+"T00:00:00+09:00") - Date.now()) / 86400000);
    body = `
      <div style="font-size:15px;font-weight:900;">${diff > 0 ? `出発まであと${diff}日 · ${diff} hari lagi berangkat` : "旅は終わりました · Perjalanan selesai"}</div>
      <div style="color:var(--sumi);font-size:12.5px;margin:4px 0 8px;">Mode Hari-H aktif otomatis 27 Des–5 Jan: membuka hari berjalan, slot berikutnya, dan hitung mundur.</div>
      <div class="row">
        <button type="button" class="btn btn-sm btn-hanko" data-act="open-emg">緊急 Kartu Darurat</button>
        <button type="button" class="btn btn-sm" data-act="tab" data-p="page-map">終電・天気・スタンプ</button>
      </div>`;
  }
  el.innerHTML = `
    <div class="card-hd"><span class="card-lbl">当日モード · Mode Hari-H</span>
      <span class="tag ${online?'tag-ok':'tag-red'}">${online?'● Online':'● Offline · data lokal aktif'}</span>
    </div>${body}`;
}
window.addEventListener("online", ()=>{ renderHariH(); toast("Kembali online"); });
window.addEventListener("offline", ()=>{ renderHariH(); toast("Offline — jadwal, peta, dan SOS tetap jalan"); });

function openEmergency(){
  const today = tripDayToday();
  const stay = today ? DAYS[today-1].stay.split("·")[0] : "Koga / Tokyo / Narita";
  const el = document.getElementById("emg-stay");
  if (el) el.innerHTML = `<strong>宿泊 · Menginap:</strong> ${esc(stay)}<br><strong>Suica:</strong> ¥${st.suica.toLocaleString("id-ID")}`;
  document.getElementById("emg-bg")?.classList.add("open");
}
function initLastTrain(){
  const sel = document.getElementById("last-from");
  if (!sel || sel.options.length) return;
  sel.innerHTML = ROUTE_STATIONS.map(([jp,en])=>`<option value="${jp}">${jp} · ${en}</option>`).join("");
  sel.value = "東京";
}
function openLastTrain(to){
  initLastTrain();
  const from = document.getElementById("last-from")?.value || "東京";
  const { date } = jstParts();
  const [y,m,d] = date.split("-");
  openExt(`https://transit.yahoo.co.jp/search/result?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&y=${y}&m=${m}&d=${d}&hh=23&m1=5&m2=9&type=4&ticket=ic&expkind=1&userpass=1&ws=3&s=0&al=1&shin=1&ex=1&hb=1&lb=1&sr=1`, "終電 Kereta Terakhir");
}

const CITIES = {
  koga:{ name:"古河 Koga / Higashiyamata", lat:36.1616255, lon:139.8194191 },
  tokyo:{ name:"東京 Tokyo", lat:35.655, lon:139.757 },
  kamakura:{ name:"鎌倉 Kamakura", lat:35.319, lon:139.551 },
  narita:{ name:"成田 Narita", lat:35.772, lon:140.393 },
  nikko:{ name:"日光 Nikko", lat:36.753, lon:139.600 }
};
function cityNow(){ return CITIES[document.getElementById("city-sel")?.value] || CITIES.tokyo; }
async function refreshWeather(){
  const box = document.getElementById("weather-box");
  const c = cityNow();
  if (box) box.textContent = "Mengambil cuaca " + c.name + "…";
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=Asia%2FTokyo&forecast_days=3`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("http " + res.status);
    const data = await res.json();
    localStorage.setItem("jwfg_weather_" + (document.getElementById("city-sel")?.value || "tokyo"),
      JSON.stringify({ at: Date.now(), data }));
    renderWeather(data, false);
  } catch(e) {
    const cached = localStorage.getItem("jwfg_weather_" + (document.getElementById("city-sel")?.value || "tokyo"));
    if (cached) renderWeather(JSON.parse(cached).data, true);
    else if (box) box.textContent = "Cuaca belum bisa diambil (offline?). Coba lagi saat online.";
  }
}
function renderWeather(data, cached){
  const box = document.getElementById("weather-box");
  if (!box || !data?.current) return;
  const c = cityNow();
  const days = (data.daily?.time || []).map((t,i)=>`
    <div>${t.slice(5)} · ${Math.round(data.daily.temperature_2m_min[i])}–${Math.round(data.daily.temperature_2m_max[i])}°C ·
    hujan ${data.daily.precipitation_probability_max?.[i] ?? "-"}% ·
    ☀ ${String(data.daily.sunrise[i]).slice(11,16)}–${String(data.daily.sunset[i]).slice(11,16)}</div>`).join("");
  const _t = data.current.temperature_2m, _w = data.current.wind_speed_10m;
  const outfit = _t <= 2 ? "Windbreaker teknikal + lapisan tengah hangat, sarung tangan, penutup telinga. Tanpa puffer pun aman bila terus bergerak."
    : _t <= 7 ? "Windbreaker + sweater/fleece ringan. Angin pesisir terasa lebih dingin dari angka."
    : _t <= 12 ? "Windbreaker saja cukup untuk jalan santai; bawa lapisan tipis cadangan."
    : "Pakaian ringan + windbreaker dilipat di ransel.";
  box.innerHTML = `<strong style="color:var(--ink);">${c.name}: ${Math.round(data.current.temperature_2m)}°C</strong>
    (terasa ${Math.round(data.current.apparent_temperature)}°C) · angin ${Math.round(data.current.wind_speed_10m)} km/j
    ${cached ? "· <em>data tersimpan (offline)</em>" : ""}<div style="margin-top:5px;">${days}</div><div style="margin-top:6px;"><strong style="color:var(--ink);">Pakaian:</strong> ${outfit}</div>`;
}
function renderCachedWeather(){
  const key = "jwfg_weather_" + (document.getElementById("city-sel")?.value || "tokyo");
  const cached = localStorage.getItem(key);
  if (cached) { try { renderWeather(JSON.parse(cached).data, true); return; } catch(e){} }
  const box = document.getElementById("weather-box");
  if (box) box.textContent = "Ketuk Cuaca Live saat online. Data terakhir tersimpan untuk offline.";
}
/* Prayer times: standard solar calculation, JST, Fajr 18 / Isha 17 */
function prayerTimes(lat, lon){
  const now = new Date();
  const start = Date.UTC(now.getUTCFullYear(),0,0);
  const doy = Math.floor((Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()) - start)/86400000);
  const rad = Math.PI/180;
  const decl = -23.44 * Math.cos(rad * (360/365) * (doy + 10));
  const B = rad * (360/365) * (doy - 81);
  const eot = 9.87*Math.sin(2*B) - 7.53*Math.cos(B) - 1.5*Math.sin(B); /* minutes */
  const noon = 12 - eot/60 - lon/15 + 9; /* JST solar noon */
  const hourAngle = (alt) => {
    const cosH = (Math.sin(alt*rad) - Math.sin(lat*rad)*Math.sin(decl*rad)) / (Math.cos(lat*rad)*Math.cos(decl*rad));
    return Math.acos(Math.max(-1, Math.min(1, cosH))) / rad / 15;
  };
  const asrAlt = Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl) * rad))) / rad;
  const fmt = (h) => { h = ((h % 24) + 24) % 24; const H = Math.floor(h), M = Math.round((h-H)*60);
    return String(H).padStart(2,"0") + "." + String(M%60).padStart(2,"0"); };
  return {
    Subuh: fmt(noon - hourAngle(-18)), Terbit: fmt(noon - hourAngle(-0.833)),
    Dzuhur: fmt(noon + 0.03), Ashar: fmt(noon + hourAngle(asrAlt)),
    Maghrib: fmt(noon + hourAngle(-0.833)), Isya: fmt(noon + hourAngle(-17))
  };
}
function qiblaBearing(lat, lon){
  const rad = Math.PI/180, kaabaLat = 21.4225, kaabaLon = 39.8262;
  const dLon = (kaabaLon - lon) * rad;
  const y = Math.sin(dLon);
  const x = Math.cos(lat*rad)*Math.tan(kaabaLat*rad) - Math.sin(lat*rad)*Math.cos(dLon);
  return ((Math.atan2(y, x)/rad) + 360) % 360;
}
function renderPrayer(){
  const c = cityNow();
  const t = prayerTimes(c.lat, c.lon);
  const q = qiblaBearing(c.lat, c.lon);
  const box = document.getElementById("prayer-box");
  if (box) box.innerHTML = `<strong>礼拝 · Sholat ${c.name}</strong><br>` +
    Object.entries(t).map(([k,v])=>`${k} <strong>${v}</strong>`).join(" · ") +
    `<br>キブラ Kiblat: <strong>${Math.round(q)}°</strong> dari utara (barat laut)`;
  const needle = document.getElementById("qibla-needle");
  if (needle && !window._compassOn) needle.style.transform = `translateY(-100%) rotate(${q}deg)`;
  window._qibla = q;
}
async function enableCompass(){
  try {
    if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) {
      const r = await DeviceOrientationEvent.requestPermission();
      if (r !== "granted") { toast("Izin kompas ditolak"); return; }
    }
    window._compassOn = true;
    window.addEventListener("deviceorientationabsolute", onCompass, true);
    window.addEventListener("deviceorientation", onCompass, true);
    toast("Kompas aktif — putar HP perlahan");
  } catch(e){ toast("Kompas tidak tersedia di perangkat ini"); }
}
function onCompass(e){
  let heading = null;
  if (typeof e.webkitCompassHeading === "number") heading = e.webkitCompassHeading;
  else if (typeof e.alpha === "number") heading = (360 - e.alpha) % 360;
  if (heading === null) return;
  const needle = document.getElementById("qibla-needle");
  if (needle) needle.style.transform = `translateY(-100%) rotate(${(window._qibla || 0) - heading}deg)`;
}

const STAMPS = [
  ["eki_koga","古河駅","Eki stamp Koga"],["eki_oyama","小山駅","Eki stamp Oyama"],
  ["eki_nikko","日光駅","Eki stamp Nikko"],["eki_ueno","上野駅","Eki stamp Ueno"],
  ["eki_tokyo","東京駅","Eki stamp Tokyo"],["eki_asakusa","浅草駅","Eki stamp Asakusa"],
  ["eki_kamakura","鎌倉駅","Eki stamp Kamakura"],["eki_hase","長谷駅","Eki stamp Hase"],
  ["eki_narita","成田空港駅","Eki stamp Narita"],["go_sensoji","浅草寺","Goshuin Senso-ji"],
  ["go_meiji","明治神宮","Goshuin Meiji Jingu"],["go_zojoji","増上寺","Goshuin Zojo-ji"],
  ["go_hachimangu","鶴岡八幡宮","Goshuin Hachimangu"],["go_hasedera","長谷寺","Goshuin Hasedera"],
  ["go_toshogu","日光東照宮","Goshuin Nikko Toshogu"]
];
function renderStamps(){
  const grid = document.getElementById("stamp-grid");
  if (!grid) return;
  if (!st.stamps) st.stamps = {};
  grid.innerHTML = STAMPS.map(([id,jp,label])=>`
    <button type="button" class="stamp-item ${st.stamps[id]?'got':''}" data-act="stamp" data-id="${id}" style="text-align:left;">
      <div class="st-jp">${jp}</div><div>${label}</div>
    </button>`).join("");
  const got = STAMPS.filter(([id])=>st.stamps[id]).length;
  const cnt = document.getElementById("stamp-count");
  if (cnt) cnt.textContent = `${got} / ${STAMPS.length} 済`;
}


const SANGA_ID_IMG = "data:image/jpeg;base64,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1oBX2iKOoiIgxGEEk5PFOgHaVlRKhWLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgYugHaU6AdpWVEqBi6AdpToB2lZUSoGLoB2lOgHaVlRKgEREQREQEREBUruj7MajtI2gNNMA6Av3+leW88YxgHsV1RVMojKKlxT3r9ovjUfXO+6nvX7RfGo+ud91drRLc/JxcU96/aL41H1zvup71+0XxqPrnfdXa0SzycXFPev2i+NR9c77qe9ftF8aj6533V2tEs8nFxT3r9ovjUfXO+6nvX7RfGo+ud91drRLPJxcU96/aL41H1zvup71+0XxqPrnfdXa0SzycXFPev2i+NR9c77qe9ftF8aj6533V2tEs8nFxT3r9ovjUfXO+6nvX7RfGo+ud91drRLPJxcU96/aL41H1zvup71+0XxqPrnfdXa0SzycXHdN7muv1tSqWJHUtyGeOR2JjnAcCf4voXYkRLbxwjHgqvc2/F7TflDb/AFVcVTu5t+L2m/KG3+qritNCIiAiIgIiICIiCl9z78ZtR+UNr9VW1VLuffjNqPyhtfqq2rM8QREUBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREFV7m34vab8obf6quKp3c2/F7TflDb/VVxWwREQEREBERAREQUvuffjNqPyhtfqq2qnx7H7Q0rupS6PtVHTgvXZbboTpjJd1zz8ZzuPAAfMsvuf20/ntF+Z4vvKTAtaKqe5/bT+e0X5ni+8nuf20/ntF+Z4vvKULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yULWiqnuf20/ntF+Z4vvJ7n9tP57RfmeL7yUPe5t+L2m/KG3+qrioDY7Z+fZ6ldit3xent3ZLckwhEWXPDc+CCfGM/Op9aBERAREQEREBERB8GWIHBkYCPEXBedNF/Kx/WChNN0+jPFYkmpVpJDbsZe+Frifwz/GQtrvVpvm6n9nZ7FmJmXadnhE1aR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2JcpuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSPTRfysf1gnTRfysf1go7vVpvm6n9nZ7E71ab5up/Z2exLk3MOspHpov5WP6wTpov5WP6wUd3q03zdT+zs9id6tN83U/s7PYlybmHWUj00X8rH9YJ00X8rH9YKO71ab5up/Z2exO9Wm+bqf2dnsS5NzDrKR6aL+Vj+sE6aL+Vj+sFHd6tN83U/s7PYnerTfN1P7Oz2Jcm5h1lI9NF/Kx/WCdNF/Kx/WCju9Wm+bqf2dnsTvVpvm6n9nZ7EuTcw6ykemi/lY/rBOmi/lY/rBR3erTfN1P7Oz2J3q03zdT+zs9iXJuYdZSjXNcMtcHDtByvVFaFFFBLqccEbI4xbGGMaGgfgYvEFKqxNwxnjuzUCIirIiIgIiICIiCI0j9zTf2uz/AKz1vLR0j9zTf2uz/rPWa/bjoUbFudwbHBG57iewBYiaxt6M9c5+b7js15ZpIYp4nyx/jI2PBcz5QOIWRrmuGWuBHLgcrkWy016hrlHVbtGxUj1wyxy2nSMxI55zGQAcjA4cQvjStRk0vZ5sjNXvNsQaw0X43yuxDFvuzkeIHx9q3Ede9XLedhRcrt7QahbZqEmnarZjjfr0MFeUE+DE5vJoP8U88civdtdZuaPY73UdQ1XrdKBj+mltBony7JO4GnpOw8gFO/pa33+dOpouV61qOrum2hvQ6zdgGnGs+GCOTEZLmjII7PQrF3QNSs09E0meK9PSE1uJs80Bw4McPCVrv5m8uSLkc+0OsQ6Uwxajbm0jvnJC3UZJTHJJEGjdzJukgF2RvY8WFvV7es6i/ZunLrk7G222t+enPkyMbxZlxAyRyzjtSu/ys3nTS5oIBcATwAJ5rBVu1rb52VpmyOgf0coAPgu7FyoXZ7cOyt7WdXuxQtszwS2WSFvFpIaSR4zyW3Z1PU5bE1eDVbcIk14VxJHJxbGWchlIi+/WPdJyrv5+zqSLlU2sapVozVLOsXmUq+tOq2NQzmaOENyMuA7fGpbY3Uxc6M3dfvSPGqzxVQ8n/wCU0NGGuGOQHHHDikRffy91nKu/n7L+iq+vts2NZmhj1C5Wjh0587W15SzLw4YJxz+RaEF6xprIp7N29aZZ0wTytdNykJAy0/xBx8XAKRrHfr7EzrXfL3XdFz2vqViWjfbJrENaCC0zcdLqjnNkaWZLBYIBHHjkZ5Y4rej2gjiLpp7ctaCbSmvrR2JiXPkBfndJ+E74PLieCTpHfSyJvv1pbmWYX2ZKzJAZomtc9njaHZwf0FfFrUKlSxWr2Z2xzWnFkDCDl7gM4CosN64zU4JpZpI6UlOkb1pj8SNyH4z2An4R5hb+3ld1zXdmII7MtYyW3jpoTh7fAPIqzFTXqm9pMroi5U7aO3Hs5DWt3dQfYdfngjtMs9CcMPAPk3Tx9GOK90zUdY1v3PVptYvVTYpWHTvgfuveWOwCeHP0qevfC1vl3xp1RFyc7Ra5S2d0fWzas2utQTU3s3sjpsuET8duRglebU61qWkGDT4r+pjUaVaJ0sr7WGTOJ8I7m6TJzIPEAK1rXffub3ffejqdizDWMQnkDDK8Rx5/jOPiWZQG0Mj3QaNI0AyG3G4DtO6Sq1Qu61bgsubqUTbLa75Zq41Avma9pBbiLcHRjgQRnBz41Ot8i+Hq6IioFbWNSt3KxbYnEGtStkqgEjoo43eGB2bzAD85Xw7VJtQ1GeGtNYbBZq2N+Lr7pHtLR4OWAfgj6AcpOkWRNy6ECCMg5BWvDfpTzugguVpJm/CjZM1zh8oByq7V/CbAf/pFqS1IaoG8JzK7ewN5oJJII4jHiWhHrVSOSpDs0dLmJqyAQMiPWIntZnwvC4ZPDBarMVMx0Im4heVi6zD1oVekHTmPpNzx7ucZ+kqgVdR1Q6PqM7dUhLm0w57WagZ5opsjjuljTGMZ8Fbesx1aOvwNvazbqM73yO6w60WFz99pA3ifoby9CTpPfqXcd+i8oue6vr1waXUc6SaHUGVWSlzrhgDyTwxGAekOBxBwBlblqW6TqWoDUrjHVrkTYomykRhrt3eBbyIOTzStTeXZfJkY2RsbntD3AlrS4ZIHPAVFtahKL7XTavZi1A6qyE0WzYb0G9gfg+wjjvePtU9rc0VLXtKvW5GQ1WRzxvmkO6xjnBpGSeAzunmpHC++BetJtssbi4NkY4tduuAcDg9h9K+1z+z1eW4y/Nbmr0JdYJFhlh0LHN6IAHeBHDeGAVnk1qWTaOFtOaVkb5JIpI33nPOA04PQ4wwZHB2clOXfoXr36+y8oqLpta5ZfpDZda1Mi9VkknxZcMuaRjd+Lz8XNauo69Z9z1Q9YmF5tIzCY3TXD3cQMNAPSu8Hi3GOPpSdO++hE26DLNFC0OmlZG0kNBe4NBJ5Dj418T2oK4cZpWt3W7zhzIGcZwOOFAbTwM1PRNOhtDLbFmvv44cyOIUHYvXYbepQWHyMv0dPDDMOHSN6Ru68H0jn6cq1rXfAvmvsU8czpBG7eMbt13AjBXktmGKeGCSQNlmz0bT/ABsDJVSfqs1bUBLavOiqM1Lo5HySbrGtMfAEngBlR89+G7aoT3NUmgqd8LjRZExj3WADdG//ABW8uOU7+3uX3+vs6EioM+tSnRK8b7Mz3udM6vadeNYSxsdhhLgCXuIxgY481mr6tKLekT3NR6d9iCD/AOFFbMcrHuHF5iH4wHx55YUotcq1qC3D01aQSR5I3hnmDgr6gmjsQtlhdvRuGWnBGfpVI0hk9KHTrUV60esXponwmUmLdy48G8geHPmt2zftN7n0dzrc0c5bHvWGnLxmQAn6ELW5YrFmGsYhPIGdK8Rsz/GceQVKdqb67LT6OrTWtLgsVXG2+cyBuX/hW9J424xnjwyVj1fVLN2azJpMrLhi1KuKodJ+Dzu+I8sZ7E7+3uWvyw9Zg631XpB0+50nR+PdzjP0qqU9ajrTabJa1ORsElaZszrUm7/8gHi0jkHDjgdnJe7K2JLepUrE0j5HyaZkveck/hHc1a179fYvTv0Wo26wsisbMIsEZEJkG+R27vNIrVaaV8MNiGSWP4bGSAuZ8oHJcovsY3aWxXdG7v8ASa9HJA7cO/1bHMO+LjKy7OVI6O1lJlDUa1yGh1h92zBXc1zWHPCV+TvOzwAHYpGsRM96WTNTMOoTXqdeVkM9uvFK/wCDHJK1rnfICclfTrdZlhtd9mFs7xlsRkAe4egcyubd0TU9E1CtDJTk0+axNGx2HQP6zLGXeCInY4HnzH0KN1QRt1m1FLBK3W5tQqyUA9hMghAGcO7BxyrEWk5U7CscNiGff6CaOXccWu6N4duuHMHHI+hRMUmrX3TU9S0yKtUkY5pnhvFz+zgA0Y+lU7QW3NM0DaKrs/TllkGryQMERBdEzDQXDeIyQPTzU7+rV9/k6PDPDYDjBNHKGuLXGN4dhw5g48foQWIDM+ATRGZg3nxh43mjtI5gLn/cw1Crp2nWqFhk9YyapJFB03hF78fBJGfCGOJPD0rWuaV1LaDaytpLZTPLpIkBLy57nlxzxPFJ0/T9rSJv9f3p0evarWg41bEM4ad1xikDsHsOFkkkZFG6SV7WMaMuc8gADtJK5tsNc0yvrFm1pxbBpken147LgwtaLGcYPD4XHirVtaZbrKukVYY7D7Tt+aKSUxtMLMFwLg12MktHLxlXKK77+fyTHK++/ksAIIBBBB5ELHVsw24ulrSCSPeLd4doOCPpCpLNQkig0/TdXvO02KtJJXtSx2dzwmtzEOk4HBaR2ZIWnHqYrbMV4Yp5ulcbEsc7rrqodh5xxAJe48Du44qLbo6KraxqFgbGU7jrcteWQwdLPGcOAJG8foyou1qVyOpabpV+S3pouRMFyS0fBYW5eBNhxADsDe44zjgrWsx33qXwlfUVHpuv3n6ZWm1cmCV1kiSheMm8xoG6DKAC4g54rzTptSrw6babqFu1YtMsMdHNJvMcWB25hvIHwRxHNSdCJteVrWr9WnvdZmEe63fJIOAM4zy7VQqupas7Srcw1SHfEDDKxmoGeaKUvAzuFjejHEjd5Lf2n6epFPVZYnnZ1Bsu7NMXbz+mHEk8uz0K0by780VFlv2DpJff1dtO9HaPXK81w12nwTiON44tbjBBHPx+NYte2geadeSi61XnZXjlb0950ZdvHxMAPSnhxzgJRa/oqTe1mV20tVlWSSP/AOW2CWN90+E3HEiDBAb/ANRIXujyXGO0e7JqVyZ1uzJFLHLKXRluHEYbyBGOaRBa6ZGcZGexeqq6lJWp7YmxatWWHqG/DC2w5omc1zstazOHHGDj51EU9VsWJNRji1VtOuarJWzTaiZ2xu38EF5A6MkHBAJwpGvffRZmp79Pd0FY7E0daCSed4ZFG0ue4+IDmVD7ManXtUImCV2+6R7GdJaM/S7vMseeL2+lQW2Vthm1ave1SamGUwacDJtwTkg73g/x+PDHHCToRNrnDagnLuikDt0gHgRzGRz58Csy5/el6VoN69Ygq19RrtL22HRNiYYRzIIwM+P0rNFf1OTaJ0Qv14iy2GRwzagWmWvgfBh3PDJHHe3s5Vrv9Pdne079fZdppo4Awyu3d9wY3gTknkOCyKm05bbdI027JftSTWb7Y370p3dzpSN0DlyHzrXpxXbLtOkfrGojrluaKVrbBA3ATgN+KRjmOKka9/JZmu/n7L0iodnVZYtGirTWbDrAfOGWH3nVshjsAF4BL3cvBxxVs2fsS29DoWLDt6WWuxzz2kgZTjFl60kEREUREQa2kfunVf7WP9GJSSjdI/dOq/2sf6MSklMeCbX/AC/T7CIi05iIiAiIgIiIIjSP3NN/a7P+s9by0dI/c039rs/6z1tTytggkmeCWxtLiGjJwFmP8Xoz/wA5ZMDsXmB2BRNLW3XdMffiovDBgsYZ48vB9O9hvyHC1W7VRyx1uq6fZnnsPljEMbmZa6PG8C7OPHzyq53CwYHYmAfEoChtTFcdATp1yGGw15ilkDcOcwZc3Gcg8Dz4HCyaTtIzUXVg/T7VVtuIy1nTbuJQBkjgeBx2otpvA7FH6zo9bWBUFl8rRVsNsM6MgZc3kDkHgo2baSN8dmJ8U9aeB0ZIjkjkJa52AQQSPlB4qQ1bWG6dbrVRWknmsZLQHtYABz8JxAz6OadEuNUngdgXmB2KDs7UU6+oOqPjfuslZDLNvNxHI7GBjOTzHEDAWpp20JlZfrPdLPPBLYdI+MN/ARtc4Mz4snGAPQnK1WfA7AmB2KA0rXLNu6+sKEroI6sUwsOlYC7eaTxGeZx4k91UDYpzLTmbNDLHE6Jj2SEl/wAEgtJCtckuEnqunnUIGxsu26bmv3ukqvDXH0HIII+ZfGiaPV0Wma1TpHB0jpHySu3nyPdzcT2r51HVjp2lC9apzBxcxnV2FrngucGgcDjme1a0e0ce90VmlYr2RYjgfC8tJb0nwXZBwRz5dikehNJtMKtaztFHVsR5ldXhrXmw2Xvxh7THvcPpCkK+tsmkMb6k8LxVNrdfjO5ngOfAnmnK++q3rXfRKYHYEwOxQukanJqGrTbrnCs6pFLHE4DLS4nPL5FkhvXvdLLRnZA2p1bpYt3JefCxknkPkStaS9LS+AigqOsWbm0RqsiYNONd74pCDvSOa5oLh/08cenCwalq+oRWr8tU121NOMYljewl8u9xOHZ8HA9BRbWPA7AmB2KtV9bvSTQ3HGDvdNcNVsO4ekHPD97OOY5Y+dS20NyXTtDvXINwSwQuezfGRkDxhJ0iyNZpi1HQq+pajUt257LmVXB8dUPAhLxycRjJIz24UpgHmFWtB12e5csQ9bq6lFFXEvS14uiLXk/AILj4vHlbFfaivJN0M1aSGQTCJ/4Rj2sLgS0lzSQQcY4K1WiXE6p5eYHYoPT9p62oCDq9effmfK0MdgFoYM5PHkeGPlW1pGss1KezXMDoJ65bvsMjHjB5EFpIUpbhJ4C8wOxVjRdopiej1CtYMb70teO4d3c3t9wa3A4+LGcLdl2iir3ZqtirJG5kb5GOEjHdIGcTwBy0/LhOVnOk2BjkvMDsChna88aW3UO9k4ieA9rXzRsJZjOeLv0c1rz7VxNBdV0+3aY2q2098e6AyM57TxIweASqS4WHA7AhAPMKAv7Uw1WzyQ0bVqGtE2WeWLdAjDhkDBOScYPDkt3V9YZpsdZxgfM+y/cjaHNaM4zxc4gDl4yi3CSwOxe4UDqG1FWhP0M0MhMcbZLBD2fgQ7l4/C//ABysdzauOtNO1um3JoYJmwvnj3S3ecPBwM5Ocj5ELSFjR22bsdixctSRRyCVlYlgjDhyPBu8cdhdhSR481AM19tixBDJXt1J22zBJC7cPHoy4ZIzwxx4L4p7UMuCAu0+5WitRvdBM/dw8tBJGAeBwDjPNOEHNYcDGMJgdirPurZBWjLaF62GU47U0o3MtY7xkZGTw5D5lv0de626xGdPsQyxQtmYyVzR0rDyIOcD58YVpLTGF5gdirfugfdmotrh9dwv9BYjLmPyNxzsbzcgjlyK3NX17vdcNWPT7NuRtc2HdCWgNYDg8yOPoU7/AHW+/omV4RkH/NV1u1sPQvml0+3FH1brMJfu/ho8gZHHgeI4HHNbeqbQQaa+yySvNIYI2SER4O9vuwAOPPKUlw29M02PT2z4mmnknlMskk27vOJ/qgDHzLcwOwKCO0zI4522NPtRW4pWRCqd0ukc/i3BBx+ngtK/tRuiKSVkunNr3xDbE+6fB6NzjxGeHLiELWrA7EwOwKAsbQMgLbM0FuNopS2egIbxa0t4nxh2DwHp4rLW2gfO+SI6VdjnbE2ZkR3SZGE4yMHhjPEHilFwm8LV1GjFqNR1WcvaxzmuJYQDlrg4c/SFHbSasNJn02WWfoaz5XCbgPCG7wHy57En2gMW4xumW5Z+h6eWFm7vQx+InjxPA8BxT1VNAADGOCYHYq/LtXCHyGrQtWoIoGWJZ490NbG4Eg4JyTgHgOK+rG1lCC4Yd1z4mljZJw5oawvwW8CcngRyHDKtJcJ7A7AvcKD90IfTvWWU5mQ1S9nSyFoD5GnG6BnJ444r40zWNRlv2KdvTjmvCx75mSMALi3ON0nP/wDXFRbT+BnOF5gdir52sgZDOZKkrZ4ZWRGISxuBLhlp3wd0Dh4zwWxr2oWINl7d+Frq87IS9oBa8tPyjIKepGs0mMDsC9wM5woA7TwQQznUKlipNCxrxFIWkyBxwCCDjnw48l8e62t0eG1ZTZ6boXQdLH4LsZGX53cY9KUlwsSKI1TXRpccMtmpJ0Tw0veJY/weTjlnLv8A8crLR1brt+zWhqTblaQxSTuLQ0OAB4ccnOUW0jgdi9Vasa/Y39UjlpzwQU5WRtsRSRuLicHkT489i9Gv2JTaE9OerHDebWZLHJG7fORwIzkc0jXvvqkzSx4HYvVAwbTRzThrqFqKu6w6s2y7d3DIM8MA5wcc8YWLZfXnajpzGkSWp4od6xMN0ND+YZ4vCxx9HjT1W9aWLAPMJgdgVeO1cLYZi+jP08U0cJgjeyQkyHDSC0kfpUlpWqNvtsiStLVmrP3JopSCW8M5yCQRhC2bUKMWoQNhmL2tbIyQbhAOWnI+ZbWB2KqybRT2r+n9XrWq9KbpiJnBmJ2tbzA5jjyzhbd7UphstXvVZpGvkMGHvDd4hz2g58WSCeSsQlwnsDsXqhDtHCLJZ1Wx1UWOrdc4bnS5xjGc4zwzjGVo6NtPGaE7rb3zOq9K+1MAN2IB7g1p9JA5BRVowOwL3CrrNrqhrTSPrTtkhMeYWua9xDzhpG6SPm5rPr2o2KuiMuEOpP6eIPD3NJawvAOTxHLKJaawDzATA7FC+6KN8FeStRszvtvcKsbd0GZgGS/icBuO30dqwO2lrEtstbaDWV53yQbrRh0ZAcDnjvA8scEVYcDsXuFE6VrffC0a0tGxUkMInjE26d9h8YwTj5CsTtoN6bUIq1KWQ0mv3nGRjd5zRnAaTnHpxhJ04kapvC8wOwKCj1+w3Q6+pWdMe0yM33RixEMDGcgl2D8nNZK+0UNu9FVq1pZBJEyUyF7WANeMjAJy704zhWtaS4SjqsDrTLTowZo2FjHZPAHnwWUgHmFC6VrcVgxQYsPe+OaUPk3c4Y8tI4fo9CwP2rYWxmtplywXVjZcGFg3GAkHOTz4clFWHA7EwOxYqliO3VisxZ6OVge3I44Krb9U1ptbUtSZNTfWpWJWGsYC1zmMPHw948cehOdScrhakwq1Pq8j70TKs0wab0Ebw9rcbj25wPH9PFbL9pIobNqCxVkjfBC+YYkY/pGt5/BJwfQcJ3+6XabwOxeqEm2gfFpjdQdpk4hcN8B80bHFmM72C79HNYbO1UUTpTBp9uzDDXZYllj3QGRuBIPE5JwDwCLawooC/tRFUdYdFRtWYKwZ088W7usLgCBgnJ4EE45ZU+OIyhYiIg1tI/dOq/2sf6MSklG6R+6dV/tY/wBGJSSmPBNr/l+n2ERFpzEREBERAREQRGkfuab+12f9Z63JA5zHNY7ccRgOAzg9q09I/c039rs/6z1vLOPB6M/85Vs7KNe2d097fmmlbI5wrsbGS3POMcHc+OVsaVs3BpslaSOw5xgkmkAEbWgmTGeA5AY4YU7g9hXmCq51CE7wshqVI45pHmn0rmAgeGXtcMH6y0NG2amdpVJuqXLBfFT6GOLdDDAXNAdxHMjllWrB7FrXbkVIwCYPzPM2Fm6M+E7ln0J+/f7r69EFBsfXiE3/AMrjK2Np6OBkYwx2RwHM9pKk9e0p+sQdX62IYXAiRpgbJvekE/BPpCk8HOMJgolQgW7M14tR65A+Ibz2vkbNVZK5xAAyHni3l4l8x7LV4ZZpa9iSKWd0xnc1g/CtkJO6fkJ4HmrBg9iItIB+zIO+yO/NHFLUZWlY1gy4MGGuB5g8eXjWOrslBAZHdZ8KSWKQ9FAyNuY+XAdvjKsFiQwQuk6OSTdGdyMZcfkC+xkgHBCtzdpUcEPtXTsX9J6CqH9KbELssxloDwSePYBlYX7NmWOWSbUZX3pJo5ha6Jo3TH8EBnLHP6Sp7B7EUjReKvHZSvOH9fsvt9JaFmQSRtAc4M3cY8QXrtmpQ1gh1adjm13VnPdG1xdETkDj4x2qwYzyTCd/sUjNK0aPTZekjmfIerxwYcByZnj8pys0mnRyakbr3uJNc1zH4iM5znmt3B7CsMtmOPpQ3ekkiZvuij4vwc4wPTgpM3qRFRSGj2S02tdZb08PqSxwOij3HucGE48IAnxY5cl93NnusyPPX5WRztjFuMRtPTlnI5/i58eFNty5odukZGcEcl7g9iJUIRuzzG3GPFuTqcc5sMqbgwJCOe9zx6FtWtMfb0WfTbNySR00bmOsFo3uPjxyUitaS5FFqENJwf0s0bpGnHDDSAc/WCei8NURJsybJnk1DUpZ7Elfq7ZWRNj3GZB5DnxA5rCdjq7qd2ubRY626NxfDAyMRlmcFrRw8as2D2JjHNEpAO2UqG1bmZPMwWKza4Y3AEeP4w9JwMrPoWgxaPYszslD32GsDgyFsTRu8sBq39OuxahVFmuHiMuc3wxg5Bwf8ls4PYrqVCvwbMmOZgfqM0lRlp1oVjG0fhCSfhc8AnOPQsMGx1eGbpetOJEUkTSIWhxDxxLnc3H0lWbB7CmD2KcqXnaD1LZuK9BUidYIFaDoRvxNka4YAzungHcOa9q7OQ1q80LLEhbLSFTJaODRnwvl4qbwexa1i7FXtVa8geZLLnNj3RkZAycpxSohVdf0a02GxS0sXibcDIpS2JhieQA0OLict4DjgHOFY9U0+W/SbWjsthbjD96BsoeMcsO/zUhg9i8cd1pcQcAZKTOmpEVwV73JVo5IJIJWb8cTInmxWZPvhvL4XwTxPJbcugxSMtN6d7RYsssHDR4JbjgPRwW/p9uO/ShtwB4ilbvN3xgpqNyLTqb7VgP6NmM7oyeJA/8AautlQ0JNBifqRumeQONkWNzdGMiPcx8mOK+Y9noo6unVxYkIote1p3Rl+80t4/SpkcQDg8UwVOVL6oOHZuGKtNALMhEtKOoSWjg1mcO+Xivq9s9Fc396zIwursg4AYw05BPbnxhTWD2LWtXYqs9WGQP37LyyPdHDIGeKcZSo779ETR2XgpyNkbYJcLQskMhbG3eDC3AaOAHHKkLOlsnvS2jK4OkqmsWgDABJOfl4rcnkMML5Ojkk3RncjGXO+RfYyQDgpOvf5LGnf5oOzs1BYrxQPsShsVE0wQBkg7vhfL4IWN2zTp32JLupTTyztja53RNaAGOyMAdqnZpWwxPlk3txgyd1pccegAEn5lH6dr2nalYdBTksPkaSHB1SZgaR4iXNAB9GVbm0mIpq6zo7HutXmusune+KRggYHOjcwYBAPPnxBUdpuz0mpR2JdaErmyXhZEc8bQXgR7mHNGQ3xnHi4K3YPYviSVkb42SPDXSO3WA83HGcD5gVI0JhBv2YZJB0Ml6d4bVlqsc5oJDHkEcfGRgD0rPd0yy2zHb06cNsCJlc74GBHvAud8uApjBxlMHsSyoRus6LV1k1hcG9HA9ztwjIdkY+bHatQ7PStDXQ6pOyboOrySmNrjJGCcA9hGTxU7g9iYPYiqo3Zuc6legr2ZqenPqwV8NY13SsAcCATxB48/St07MVmaj1ysYWBxYZI5KrJc7oAGHO4t4AcuxTNazDaa51aVsrWPcxxac4cDgj5llVvmlRwRLdCiFVlZ08johbNlwIHhknO6fRlfF/Qet2rkouyxR3ImsmiawHJbyIPMekeNTOD2Jg9iiq9U2Y6nHbFW6yOS1udJinHuYaCMbnLjlbI0CH3OP0XrEnRvjcwygDeGTkkDkOfAeJTGCOYTB7EIilfk2XZbZZ753X25JWMja90TW9G1pyOHI8eeea+zs/L3ufTZcrxiRxMhZp0Qa4Y5FnLPpU9g9hXmD2IlKva2LrWI2xm3JuCKOMmSJsjhuci1x+D6cKc0+g2i605kjn9ZnMxyPgkgDA+ha2r69W0iK3Nbr2+hqwiV8rIstcCcYacjJ9Ck4niWJkrAd1zQ4ZHiKt8yoQ1vZ4WJrx67IyC45j5IhGDh7ccQefIckfs+Hz2D12QQTWm2uh6MeC8Yzh3PBwpvB7EAzyU4LMWq+j6BZcN6/ZmbAy7JYZULG43t47rt7njjnCy19kK1am+rWtTRRzQdFPuNA6U5yHnsdzHpCseD2LXr2xPasQCCwwwEAvkjwyTIz4J8aeiVzQtXZOCB8j+s+FJNDM4RwMjbmMkgBo7c8VLVdPjr2b02+5/XHhz2kcG4GMBbnJa1+/U06Jkt2dsLHvbG0uzxceACLVIevsw6KStv6nNJXqiQV4TE0bgeMEE8zjxLdfosb9Eg0ozPEcIjxJgZO44OHD04Upgpg9iWlQhDs6wzEdbk6kbPWjV3BjpM73wueN7jhYItkKUcUsTZXhlhsjbLQ0ATBzi4E+lpPAqxYPYURUDDs1Gym6s6eLdMkbw6GpHEfAOQDu/C+UqR1jTYtWp9VsHEZkY8jdBzuuDsEHxHGFlbcidqMlEB/TRxiQ5HDBOAtjB7E4pERCDbs4IGw9TvSwurSPdVJYHCFrhgswebezPLgvg7L1+j3esy7zoZo5HkDL3SkFzvlyOSn8HsXx0sfTdDvjpd3f3PHjOMorUh01kV+K2JXF0dYVw0gYIBBz8vBadjQetap121bL2ta9jI2wtYQHDBBeOLh6CpGG7FNfsUmB/SwNa55I4YdnGPoWzg9iTqRpwVqXZMTVq8FjUHTCCIwtMlZjhuHGOB4Bwx8Lms52b3u98b7zjXoiMRs6Bu/lgH8fmAccQFNxSsmDjE4PDXFpLfEQcELDNdihvV6bw/pbDXuZgcMNxnP0q2lQiRs0YhAaeoywSRNlY5/RNdvskcXEYPLBPArLQ2dhpR7jbMr/AP4fVMuAzjJO98vFSMF2Ke7ZqMD+krhheSOHhZxj6FjsalFXmjimimaZZhCx26MOcQTkceXBT0771X1eabQfRYyMWnyQshZGyNzQA3d/jfKVHHZtz+twS6lM6jamdNJWbG1ud45Ld/nhT+D2Jg80vW0rSkNNs9BLZkm6eRm/Yjn3WgDBY3dAC0q+x1eF8jutEl9d9cFsDWndd43EcXH0lWC9ZZRpzWpw7o4mF7t0ZOB2JWsCwHFsUrWgNIc9uA4EZ4cUXRD6pszDqLIGPsFoir9Bh8TZAW9oB4B3pWSLZ2GOrbrixIW2ajKpO6MtDWloI9PFTSIUpmvaRbJsUtMF7dtiMS4iaYnFoA3i8nLeA4gDjhXMDAwiK2kRQiIorW0j906r/ax/oxKSUbpH7p1X+1j/AEYlJKY8E2v+X6fYREWnMREQEREBERBEaR+5pv7XZ/1nrPea51Kw1gJcYnAAcycLBpH7mm/tdn/Wet5YiLxejP8Azn5qJR2Wqnve2fTpN1+nONkPa7DpR8Hf/wCoeLPFatzTdSnZS64Zo4xSYyGR2nzWXwS5OSAxwLHcvCIK6Ki3evfr7ue73+nsomoaA6x3zsy1Z5bfXYBDOGua4sxGHluOQI3s49OeSano4r9Zqw6bYfprdRryiCGNxbubvhloHMdoCvaKd/b2KUMwSijPWg0l3eua0412W6MsohaGj/8AcjDgC7lnAHNYW6Xqc1DTKkkFkDUK/Vbj9xzTC1ri4E893I4DJXQkQpQoIdRfp88moaYZHyysquFis+ZrI42nw+jb4TwXZxjtypDT4rMGwN2K3G+ORsdkNY6Mx4bvO3cNJJAxjAyeCtqx2IY7MEkE7d+KRpa9ucZB5plrEx1XGIiYnooENEv06Y6Pp9yCJ+mtbYa+F7Ommy3BAI8M8/CGR6VIGOSnrs09PT5r0z2OMhnqPY6LDeAZMRulp5boyVcY42xRtjjGGMaGtHYAvpWZuWYxqHO4aN90OsdBQMUUleF7Yq9GSu1z2yZcAHklzsDmAMqdp6ixmu3Ls0FyGtNFWgidNWewveXPGA1wB5kZ4Kzr5fGyQtMjGu3Hbzd4Z3T2j0pa0gNp6zZ7lB16rNa01m/00UUTpfDx4BLGgkgcfFw5qD2fe+pFptvqtx9borMQEcT5XNcZDuhwaCR8p4K6X6Fe/GI7IlwDkdFO+I/SwgrJVrQ1K8detG2OGMYaxvIBTksqLR0F12DOpafOSzSsRtlY4bsu88jH/WOHpSXTCH3pp9Lmfes6OxsM4quc7pAxwcC4DwXHgMEglX9Fb499fdIjv9PZRr2iOsM1i2+lM+3HFAaj91281wjGSz054HC19erNZNbmvU7T9QfdiNeyI3loiy3hv/BAznLc5PYugrRm0ijPcbbmie+Vrg4B0zywOHI7md3Ppwl62m7pTyW11/T73e156ZgkiY7BGJAMcM+nxqn6bWbWuw2tN0S6JY9NlbYE0D4xLMS3gS4eETg8RnPar7HGyJu7ExrG5Jw0YGSvpRpzmPTbksWpQtpPjrTPqEMrUpazSRKd8hriTkDGXcMq1aBp7dN1TVYK1d0FImJ0LQ0hmSDvbvi7M4U4itpSgaPRdXtVHVtLuQ6m25K+eZ8D2NfDlxwXkbpB4YGfmWB1XUJptQlh011frGnzCSOvSkiPSZG6HOJ/CO54IA+ddGRQpS9f07oqEFGppMT2uhdIZn032D02AOTSC15577j4lr95JL0FuxqFKeS0zS6/Que128Jg12d3/qBx6VfETqRHBzrWq27Dan1Onbk1B0kBr2ejeWsZ4ORv8m8c5aSCewqw7X1Y7FnSHWqU1unFM8zsihdJgbuBlrQSRnxYUrY0ejatts2IpJJGkODTM/cyOR3M7pPpwt9WyIc8n06++lRD4JG6W2SwWwT0pbBjaXDot6Jrmv4DOOeOxSuk6O92osffE1xsOnRCKaeFzA6QOfx3XZw4DHPiMq3IoU5/s/TfT73Oo6TchvRRym90kL4xKMHdaXkYcScYwTj0LXGn3p49UazT3QxWa0e9FXoywAydIN4eESXuA/jABdIRWylOm092ky6lDp2l79OaKDMRic+LeJIe7dHF2BjIHEqNrR3dI0yTU21nNdUuubDC2u6Br4ZGtGGscSQN4g4z4j8i6GtW3p1W5NBLZjdI6B2/GOkcGh3iJaDgkeLIOFClH1vTbsNSGlBQElivExzLQpyTSSSOcXPLHtIEeDnic5zyVo1yOd1zSZYYHzGKV73Bo5eAcZPiyeCmkQpznqmoSv1J8OnGBtig4Pjr0ZIsy7wwCXH8I7H8YALeu6I6XvxeNOZ11lmF1SQNdvABseSz0c847DlXhFYmu/WymGtYE7pQIpo+ikLMyMLd7lxb2jjzVXtU7jqOrMbBOY5NSD5GMBDpYcN3t3tHDxc1bkUVRTpPWZY4oKNlmjv1Bjo674nsDWBh3iWEAtaT4iAvmbRYIZ6wsaTJNQq6pLuR9WdLuROYcbrQCd3exyGAr4isTXfy9kmO/wBfdSYaE4vxubUtN1fr7ny2jG8MdX3jw3/glu5gBmc58S+tG0Y0n6LbjpzR23WJhakLXb24S/Af6OWMq6IpGhMW59tnRsv2spXKlK7ee0xsML68hgaM8XtkaQGOHjyo6Stq9vbWtcOiz1A28WTyRxynfiIIy5+9ulp7AOC6kiRpRMXbkcOhT1NmtWq19EvN1GK82Vz2wuxPEJcgMP8AGwPEFb9ketT7S7QX5qNyrXsmAwdZiLC4BpB4H/JW1FYmo79PYmNXHtJp2bWtSSaZTv8AfCPWpD10b3QMhz4TSc4+bHFbWz+l603W5X3YrsVpvWOmlNSUiy0g7oMpeWEcsYC6Zp+m09NbM2lCIhNK6WQBxO888zxK21OVen7Fa36/u5bs7ol/SZ9nL1ehe6y+tYF5r98AkNO41+eDePAclpabQ1l9q9O3R7NNlrTLDZIY4JgDL4gS8ned2EAZ8WV19EnX6/WyIqvy+jksOyDjJCyShf6OTRekmBdLh1kDgDx+EPEP0LTv15rFurX1LT9Tt2+8bA2KEP6Rk2fBc8Ag8D4zyXZlqjTqg1M6kIR1wxdEZd4/AznGM4/QrM3Pfr7/AETdrv5e31cz1fSdckram2xUtT2H6JXiLmRueJJQ4bwBA4n5F5tPW1m1q7H1dEnjlqOr9Daiilc97BjeIcHbjccQRgldXRL1vvibuld8Ij9nKtR0C66bV9SipX+vM1iN1VzBJ+KJbvOa0cCO0+hWDum0pblSo6CG7PJE9z2wQ1nzRSnHwZAwgj0FXVFOUR09o9mq1mXJdrK+t3mQth2dmgsV6kLoZomTSOa7gXNa4O3WkenJK2bclzre1LINOdqDpLFVksWHu3W7nF26whxx2BdRPFaGk6Np+jtmbp1YQ9M/pJTvOcXu7SXElW+PfOGd3grHc8be0vTrNa/StxtfqBbXZ0Dw1kZaCCA4ktZ8pOFIbRabe1vUW1oHRQV68JcZLFd0jXyO4Ddw5vEDjnJwrMiTqsRSmQNdPfpybRadanjZXbHEOqSSsjma7BcWtBxngQ48MeNYDFen2khtM03qxL5mTmOnIHFu44N35Sd14JAwAOHar0ik6kRSkDTTU2Z02DvSySSxG025LFR9gtcGcN6NuHE54DiAFu1oNT9wPV9yZt0RObuYLX43zwAySPB5cSrUiszd+pEVSgw1469jUJNI0KdtOWtDGY7FORrSc+EejIDnY8YA4rU6s6GjUg1KnK6odXcWwRVJIw6Lo3HwYiS7dz/F4/IukrDPVgsSQSTR7zoH78ZyRuuwRn6CUvv87K7/ACpSJK1gab1VulZoSWJX1m2qUk/QM4breiaQ5uSXEZI3Vn2e0/odV0q1qmmyG07TmRid1ZzjHK138Z2DunHjJ+dXZEia79KK7/O1H2joxya3qc0+mXLEr60baU0MD3hsozyc0YaRw4nHyr41eHUp9RqOOngWa8sANhtOSSR7eG+4SghrRzy3iSr2ikaUTF2okFKOjR1CrDoTellvvE75NPe+MxFznMdho/CgcBgHhnjhZ9mal6KxpfWK0rGQvtgZgdG1jCRuYaSd0EcgSroiRoTFqLr9Fj9a1WabTLk1iSGIUZ4oHvDZBnk5ow0jhxOFs9TvjURJLXme4ahC9zgw4OIiCc9mfGriiRoTFqVoMVx21Edt2nipHLBL1gR05IsPy3dD5HHEh54IAHNbNuEwbWNs1qctyWR7Q/pqb8QN3ecc+N0DtbxySrYidCuLnTauoTWLsrNMNcWKMoligoyR/hCQQ1znHEjufEALdLZmXJZhDPI2tdrPlZFG572t6PB8EDJ+YK8LVo6fWodN1WNzTM8ySOdI57nO9JcSfmVia79bJi+/RHbMmV7tTmlrzwtmuOfGJoywubgYODxU2iKKIiICIiDW0j906r/ax/oxKSUbpH7p1X+1j/RiUkpjwTa/5fp9hERacxERAREQEREERpH7mm/tdn/Wes98ltGwWkgiJxBHi4FYNI/c039rs/6z1uSxtlifG/4L2lp+QrEa4vRn/nPzUmLa52n1KVYRiZ8VSKSYyF5fJveJuAcn5VsVtY1CnZ1OyYI5dPbfDHl8p6RgdugbreWASOCnBoNNhhNeS1XdFG2MOgncwva3kHY5rG/ZvT3232XGzmSYTyRCd3RyPHIubyOMD6Fu4u++LlU1XfBp2dpHx63Hp0Jpy9M50bN1zy5jg0u8Lhu44Y4HKwU9U1W3oOndPJBHd1CVrY318+Czm5xBHMAH9Clo9nqEduOw0T5ildNHGZT0bHuzvEN5cd4r607QqWnSxyVzOeiDmxNklL2xh2MhoPIcFIWbtoHXrrqF3U4qtfqMBe2MPkd0jy127k4GAM59K2bOtOhtTQuEEbWU2WBJK8huXHGDjxfJxWQbP0Q6yA6x0Nne6Sv0x6Il3MhvIH0rC3ZfTRvl5tSyPaxvSS2HOcAw5bg+LCGrRp7VTW6wZBXgluPuGqzdc4RE7u/vZIDsY8WMrLr20M+iQROsGg6YM35oWvk3jx/icP8Auwt33OUOgfHmzvPnE5m6d3SCQDG8HcwcL5sbNULLXCeS2/pIxFKTYdmZozjfPjxkq9/T3NWHaee3HLo5oBplktgBr3lrSC0/Cx4k03X57WoQULFWOOYvljnLHkhrmAHLe0HPjUjqWlVtSjgZY6VpgeJInxSFjmOAwCCFqjZug2KFjHWmPie6QTsncJXOd8LedzOVIJtp1NoLt6enBVpwb9hkj3OfId1gY8N8QycrPFr0slSrMa7AZ77qhG8eADnDeHp8H9K29P0SjpzoHVWPaYI3Rx7zycNccn5eKxN2b09tplj/AOR4E5sMiM7ujZIc5IbyGcn6U6d8/Y1175e6M2K1iTUInVIx0japeJ5ZXneLi926GjxjHj+ZWpRI2d05jWtibNEWxvj3o5S1xa47xBI58TkdilWNDWtaM4AxxKEPUREUREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREGtpH7p1X+1j/AEYlJKN0j906r/ax/oxKSUx4Jtf8v0+wiItOYiIgIiICIiCI0j9zTf2uz/rPW8tUaQWOk6HUrsTHyPk3GiIgFzi44ywnmT4173rm873/AKsP7NYi4iqejKcZmZv7tlFrd65vO9/6sP7NO9c3ne/9WH9mrc9Gfh/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/8AVh/Zpc9D4fxff2bKLW71zed7/wBWH9mneubzvf8Aqw/s0ueh8P4vv7NlFrd65vO9/wCrD+zTvXN53v8A1Yf2aXPQ+H8X39myi1u9c3ne/wDVh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/8AVh/Zpc9D4fxff2bKLW71zed7/wBWH9mneubzvf8Aqw/s0ueh8P4vv7NlFrd65vO9/wCrD+zTvXN53v8A1Yf2aXPQ+H8X39myi1u9c3ne/wDVh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/8AVh/Zpc9D4fxff2bKLW71zed7/wBWH9mneubzvf8Aqw/s0ueh8P4vv7NlFrd65vO9/wCrD+zTvXN53v8A1Yf2aXPQ+H8X39myi1u9c3ne/wDVh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/8AVh/Zpc9D4fxff2bKLW71zed7/wBWH9mneubzvf8Aqw/s0ueh8P4vv7NlFrd65vO9/wCrD+zTvXN53v8A1Yf2aXPQ+H8X39myi1u9c3ne/wDVh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/8AVh/Zpc9D4fxff2bKLW71zed7/wBWH9mneubzvf8Aqw/s0ueh8P4vv7NlFrd65vO9/wCrD+zTvXN53v8A1Yf2aXPQ+H8X39myi1u9c3ne/wDVh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/ZsotbvXN53v/Vh/Zp3rm873/qw/s0ueh8P4vv7NlFrd65vO9/6sP7NO9c3ne/9WH9mlz0Ph/F9/Y0j906r/ax/oxKSWrp9JtJs2JpZnzSdI98u7knda3+KAOTR4ltKxwY2kxOWgiIqwIiICIiAiIgYPYV7g9hXJLmmbR6jqWo2aMNySub1hjHMmwMNlc3gN70YWL3P7W+TX/X/APJcJ22UTW7L6WHgNnljGXmxr31dgwewpg9hXH/c/tb5Nf8AX/8AJPc/tb5Nf9f/AMlPOy/DK/2/Z/7o7/N2DB7CmD2Fcf8Ac/tb5Nf9f/yT3P7W+TX/AF//ACTzsvwyf2/Z/wC6O/zdgwewpg9hXH/c/tb5Nf8AX/8AJPc/tb5Nf9f/AMk87L8Mn9v2f+6O/wA3YMHsKYPYVx/3P7W+TX/X/wDJPc/tb5Nf9f8A8k87L8Mn9v2f+6O/zdgwewpg9hXH/c/tb5Nf9f8A8k9z+1vk1/1//JPOy/DJ/b9n/ujv83YMHsKYPYVx/wBz+1vk1/1//JPc/tb5Nf8AX/8AJPOy/DJ/b9n/ALo7/N2DB7CmD2Fcf9z+1vk1/wBf/wAk9z+1vk1/1/8AyTzsvwyf2/Z/7o7/ADdgwewpg9hXH/c/tb5Nf9f/AMk9z+1vk1/1/wDyTzsvwyf2/Z/7o7/N2DB7CmD2Fcf9z+1vk1/1/wDyT3P7W+TX/X/8k87L8Mn9v2f+6O/zdgwewpg9hXH/AHP7W+TX/X/8k9z+1vk1/wBf/wAk87L8Mn9v2f8Aujv83YMHsKYPYVx/3P7W+TX/AF//ACT3P7W+TX/X/wDJPOy/DJ/b9n/ujv8AN2DB7CmD2Fcf9z+1vk1/1/8AyT3P7W+TX/X/APJPOy/DJ/b9n/ujv83YMHsKYPYVx/3P7W+TX/X/APJPc/tb5Nf9f/yTzsvwyf2/Z/7o7/N2DB7CmD2Fcf8Ac/tb5Nf9f/yT3P7W+TX/AF//ACTzsvwyf2/Z/wC6O/zdgwewpg9hXH/c/tb5Nf8AX/8AJPc/tb5Nf9f/AMk87L8Mn9v2f+6O/wA3YMHsKYPYVx/3P7W+TX/X/wDJPc/tb5Nf9f8A8k87L8Mn9v2f+6O/zdgwewpg9hXH/c/tb5Nf9f8A8k9z+1vk1/1//JPOy/DJ/b9n/ujv83YMHsKYPYVx/wBz+1vk1/1//JPc/tb5Nf8AX/8AJPOy/DJ/b9n/ALo7/N2DB7CmD2Fcf9z+1vk1/wBf/wAk9z+1vk1/1/8AyTzsvwyf2/Z/7o7/ADdgwewpg9hXH/c/tb5Nf9f/AMk9z+1vk1/1/wDyTzsvwyf2/Z/7o7/N2DB7CvCCOYXIPc/tb5Nf9f8A8lZe55BqdLVNTq6s2dknV4JGNmk3uBdIMjifirWG1nKa3actv4PDZYTlG0ifSP8A6vS93T2FY5TiJ5/6T/kuAUdndtbdKvZgram+KaJsjHi18JpAIPwl2fOzynHk/Qe6ewpunsK4H7ltufI9T+1f809y23Pkep/av+aUx5s9HfN09hTdPYVwP3Lbc+R6n9q/5p7ltufI9T+1f80o82ejvm6ewpunsK4H7ltufI9T+1f809y23Pkep/av+aUebPR3zdPYU3T2FcD9y23Pkep/av8AmnuW258j1P7V/wA0o82ejvm6ewpunsK4H7ltufI9T+1f809y23Pkep/av+aUebPR3zdPYU3T2FcD9y23Pkep/av+ae5bbnyPU/tX/NKPNno75unsKbp7CuB+5bbnyPU/tX/NPcttz5Hqf2r/AJpR5s9HfN09hTdPYVwP3Lbc+R6n9q/5p7ltufI9T+1f80o82ejvm6ewpunsK4H7ltufI9T+1f8ANPcttz5Hqf2r/mlHmz0d83T2FN09hXA/cttz5Hqf2r/mnuW258j1P7V/zSjzZ6O+bp7Cm6ewrgfuW258j1P7V/zT3Lbc+R6n9q/5pR5s9HfN09hTdPYVwP3Lbc+R6n9q/wCae5bbnyPU/tX/ADSjzZ6O+bp7Cm6ewrgfuW258j1P7V/zT3Lbc+R6n9q/5pR5s9HfN09hTdPYVwP3Lbc+R6n9q/5p7ltufI9T+1f80o82ejvm6ewpunsK4H7ltufI9T+1f809y23Pkep/av8AmlHmz0d83T2FN09hXA/cttz5Hqf2r/mnuW258j1P7V/zSjzZ6O+bp7Cm6ewrgfuW258j1P7V/wA09y23Pkep/av+aUebPR3zdPYU3T2FcD9y23Pkep/av+ae5bbnyPU/tX/NKPNno75unsKbp7CuB+5bbnyPU/tX/NPcttz5Hqf2r/mlHmz0d83T2FN09hXA/cttz5Hqf2r/AJp7ltufI9T+1f8ANKPNno75unsKbp7CuB+5bbnyPU/tX/NPcttz5Hqf2r/mlHmz0d7IxzRUvuVwahV0W/V1cTNtw33Nc2Z+85oMUTgM5Pidn51dEdYm4sRERRERAREQEREEXsn+9c/943v/ACpVMqG2T/euf+8b3/lSqZVQRQ2tbSU9JcY3h8soGXMYQN35ST+jmsOhbW6frE/VmCSCwfgslx4fyEf5LHmY727er0f0m3nZ+buzu9U+ixWrMFOvJYtzRwQRjefJI4Na0dpJ5LFZ1GjUpdetXK8NTAd08kgazB5HePDitPO2kWtNqNGCiL01yCOoWhwnfIAzB5He5cV92LdarUdbs2IoqzW7zppHhrAO0k8MKjMi1pNRoxGsJLkDDaOK4dIB0xxnwe3h2LWdtBorLxoP1ai24HbprmwwSA9m7nOUEki8c4NaXOIDQMknxBalTVtNu1JLdS/VnrRZ6SaKVrmMxzyQcDCg3EWrU1Kjdpm7TuV56oBJnikDmcOfhDhwXtDUKWo1us6fbgswEkdLDIHtyOfEKjZRaFTWtKuzywU9SpzzRZMkcU7XOZjnkA8F9d+NM6gL/fGp1MndFjpm9GTnGN7OOfBBuotc36YttqG1B1l0fSth6Qb5Z8bHPHpSjeqahCZqFqGzEHFu/C8PbkcxkeNBsIsMdutLZlrRWInzwgGWJrwXMzyyPFlZkBERAREQEREBF497Y2Oe44a0ZJ9C1NI1SnrOnxahpspmqy53HlhbnBweBAPMINxERAREQEWGG3WsSzQwWIpJYCGysY8ExkjIDh4lmQEREBERAREQEREBQcf8M73921v9WdTig4/4Z3v7trf6s6CUn/ESf1D/AJLR2Q/gnon93wf6bVvT/iJP6h/yWjsh/BPRP7vg/wBNqglkRVjW9ttP0uZ0LY5LL2HDjGQGg9mSeJ+RdNnss9pNYRbGe0x2cXlNLOihNnNqNP2gD2VS+OwwZdBKAHY7RjgR8nzqUuXalGNsl2zDXY5wY10rw0Fx5AZ8ameGWGW7lFSuOWOcb2M3DOi1b+pUNNbG7ULteqJXbkZnlDN93YM8yvq1eqUzCLdmGHpniOLpHhu+48gM8z6FlpsIsFy7Voxsku2Ya7HvEbXSvDQ5x5AZ8Z7F469UZcbSdZhFpzDI2AvG+Wjm4N549KDYRRtPaDRb1o1aWrUbFgEgxRWGucCOfAHK3bVmCpXksWpo4YIxvPkkcGtaO0k8lBlRah1OgJq8Ju1ultN3oGdKMyjnlo8Y+Ra1XaPQ7lsU6msUJ7RJAhjssc8kc+AOfEqJRFgqXat3pep2YZ+ieY5OieHbjxzaccj6FjZqmnyRWZWXazo6pLZ3iUEREcw4+L51BtotSXU6EOnjUJbtdlItDhZdKBHg8jvcsL2TUaMVDvhJcrspbof1h0gEe6eR3uWFRtItPTdW03VWOfpl+rba34RrzNeB8uCtxAREQEREBERAREQEREBERAREQEREBERAREQEREBERBB6L++m0P8AeLf/ABYFLqI0X99Nof7xb/4sCl1FEREBERAREQEREEXsn+9c/wDeN7/ypVMqG2T/AHrn/vG9/wCVKplVHF9efYOr3GWSd4TvOD8vD9GFg03pe+VPoM9L07NzHPO8F1HX9laOtS9O8vgsYwZI/wCN8o8a+NB2RoaPOLIc+xYAw2STHg/IO1eD+mz375P1Ef8AM7D+mqviqq75MfdI/gJrWefVj/6VO2uuG5R2U2fipWL7X147VqtWAL3RtYABxIGCf8letrNnn7SUmUnalYp1ifw8cLWnp28PBJPLl4lKV6NWt0ZhrxtfHEImybo3gwchnnhe6I6+n0t+Xmf3+tORO1F8vcl1fTLjJIbOlziF8U3B7GbwLd75j+hW3aHUqOu9zzU62jW4bs0dFu/HA8PLeA5gfIVcH0KcnTdJUru6bHS70TT0mOW9w4/OlWhSplxp068G/wDC6KJrN75cBXLWJjqRNTExyc1frFDXNR2Gr6TZZamrSb87IuJhAjAO92ce1VvaOpNPrO1Ur4qh01mpwtuWDDv2K7T/AB2HxDtXbq9GpVe59arBC9/wnRxhpd8uAvrqdXEw6tDif8d+DH4T+t2/OkzrffL2SIqK75+7C90TtIc6CTpIjXO4/Od4bvA58a4js5JYp6S3QoN/G0YYYiP4pDyJf8IXd2RRxxCKONjY2jdDGtAAHZhYmUajDEWVYGmLPRlsYG5nnjhwTnMrGmNOR1bztN7kY06iHPtX7stKuyPi52XkHHzA/St/YqxDp1vX9n79W1pFKet1uGOzhr2M3d2QjBI5jK6a2hTb0e7UrjonF8eIm+A48yOHAr7kq15ZRLLXifIGlge5gJ3TzGez0JOt3z9vc6Vy9/Zy/YKanS1V2hUe9WqR9Se6DU6MQbI1vxJSPGflUONTpu7msOz7Z2nWG3mxupf/AL0Hpc/B549K7NVpVKYcKdWCAO+F0UYZn6F4KNNtk2W1IBYPOURN3z8+Mpz171tO/pTlXdEratPtbHBorw2x3kd0rQcPfGHeE1p8Tiuh7GWdMtbM0JNFY2OmIg1sY5sI5tPpznKljBCZxYMMZmDd0Sbo3gOzPPC8r14KzCytDHC0kuLY2BoJPj4JHCu+M+5PHvpHs5myxNF3PtrdSimkivyXrBfKxxa9ha4NaMjiMABe7SHVdE2L0+eDVr07788LrtqaYjo2ubxDSAejb6QFfKWg06c+ovY3fh1CTpZq8gDmb+MEgHt4ZUi6GJ0PQujYYsbu4Wjdx2YU5fp9F5/r9XK7FvUqfc92glj16O0IpGGtLWuumfACRlpkwCVvaG7UNH2tkoRanevtsaN1zcty9J+Gzw3ewegLoDNOox13VmUqzYHnLomxNDXH0jGFkFaATCYQxiUN3BIGDeDezPZ6FZ7/AEr+Tv6uc7AapTkpO1O9r967rZgmks6e+xkM3Sc4ix4OABj5VE7H7QWrO2GkOr3ZzV1Fkzpa8uoGyRjiN4boDCOwLrUdGpFO+eOrAyZ/w5GxgOd8pxkr4g06hXeHwUq0TgS4OZC1pBPj4BW9bTlTj5sapFptjXm67qXTV9d6tHAbBMXRmTBBaef/AKW93SNoZRqmoxUrVmnZ06vG9ru+Bia8njlsQad/05OF1Q0KZjMRqV+jL98s6JuC742Mc/SvJtPpTy9LPTryS7u7vvia52OzJHJZ5RHfBq9Znvi16s77Oz0U8pzJLUD3HtJbkrlPcyvWnWNCqavPPU08RSnTWxSlsdqXfO9vkHiR4mnguytY1rAxrWhgGA0DgB2YWEUKQjijFSuGQu3om9E3DD2tGOB+Rav4pnvmzXw7rkGp7T2ZNpGXdOt2a5bqoqvgl1Au3m5wfwG7hrT2k5UhtUL1vaPasM1nUqsWnUI7EMVawWN38HmOzhyGF006bQMrpTSrGV5DnP6Fu84jkScLI6pWe+V7q0LnSt3ZHGMEvHYe0LNfDXfDuWr1vvj3Dmuyk2oVNp9AEur3rjdX0p1ixHZl3mB+AcsHJvzKHj2kmbs9QpP1ax30Gv7ksZsO6UR754O453eXA8F2JtSsx8b214WvibuRuEYBY3sHYPQvh2nUXSuldSrGVxBc8xN3iRyJOFq43r743/DNfDMd8K/lWm//AB+6i5sHBtrTN6cDta/wSfpIVuUdV0evX1m3qu8+S1ZY2Mlx4MY3k1vz8VIqcojvivOZ74CIiAiIgIiICIiAoOP+Gd7+7a3+rOpxQcf8M73921v9WdBKT/iJP6h/yWjsh/BPRP7vg/02ren/ABEn9Q/5LR2Q/gnon93wf6bVBIXek6nY6DPS9G7cx8bHBcBldI556UkvHA58S/QiqeubB6dqlp9mGaSpK85f0YBa49uDyX0v+P8AFYbCZjPm8HjfDZ7aInDkoGw3Te67Tegzvb7t/HxNw5z6P/eFde6z+8VD+8oP+5TWzey2n7Ph762/LYkGHzSc8dg7AsW0Gy417UqU9vUbDadV7ZDRYBuSPachxPNcvG+Ix2+2jLHhFfSbdfCbHLY7KccuM39YUXuiyy7QbUzabW065qEWnU3cKgB6Kd/wXHJHLHyr3V9ei1LZbY7UrcrIjFqUbLLnnAY5nB2foXVo68EUkkkUMbJJTmRzWAF59J8awP0zT3w9C+jVdFvF+4YWlu8eZxjn6V48dI/Sf0m3qnX6x9KUvujajT1PZatf02zHbq1dSgkmlgdvhjWniTjsyF81tSp653Ta9vSLDLlWDSntkmhO8xpLuAz2q9Q0aleB0EFWCKF+d6NkYa12e0AYXtapWqMLKlaGBh4lsUYaD9CR3+lE9/rbhezlVwt6Pa1EVK+lnWJt25FF+GEocd1j3+JpXV+6KR7h9ZJ5dWP/AKU2aFIwdAalfoS7f6Pom7u9zzjGM+lZZYo5onRTRskjcMOY9oII9IUyi8N1Yms97vi5h3Ny+ptA6LaLcdqlqjE+hOD4BrhvFjB4iDz7Vq9yqZnX+jNvQsm1PiB0X/zScnk7PL/0urGpWL4nmvCXQjETujGY/wCr2fMsUOl6dBOJ4aFWOYEkSMhaHDPpAytX8VsxHw18vso3c71rS6lvXaNrUK0VuXWZujhfIA52TgYCh26tR0jT9uNN1GwyC9PYkdDA84fKHN4Fo8fzLqHenTen6fvfU6be3uk6Bu9ntzjOVklo05p2zzVIJJm/BkfE0uHyEjKzMXFelfb2aupv1v7+7lmvzTHQdkdmjQs25HxMs3KcDQZHRsHLBIHPtWvDqEj+5PtBo9qOSCzpb+i6Gbg9sZeCzI+Th8y6/wBXgNgWDDH04bu9LuDex2Z54WN9GnIZi+pA4zYEpdG09JjlvcOPzq5fFfqmOlejm/c9quqbZ2BqoqVbztOiFaGnF0cViI4Jf6XA8CuoLEatcyxymCIyxDdjfuDeYOwHxLKrM2kRQiIooiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiIIPRf302h/vFv/iwKXURov76bQ/3i3/xYFLqKIiICIiAiIgIiIIvZP8Aeuf+8b3/AJUqmVDbJ/vXP/eN7/ypVMqoIq1S1jXZts7emWNG6LR4o96K9g+GeHj5Hx8BxGFZUBFQ4BHFNU1E576y6tLBM/J33Rgvyw/9IaAQPQFh2Sb1TVKNuw2GGG5BM+OeOTL5xne3rGTgEDszx8Y5JGvfpZOnfrToSKi622GW1rN+Yg26joDRk3uLAeW58pz8q+KbWtnp6i4Y1eXVXQTOz4RZh2WH/pAAOEjUnRfUVY1WW/HtlV73V69h509+82ew6FoG+OOQx2T8yi6Wo2YNKnhD7MOoTahacI6HRSnDXHe8KYBu6MjicFTlffGiY176WvaKhw6zrWp1YJoNR6pu6WbTgyCN2/IHY45B4HHHHzFbVTWL9I7+q6i6aKxpzbQLK7AYXkgbrABxHEfCz8qvf39jv7e65IqFFresyCxTbasQzM1CCBstqKAytY9uTkR5Z8nj7Vnjva5WfLNPq5niq6pHTMbq0bemY4tyXEDIcN/+LgcOSRr38veDv7+y7IqS7XbljWGw1bV3qdyKx0ckscDWgsacGPHh8CMeGMLHVs6vU2e0y4dUtT1Oh6W1JG2AzN+QObgsHHP8ZIJXpfMkjIo3SSvayNgJc5xwAO0lVK1tBZjo6tMy20GG3BHXLmNBDHlnixxyCeax3LF3UtA165Pec2OOO1A2k2Nga0NBALiRvb3DPMDjyUnSL771I1mlyaQ4BzSCCMgjxr1UeXU9W0OCWOS8LmdNFiMyQtaIXBzWn4IGW4dnjk8OamtFtXWaxZ021d6/HHAyZtgxta5pcSN07oAx4xwz8q1WqROl996p5FB6rrGpVILT4tEsFsTHFs5mhLTgc8b4OPRzWKTrW0Wx46212l2LUTS9kh+DxBwcEHB5c84KzyXmsKKgSEQxV9O08d5ZYNUhisii5j43bzcgtLm/JwIHHnlb13XbUWuVY6di3LXdbFSUyxwCEuxxweEhd48gbqvf29zv7+y3SyxwsL5pGRsBA3nuAHFfapE+q6nVq3INRsyOvgxva10cToNwyAZjIGfmfxW3JrtuOrIXWWiUayKjQWtz0Zfjdxjs8fNI17+XuTotiKm09R1jpK12bUukgm1SSoavQMDRHvvaDvAb28N0ePHoWztppGm25NNntUK00z70MTpJIgXFhd8Ens9CRrXr3+5Ol998FpXxFLHMzfhkZI3JG8xwIyOfJU2PUbtTflpzxQ1q+oNpR6YyBgbuZAznG9vccjBx6FqbPX9TmZdoVJTTfCJpKrXMa7rbt85OTngDwxwPHPYg6AipPujv6j0c1GyK1SxPDTbKY2no3lpdI4ZHPOGAHhnxKd2dvWJjerXLDbBqWjBHY3Q0yjdDuIHDIyQcdiV3380S3Sx9N0PSM6Xd3tzeG9jtx2L7VK2k1GzQ2tj6vmJk1Rsc1wtDm1mmQeEQfo7B419s1fX7GvzxU4J5K9W02B7MVxGY8DL3EuEm9xyMDHoKRrHfVZ0W+KWOZgfDIyRh4BzHAj6QvtUzZa/LA+nVMrWVnVrEpDgOLmy88+gFadvae6dm61uvatvuspdam6CKDoyDnBkL8cDg8GcU5X3z9jnS/oq/o9q/qGsXTLcLKtfotyBkbfC3owTvEjOMnhjCsCTFJE2IiIoiIgKDj/hne/u2t/qzqcUHH/DO9/dtb/VnQSk/4iT+of8AJaOyH8E9E/u+D/Tat6f8RJ/UP+S0dkP4J6J/d8H+m1QSyIq1slrGu6pc1SPW9H73w15d2s/BHSt49vPxcRw4qiyr4dLG2VsTpGCR4JawuGXAc8BeyNa+NzXgOa4EEHkQuYQ2H6NQ0SbTKrd7FzecxgLYhv4MhHjAA5DsUHUV8yyxwxmSZ7Y2Dm55wB86qtrWrNSPWf8A9QbIyrRilgmc1g3i4HLuAwcnHoUfLbvx9/bZ1OZ5jjrlleSOIxjea0k43c+M+NUXznyRQ2v3nVqleKGW2y1YOIm1GROkdgZOOk8ADHjKg9F1fVtYfpcXXTXbLWnkmc2KMvcY5Q0eItGRzxkdniKczla6oqjW127JU0fNqPrFq5NE8Oa3wg0vwMAcMYHJb2zN24+zYp6tPO+8xokcxzY+j3SeBjcwAlv9bikaosCKk1dY1TphbdqbZmHVnUuo9EwDc3iOYG9vAceeMDksNLV9otSimsBlmKrIydr34rhtfdDt0sw4vLsgAhzfHyCl6X31arWl8RVDQb9uu3SILGoyWIp9LdYc+YMzvAMwMtaOAyfT25WnDreqX6cb49UbU6PTn2zKIY3dOQ5wGcjAaABywfSrlFd/P2SNe++q9oqHqe0t2LSqtqtYtPsQwQyWRFFCIcvI+GX4dxB5M4qYrXr0O0Ih1OxK2Cy54qNibGYXADOHHG+HgA8zupWtJelrDLLHC0OlkYxpIaC5wAyeAC+1EbS2pK+nQy13My61A3JaHAgvAPP0eNQU20Nvv5EKk1t9KczsBmjhEW8xp+Bj8IcEfxhhRV0RUaDWNapVKtyzdF02qE0/QugY0MewAjdLQDjjxzlZa+sXKF0DUda61WfphtuLYGB0bi4AboaOI48AfnJVrWu+fsd/b3XRFQhrmskXabbNiKaO1UjZLcigMjWyuw4ER5byHDODx4qxaBYu9PqlK7bNt1SVojmdG1ji1zc4IaAOHoCcr75e4m0VFo29ftnSy7W3MbqDpmuDasX4IMJwW+Dz7c5HoWH3QbQWm1KtQTSWOrPkdJXjgBme15aN4SOaA3gM7vHj4kF9bLG6R8TZGGRgBcwOGW55ZHiX2qaL8ta/qktrpq9yeCnGGVmse8SuDvBbvZbzzxPBaMe1GqV6gmsSSODbM9ICVkW+ZN0GMu6PLc5yPBOEHQEVHo7RX3Mmhv2pRLSiFewa8LC99lzvB3QRji3jx4cV8UtY1m70FIXJq8vfJ9Z8ssULpdwMLuIZlm96R9CUL2ig9C1GYaTcl1Sz0hpTzRvsbgaXNYT4RaOGcdgVck2j1aJupsims5bUjs133YoA4bz93gI/4pB5OAKC/r4ZLHI97GSMc6M4e1rgS0+nsVR2m1W7pNd8da/fnt1o+nmLIa4jDSeG+XY8HmAG+F8q032NSgsa1qlS90LI567nVxE1zZN5rQckjI58MEJGpK+oviGaOZpMb2v3Th26c4PjB9K+0BERAREQEREBERBB6L++m0P94t/8WBS6iNF/fTaH+8W/+LApdRRERAREQEREBERBF7J/vXP/AHje/wDKlUyobZP965/7xvf+VKplVBERBrDTqLbxvNp1hcc3dNgRN6Qjs3sZwscOj6XA6d0Om04zYBExZAwdLnnvYHH51FadtMJrOtRXYWwN05zixwdnpI2kgu9By08PkTR9pZLWgx6ld0+dkjpJGPhrMMpZuuIyfoUjgJeTTNPlmgnlo1XzVxiGR0LS6If9Jxw+ZfQ06iLxvCnWFwt3TYETekI7N7GcLRG0envnjhhM0z5IWzjooi4CN3JxPiCyd/qHQVZt+TcsxPljO4eLWDLs9nBUSBhiMwnMTOmDd0Sbo3g3njPYtefS9PsR9HYoVZY98ybr4WuG+ebsEc/So+jtVpdwuIdPCwQGw188JY18Y5uaTzASParTHQzSv6xF0TGyFksJa5zCcBwB5jJShKMpVGDDKsDRudHgRgeDz3fk9COpVHN3XVYCOj6LBjHwPi/J6Fq3NcoUpLMdmRzXV2Me/wAEnO+SGgdpJHJRVvak1tSqMfUuCCavJIYerEzZaRxx4hhQTcGl6dXYGV6FWJocHhscLWgOHI8BzHaspqVnBwNeEh0gkcDGOLxjDj6eA4+haNDVoL95jatgPikqtnYzoyOBcRne+bktbvrqd2/ai0mpWfXqS9DJLYlLS94ALg0AHlkcSrzRJRaZp8Nh1iGjVjncSXSshaHEnmSQM+MrA7Z/RXbu9o+nndeZG5qs4OPNw4c/Svhm0FB941A6Xe3zEJejPRukAyWB3Iu9C1a+12m2fxLLZ3mPfEXQOAl3M7wafGRhT1X0Sc2k6bYs9an06pLYAA6Z8DXPwOQyRleP0jTJLT7UmnU3WZGlj5nQNL3NIwQXYyRjxKLp7W07FWnLJUvRTW2l0UBgJe/GM49HFbNrXoY5Z6oisQ2BDI+F00JayQtGTunx4SdII1SZrVy7fMERdudHncGdz4vyehfFKjUoRmKjVgrRk7xZDGGAntwFEXdbsVNkq2q7kDrEkUJcJHFkYL90Ek8cDislbXWQV4n6tYpDpZHMZLUkL4hgZw5x5FWYqZSNYhNrFarV7kD69uCKeF4w6OVgc13yg8CoC7tVBViktMjsTxiKJ7YGVyH4e7dDs+nsVgrTdYgjm6OSPfbnclbuub6CPEUpWv3p00Ueod7qnU+fV+gb0f1cYQaVposdYGn1BOMfhRA3e4cuOM8FuIg0a+jaVWbK2tplKJsrg6QR12NDyDkE4HE5X07SdNfbNt+n1HWiQTOYGl5I5eFjPBbiIMIqVg1rRWhDWydI0CMYD853h6ck8fSvuWGKbd6aNkm44ObvtB3XDkR6V9og1jp9I3RdNOubYG6JzE3pAOzexlfFigwwYpR1YLDMmCV1cPETjzIAI5+ghbiKCN03Rq1PSG6dKxlmM5MvSxgiVzjlxLeXElZDpFIOpdHAyKOk8vhiiaGsaSCM4A9JW8iowy1K0znumrxSF7OjcXsB3m/FPaPQsL9K06SzDZk0+o6xCAIpXQNL48ct04yPmW4iDTn0nTbEccdjTqkrInF0bXwNcGE8yARwK8l0jTJhEJdOpvEI3Yg6Bp3B2Dhw+ZbqIMcUEMLnuiijY5+N4saAXYGBnt4LIiICIiAiIgKDj/hne/u2t/qzqcUHH/DO9/dtb/VnQSk/4iT+of8AJaOyH8E9E/u+D/Tat6f8RJ/UP+S0dkP4J6J/d8H+m1QSyItLT9W07UpLEdC5DYfXduTNjdksPYVRuPa17Sx7Q5rhggjIIWrV0vTqbGsqUKkDGb262KFrQN7njA8fj7VtOO60nsGVXND2o78MikgiiEccZfel6TwYDxw0drvH6AoJaXRdKlMRl0yk8xN3Yy6uw7jewcOAX3JpenSzdNLQqvl3Oj6R0LS7c+LnHLgOChr21ML9Nnl07fbOwMewWIS0PY5wG83PMceakjrdJsMkpc/djsiq7wD+Mzj6MnmqNu3SqXYhDcqwWIgchk0Ye0H5CkNOrA5roK0MZYC1pZGBugnJAx4ieK1H61Wi1DqU0VmJ5DtyR8JDJN0ZIa7xnAXumavX1Wm61SbN0O4HMkkjLWvBGeGeanqMjNI0xll9lmnU22HnedKIGhzj2k4yV90NNoaaHjT6NaqJDvPEELY949pwOKhqO1EDdLpTahvusTQ9LKIIS4Rtzjedjk1bY2m0surN6Z2bNg14/APF4GePYOXH0q+ier60nZ+lp00tnoIJbb5ZJOsmBokAe4nd3ueBntW23TNPZdddbQqttuBDpxC0SEHmC7GVpTbR0oqgt9HafW3nB0scBc1gacFzj4hw5r60/XGXtXuaeypab1YgGd0eI3ZaDz+fgkLLMdC0cwsgOk0DEx5kZGazN1rjzcBjgfStPXNn26lBFXgFCGCMEBstFspZnmYzkbh9OCvilrV25rtmkyCpHBXl6NzZJiJ3DAO+G4xu8e1feo7QRwx3YYop4rcUEksJnhIZJujiWnxqTwtY4txmiaYIq7JaNed1eMRxyTRNe4AekhJdD0yR1mVlKvDYsxujlswwtbKQ4YPhYysFHXYbFN0rGTWJIWM6XoIi4F5GS1vaR2eJfHunoGOAxstSSzue1tdkJMoLDh+W+LGeKs8dWY0ZNQ0brVajTgnbBTrSRudGIt5zwwgtaDkbvLsK226XpzbD7DaFQTvyXSiFu87PacZKhHbVxVNX1GtfZMIIHRbskcBIia9oOXnxcVktbTR0rXQmGzcL7nVwK8B/B+CDg8ePypxOCbNSANYIoYWOjYWxOEY/Bg9nYPQofSdmYaV2e1YFJ5liMXRVqTYI90nJLm5O8TwyT2clvO1muzUY6MsVmJ8pxHI+EiN7sZwHdq+NX12ppM8ME7LMk0zHPZHBCZCWtxk8OzIT1X0bEGladXZuQafUiZvB26yBrRkHIPAcweIWyyGJj5HsiY18hy9waAXeLj2qHobVaVfka2F8zGPidNHLLEWMkY34RaTzx418s2s0t1eed5niZFD0+JIXNMkfx2jxjiEEuypWj6LcrQt6LPR7sYG5nnjsysNjSdMtQNgs6dTmhaS5sckDXNBPjAIwsOla5U1SaWGBs8csTQ4sniLCWnk4Z5grFtBrkOh9TktGNleaUskke7G4Axzs+k8MY9KTpxI14N6XT6UrJGS0672SBrXtdE0hwbyBGOIHi7F4zTaDImwso1mxMeJGsELQ1rhycBjgRgcVESa1bbBFLOxtWSeKeWCBzS9zmtaC0uPJp8ZHpX3pu0tSevTbM9zppWwtkeyM9G2V7c7ufEfR6QnNOSVfp9J7Z2vp13NsHMwMTSJT/wBXDj86QadRrtY2vSrRCN28wRxNbunGMjA4HHBaE+0unwlzGixNIJXRCOGEuc4tGXEAcwM81uM1SpJpTtTjl36jYjKXtH8UDJ4dvBTla+jYZBDG17Y4o2te4ueGtADieZPaStaHSNMgY9kOm042P4PayBoDvHxwOPJRPu10viBFfLhGJg0VXZMX8oP+n0rat7TaZVcwOfLI0xNmfJFEXNijdyc8jkCqN+1ptC5IyS5SrTyM4MfLC15b8hI4L7NOqWSMNaEtkIL29GMPxyz24wFFWNq9Mr25K7jYd0TmNllZCTHHvAFuXcsHKmZZGQxPlkOGMaXOPYBxU4RZxeQwQwb4ghjj33F7txobvOPMnHM+lZFWGbRak2nDq1nT4GaVM9o4SkzMY44a8jGMcRwBytittTVkbefNVtwMqzmAOfCfwrsgAN7SSeSon0WppuowalA6WvvjceWSRyMLXxuHicDyPEKI92elGQMbHdcXvdHGW1nESvacFrT4ygsSKFO0+nGpXsRCxKbG9uQxQl0ng/Cy3mMeNfE+1mlxdD0ZsWOlg6w3q8Dn/g84JOOWCOKCdRYqtiK3Wis13h8MrA9jh4wRkFZUBERBB6L++m0P94t/8WBS6iNF/fTaH+8W/wDiwKXUUREQEREBERAREQReyf71z/3je/8AKlUyobZP965/7xvf+VKplVBERBV7Oybp5mSG2Gg3JJZmhn42F7g4xn52t4/L2rHb2TsTVhALcL4umnkdFI124ekfvA4aQctzjjw4q0xTRTBxhlZIGOLHbjgd1w5g+n0LH1uDrvU+k/8AkdH0u5g/BzjOeXMqehfNEaJs87TSA+w2Roox1eDMHwc8f0rRr7MaiG1YbF+sYKkE0MQZC4OcHjALiTzHoVsXjiGtLjwAGSrPqRpwV61sx1utVry2QI4qElR5a3iS8N8IfJu8liubNXdSjndqF2DrHVerwOhiIa0bwdvOBPEktHLgrDTtQ3asVmq/fhlbvMdgjI+QrMk8e++aRwVafZvUbktq3bvVhbk6F0PRQuDI3RkkZBOSDlSMGm3ZNRgv356xmjgfC5sDHBpycgjJKlYZop4xJBIyRhJAcxwIyDg8R6V9oqC0PQZNLsQSvsMkEdNtYgMIyQ8uzz9K8ZpWq0NStzaVbqdUty9NJBZicSx5ADi0tI54zx8ankSxVaeyEdTV3Wmx05YnTvna+Rj+lY5xJ4He3eBJ8S2odnXsq6ZA6y0in0u8Qz4e+COHHhjKsCKcqOdq9pGg3Kk2nPtWoJBRikhZ0cZaXNdjBOTz4cVoxbH2BqTbk1yKR7WTNMpa4ySdI0gF2XY4egBW9fD5oo5I45JWNkkJEbXOAL8DJwPHwSdeJGiF1HQpbOy8GkRzQ9LEyFu/LGXMcWY5tzyOFr29nLOp6azTtQfRgrGTflZRhMe/j4PMnHHifkVlRWZsjRWLOzVy1DY6a9EbEleKJrxEcb0b94OIz4+HBTlFl9r3G9NXe0sbuthjLd12PC5k8D4ltrWq6hSuSTR07leeSF27K2KVrzGexwB4H5UtGyi83hvbuRvYzjPHC9RRERARalvUqlLpOsylgja1zjuOIAc7dHEDtW2gIvC4AgEgE8hnmvUBEXgcC4tBBI5jPJB6iIgIiICIeAysNO3BertsVZOkicSA7BGcHB5+kIMyLDctQ0qslm0/chibvPdgnA+QLK0hzQRyIyEHqIiAoOP+Gd7+7a3+rOpxQcf8M73921v9WdBKT/iJP6h/yWjsh/BPRP7vg/02ren/ABEn9Q/5LR2Q/gnon93wf6bVBLKH0HZjSdAsXZ9LrdDJcfvzHeJyePLPIcSphFR44bzSO0YVXo7IClVhggsMYH13V7oazDZ2nOHAZ4OBPNWleEhoJcQAOZKlCn1NizBSmrgUWPLGRx2I4375a1wPhZcRxx4sLZsbOag+eSOK7XbSkvNuFpiJkyCCW5zjHDsVoByMjkit62nKlSZslYOsRX5rkUjo3yu6QtcZHh7XAA8cDGRyHiU/pNB1DRaunukD3QQNiLwMAkDGcLLb1ClSfEy7cr13zO3YmzStYZD2NyeJ+RbKnKl52pk2xGWVXZp2JYq4ryCzG/cc0OJyN1wOeJHHKzWtjTLZvyw2mQtmhaKsbYzivKMZeOPHkFbHODWlx5AZPBfMErJ4WSxEljxkEtIP0HiqKhqexc1zT4qTbkRiZUEGJWuIY/jl7QHAZOfHnkpvTdLtUdWtWGzwvq2WsLmFh32va0N4HOMYHYpdEtEDd0e9qGpxTWZ6jIK8wkhfDCRPgfxS4nGO3gotmxlg2pZ5rsLpHwTQmXceXyb44Odl2OHYMK5IotqnHslYqacdOoXWMpb7JBA5rsF2PDaSCDuk8cc8rENkbUWj974JaB3p5Zd98T8xFxyOjIdkEek9iuKKivS7OTSU9WgNwOffjjaJHs4gtYGkntzjK+J9nbXTOsVbUImF4WmCSMluNwNLTg58XNWREvWzlSp+5KeXWob9u1FN0czpC4tfvva4EbnwsADPDAUnDs/BU1KtYpBsMEMMsfRcTkvLTnJP/SplFBW27Ll1DTac1kFlWrLXkLW4L99uMjswsU+zN27Xcy9dgL46hq13RxEAA4y53HifB8WArSiog7lG9Vvu1CgGTSvhiriNwwGgOy5xOeWMrPrmjR6w+iLAjfDXmMkkcjN4SAsc3H6VKogrbdm7W7XifebJFVZPFCXsJfuSNAaHHPEt7fGMKLtaC3Z7Z6xRglkkhmjYIIoYHPc20APDaRnAJAPHkfGrwigrdfQLlWDTp6diFl+CFzZemYXMeXneceBBzvL7ZsnTZpb4Bh1w15IhZdngXg5O6DjHFWFFZ1I0QrdEkE4l6dv73dTxu+PPwvk9C0RszchgfBUuwtjs1Iq1oviJPgNLd5nHgSD48q0Inf39yNO/l7K6/Zk9R1KpFYa1tsxdGS0ncDGtGDx48lKU+s2oLUeowNjjdI6ONoPF0fLJ+Xit5EnXiRpwVdmzuqOqQ6VZ1Gu/SYXtOBCRM9jSC1hdnGOAyQMry7srNcjvVpbEDq01wXIQ6N281+RlrsHi3h4sHirSid9/oIDS9maUFVjLlOn0zJTKDW32t3sAZ4uJJ4eNe09n5K7NOBssd1SzLMcMPhB5PDnw5qeRLSlbi2euU5YrVG3B1qN0w/DRkscyR29jAOchZNK2cOnTNcyzvgUzXOW8S5zy8u+TJ5KwIpWlKiNBr3aEcenTNYatSrFHHMBgyvAIccZ4DgPpUuiKzNoIiIqD0X99Nof7xb/4sCl1EaL++m0P94t/8WBS6iiIiAiIgIiICIiCL2T/AHrn/vG9/wCVKplQ2yf71z/3je/8qVTKqK1SbtV7s7Ztur+53o/wAG7v73D/APLPPOeCsqL5ljbLE+N+d17S07ri04PpHEfMgoct5tajbhcHN6bVLOJTdfVY3B5OkZl2TngAOOFj03UrDIINQvMnmlGjvD91xa8npgPhcCOHM8/Grzp9GtptZtalH0cQJOC4uJJOSSSSSc+MrZTv6Ud/W3N6dq7bbJUZdnjrnUoGMfWvyz+A4HeAlcA4jh83iKtGzwlij1ao+exNHXsOZE6eQyPDd3ON48T86sCKTrEx3y9vqc+/VzHS7msV9nZmF0sdwVIzSjje4R9X3gHuGAfwg45OCRwx6bTsXLYlgul9+tarB4ELYbz7RiOPCDpHNaeeDg5wrKitimbP6/p1bZuau2yya5AbDnVIZR034x3i5jhxyoM6pZFK+OvzQ1G2q27LXvy2N1rs7+JXAH5QMgLp61tQow6hHEycvAjlbK3dOPCachOZyUrvmyGpbihs2LemSWgypbm1CSJrfAy7M4y7dzkDnx4JpDrurs0OC7dvRsdFb6XoLMjC/ceAzL+DjgePgT85V+RBzjr0zqkPfjVb1aFlSUVpWTujdNM2RzRkjG+7dA4HnxOF86prVoaTp/RSTtux1IJBLJekiMpdjO7G0ESnnne4BXrVNM75NDHXrldmC17K72tEgPiOWk/RhbdeGOtXjggbuRRNDGNHiAGAkd/Unv6KTZFve1HURfviWDUomRRtncIwwuaHN3ORByeY+RS209ytQ1rQLN6xHXgbLMHSSuDWjMZxklWREFJ1baCGGbWXs1I9HY0+N9Do5SRI7ww4x45nOM49C1NX1iwL1JtZ00dmJ1dri+9I0yB2N4iEAte3jxc7C6CiRpJOqA2WillNy3Zs2pZOtSxsbJM4sYwO4ANzj58ZVfnuV3t13otYr1NzVAXl1l0LZBuAbhkb4TMkHiOxX9FPb29hQqdqo7XNP1Kz16Ey6YTXhfclJle1/wAEeFh5I4jPPgVHd9bs0WqdTszRRSUhK3o9QksOjeXtHwnDwHYPFrSQF05Fe/uKXZmfok+p1zNes1jDC4dNcfljnEgnpScsb245eJbOxWpl1aeG7Zad64+KqDZfPvNxvYbI8Bzxz4lWtYpa0MtiGeSMOlh3ujcf4uef+SRKKftlLaM+qQwuc9raVZ8cTnHc3+nPH0chkrHBqk1RtCbVLs0M0eoOZqfSSkRxksdugDkIz4OO3x8VeUSNFnXv0pzttivdvabf1C5abV75WGMlNqWJoGBuDIcOBPLtypjbrUDXiZXj6SOUxPkjl69JWbvDkAWAl7uxuMK2IpWlETrbn8hvX6uoW5tQ1CKWtpMM8TYZ3RtEu44kkDgeIHA8PQsV6QQT7QTtuWodSlpQywAWZBkFnhOazewcH0cPQuiorPGSNK76Of7Rm/Q1COtHqJr1jX34rFzU5YQZyeJJDXB3i8A4HE4C+td1a0zUarInuZcgkgZI4XZGCUOI3iyAAte3j8J2FfkSJ4Io0DbbHxaj1++6U6y6AxusOMfRbzhu7nLHpxn0rd2zttpXak77/gtYcae22+vJMcjwmFp8N3i3TwKtiJGlLPNQTb1WTaiSOS9BVkFsCKCe89hkgwODYNzdcTx8LeznswtTZ6yYDSi0u9Zl1F01jrFKSZzmNZlxB6M8GjOMEAZz410lFOQ5fDZ1KzpWpdZvwPd1JxtVTefNKJMjB6NzB0fjGAccvlUrqWsupw6zTfdlZcNqA1Yg92/0ZEeSwfF+FnHDmr2ivNFCuQW5pbVkanqUb+/LazWx2XhjYnbgIDeXjPHGR4iFYdmBLE/U6j555oq1sshdYkMjg0tacbzuJ4k81OIkaRXfL2+qzrPfqKDj/hne/u2t/qzqcUHH/DO9/dtb/VnQSk/4iT+of8lo7IfwT0T+74P9Nq3p/wARJ/UP+S0dkP4J6J/d8H+m1QSyIio+ZX9HE9+65260nDRxPyLmUl2fU26nFE6cVp9NkmMTNRmnc14c3AdkDo3YJyxpIXT0UpYlznXNWhi0utHo1iZxirtkhndqkw6Q54hoG8ZSOOQ7gFtahrcleHVa0t2Vl19iu6vEHkP3HbmS0fF55xw5q+ItXrbNaUrm1dmCC3s+J5mRl2oNID3Yz4Dx/mQPnCiKDbcYoagb+oPmm1SaB7H2HOj6PfeA3cPAYwMHGfSr0inf29l7+/uoVLWnzRaRUZemfcY+wLbBI4ubhr8B/wCjGfQt59vWPcc6UbgZ1DeFrrL+sCTHxd3Hz73zK3onKTnagXKFiF2ptj1XV92vpbbcQNyQ4mw7JzniPBHg/B9C91O9aMlx81+3BqLYoTpdeKQtbOSwE+AOEmXZBznA7FfkQUSwLoOpaib99s9fU4444m2HdE1hDN5u5nBByeY+RXSrbgtiR1eQPEchjfw5OHMLOicqQRERRERAREQEREBERAREQEREBERAREQEREBERAREQEREBERBB6L++m0P94t/8WBS6iNF/fTaH+8W/wDiwKXUUREQEREBERAREQReyf71z/3je/8AKlUyobZP965/7xvf+VKplVBERBVIda1HpYb75I3UZ7z6jaoj8JuC5rXb3jJLeXpWPQNpJ7eo0IbFytO6/G9zq0TcPqOaM7rvH2g5wcqVZs5Cy/HOLc5rRzusx1MN6Nsrs5dnG94ycZxxXsegAWZbUl6d9pzHsilDI2GEO5kBrQCeXE5KRw177kni0dpNWuaXqMHRXWYlexsdQ1juuBOCXS8mr4g1nUXWYbsksXUJ7zqjawj8Jo4gP3vGcjl6VIX9Clv4is6tbdTIb0lbcjw/dxzdu7wyRngV4zZuFl5kzbU/Vo5jYZUw3o2ykY3s43vGeGcJGhKbRYKUD61ZkMliWw5vOWXG875cLOgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICg4/4Z3v7trf6s6nFBx/wzvf3bW/1Z0EpP8AiJP6h/yWjsh/BPRP7vg/02ren/ESf1D/AJLR2Q/gnon93wf6bVBLKF2f2p0naGxdr6XM6SSk/cmDmEdvEdo4FTS1KWmUKEk8lGnBXfO7fldEwNL3dp7VRsTNe+F7YpOjeWkNfu53T248arGmW9Xjm1SW5qUdqKhMYhE6JkIf4DXZL/4vwv0K1KFtbOV7EdthnmabNptokBp3XtDQBgjBHgjgcqDRi2vFmvXNPTzYsTWH1+jisMLQ5rd4nf5EY8ayaXtS+9YqNk0uevDae+Jkr5GnEjc5aQPFwOCtjT9ma1GWGVtmaR8Vh9jLg0BznNDTwAAA4eJZGbO1mw1oummLa80kreIBJeCCDw/6vEqnff0aMu2ENeXUIp6zTJUrvsBsNlkhe1pwQQPgniOBW/pOtS3bslO3p8lOZsLZ2B0geHsJxnhyOfEo9mxdRscrHXLDg+o+qMNjbuscQfE3ieHM5U3Hp0bNT6+Hv6Tq4g3eGN0HOflTv7/ws9/T+UHI7WW7RvpHWf8A4za5s7oqMzjexu5+TxrG3at8NWIVtNtXMVDake6ZoLWBxBz2nhyU+/TYn6m6+Xv6R1c1y3hjdJzn5Vo19mqsEL42zzkOpmoScfBJJzy58VNa79f4Offp/LUbtduwWJbOmTwhlZtqIGRpMsZOPF8E+hberbRxaZJZY+tLJ1eCKY7hGXB7ywADtGF7a2bqWYjHLLNuml1PgQPBzne5c8rAdlmSusPualbsy2I4o3PeGNw2N+8MBrQOfNa0vvvonLv0/lsazqt7T9nbGoig0WYxkQOmGAM4yTj9C+W6+5jbrbVJ0U1OqLEjGyhwOc8AcehSOq0I9T0+elO57Y5mbpczmPSFEW9l3WhJv6vda+ev1ey9rYwZmjOCfB4Hj4sLKtf3U22TajJJpgNKpDHKHtnG8d5oIGMelbmsbSs0x8zOpyzujhhlAY4Zd0j9wAenK8m2YglNhvW7DYLNZsE0Q3cO3Rhrs4yCPQcKO1nZaxJTsSR3rd25MK8Rc/o2FrGSh2RgAAgElXS05d+n8pzSNVfems1bVR9S3W3S+Jzw8Frs7rg4c+R+hQmgbRXMww36kz4Z7ksEdwyNOXB7sDd54wMZU7pWlChLYsS2prdqxuiSeUNBIbndADQAAMnxeNYGbPVm1q9fppi2Cy6yDkZLiSSOXLinNeTTm2sir27taeuzfrQSTgRWWSFzWcwQOLT8q2K2rS2dR05s9Wet1mOV8bOlaQ5oDTlwxz48vFxWrHsZUZvg3LDmmvJXaN1g3Wv58Q3JPpOVMHS4jco2ekfvU4nxsHDDg4NyT9UJHf1/gn074fyhtZ12zp9y2ylWfZlZNVjLJJg1gEhI8HhwP+y25NohDV1Caao9r6LmMkYHg5LgDwPoyvvUdnoL0lyTrM8Utl0Lg9m7+DdEctIyO3tyta5sq226xv6pcbHa3DYjY2MCRzceF8HIzgZAwEj1E9YkdFWkljZvvawuawnGSByyqrDtlJHpVCfUKcMNq40uijdbYxhaMZcXOwBz5c1YqMNsMsi/K2QSSu6NreTI+QHLmoluycbKtaFuoWDJV3m15XRxuMbHYyzBbhw4DiQT6VB8aXtNPquqwx0aTZNPlqNsdOZgHDJcOWOPFuOfpWN22UUceodJUD5qbGydHXssl3wXbvMcjnxFb02zrJp2ym9YYTVNWcMaxomZx54HgnJJ8HCiNT2QMWl3BSmnsWZoGQNGI491jXA8MADPpKvff0O/t/Ldm2hcWvguVLFO1FNEDGyVrstecA72MEdoWTXtRv09e0yGjXktCaKYurtkDA4jdwST2cfpWQbNRv6R9u9Zs2JJI3umeGA4YctaAAAB82Vs6to51C3WuQ3rFOzWa9sb4Q08HYzkOBB5J39BpN2o6zHXGnafNZsSROlkh3wwxNa7dOSeZ3gQB48LSO1cEVmzqL5ZDp/UIJIonEN8N73N8fI5wDnsUhHsxFXirijetVp4ojE6dm650rXO3jvAgjOcnIHDJXjtktOML4WmVsRrxQNaCPA6Nxc1wPbk+NO/v/B39kVY2rluuonTYt+dl0Qz14bDHtflhI8McMexWDTtajtaZYu2IX1jVc9s8biHFhZz4jmscGgtYarp7kkz605mY7oo488MYIa0DHH5Vs19Jrw1rtcl8kdyR75A7H8fmBjxJPCe+n8nOO+v8K1Z2ivS3GyTVLNKodMsWGtbK0mQDdweXguAzwPathmryt1CcSy2HRGzTjia1wBbvsBOeHEE81sM2SYQRZ1S7YAqSVIw8MHRxvxyw0ZIxzOVtHZusZjJ082TNBLjhziGAOXI+NO/r7J39IadTauWz0Lu9MscNkysryulb4b2b3AjxA7pwUq7S3Pc5Dqt2hXidJx3X3WMaR27xGM+hb8Oz9aKvRhE0pbTkfIzOPCLt7IPD/qK0hsjEK8EJ1G04V99sRcyN26x3NuC3Hz8/SpyXm+6+1Mdu3Sgq1cttRNlD5Zmx8HeJufhkeMBSGhWxdpyStMpDbErPwrgT4LyPF4uHD0LQOy0Zr0anfCz1OpubsJZH4Racgl27vDiByIUrpenx6bXfBE972ulkly/GcvcXEcPlVmk1baIiKIiIIPRf302h/vFv/iwKXURov76bQ/3i3/xYFLqKIiICIiAiIgIiIIvZP8Aeuf+8b3/AJUqmVDbJ/vXP/eN7/ypVMqoIq1S0PWYNs7mrT6y6XS5Yt2Ojk4YeHi5Dx8Rx4qyoIlm0emPvOpiaVsjZjBvPryNjMg/iiQt3SfQCpXIyRkcOfFVXStn3z2rs9+e62JupSTxVXFoicQctf8AB3jx4/Cx6FBadomosksdZMwuiGwJdzT3t6zvZwHTb5a/xEDGR6FL0/L9lrV0ffb8YfSmQMZI4qgx7I1A5jTpA3DpHhAsODYAGCe1/PjzWvd0fU57Vd9wzsDq0DIJRQfYkgeAN7DmvHRnPMkce1arWu+fszenfo6FZm6CF8jY3yuaM9HHjed8mSFhpahFcmtxRte11WboX74Ay7dDuHHlhwVUs6G92lbQymi6S9NPIIXuZl7mEt+D2A4zw5r5h0y/FtRZu2q0s+nOuYjhaw5jeY2ATf8AUBgt9HNSOP5eyrvvN48Rw58U3m4zvDHblUKhBZpV9Sh0/RzYruYAZbdAxyvJdxDxzmwMnI58lhpU79fS7dZ+lxSVJrmWtfpjjHGzd5tr7xPE+LPpQdDLmgZLh9K+LNiGrA+exI2OJg3nPccABUXQ9npLfeqLXNOMsMNSdpZNFhjSZBujdyccOQycLfn0uza7m/ULFR01ltXAglbvO3m8hg+PgnKyONLdvNOPCHHlx5pkZxkZ7Mrn20dWe5Xji0rQ214ooWGoe9h6Rp3jvBpy3ocY+fKlKFV1ba6SStRllEznGxYs0y10XAfAmPwmn4qVql6Lcijb1TVZrBfT1WOtFgYjdV6Q5+XeC1dmdP1WnpliHV7vTyySvdFw4xMPIZyc9vPhyU5KzxbQ6bNc6rBLLK/pOiL468jow/xtMgbu5+dSmRnGRkKi1ZdWq6dpml162qVLtOSOKToq7XV52bw3nl5aRgtyeBByVrUdF1Bmo2XWXSttjrDnOZp7/wD5DXb2610++WuGCMDAwqLxb1GCraqV5A4vtOc1hbjAIGePFbZc0DJIx25VEtaFBX07Z7ptGksRRu370bITI9x3MZeObuPDBysUlK53lhp96Qack0z4WWaTrDoG734NnR5G7wPMkbuEnSyNadALmjmQPnQuA4EgfOqDS2dfega7WNOfNLHokMbDM0kiYb+cf9Q4ceYWhrVF0elW5tZ06zYuPqV+rWCwnoMNAcC7+Id7Oe3PjSte/X2I7+nu6PauV6r4GTv3XTydHGN0nedjOOHLksUmqUop54ZbDWSQbnSBwIDd84bx5cVH6/BM6DTbUML5hTsMlkjjGXFuCDgeM8eSgdZ0+XV4dVvO0uWWCR9UxQTwfhHiNwLyGEZ5EjHjQjgvO83h4Q48uKbzc43hn5VQNdrWrduudO0dtdkD65qubpx6QRgtLsPyBFjiN3B5LJJsxFPIbE+mOdPJrTnSSFp3jAXcQT8QjmORSI179Pc7+/sve83Gd4Y7cr1USfT7FWhY06LSY3UXXpCxstM2GRM3QW7sQI4E545ACntmq1+PZOpWle6tdbHu70seSw5+Lns8WU5Wc06sElyCO5DTe/E8zXOjbuniG4zx5eMKv3NJ2jk1DTpI9aY6KKbfnLa+4CzHFuN472fk4c1i2qbPa1mCtpsoF3vfaDN13FjiGYJ7FJI1la94YzkY+VA5pxhw48uK5vW0GeTTLEQin3Xvrtlqt099ZuQ8Fz8lzt84zlw5rcs7LwwP1OWlpW5JHchfTMbCOjblu+Y+wc84Wq1TkuWn6jDf6foQ5pgmfC4PwMlpwSOPJbRe0AkuAwMnjyXPxpjxqk5j0iyzU36t00V7oTuiHey78JyDS3I3fHnkvrqF67tHHPLpUULZDYjstbRLd5pY4N35ScSAnHDGAs8r74LzXqCxDYgZPDKx8UgDmvB4EFZC5o5kD51zrqUg2YoadX2fZCGQkTmXSzKROGgZDBu8T/KZ8SzR7PSXa00mp6dJNYZpETIjK0ktmAPwf+oHHHmrOlkOgItbTRI3TqomDhKIWh4dzzgZytlJ0lI1gRERRQcf8M73921v9WdTig4/4Z3v7trf6s6CUn/ESf1D/ktHZD+Ceif3fB/ptW9P+Ik/qH/JaOyH8E9E/u+D/TaoJZERUF5vt+MPpXzMCYngDJLThULS9kqu7onWdIHGnILgezg5+BuiQeMg5xnl4lBfyQMZI4+lC4A4JGezK5tc0XUn1tPbaZM2uyo6JgNF9p0Mm+cODWuBad3GHcVu3NnHTR6xZlpyWbrer9UsOYQ8lrW5c3sOc5wqL7kdoWKCYy7+Ynx7ry0B+PCx4xg8lSr8V1jNToN065JLZ1KGwyRkJMZj3oyTvcsjdPDmvavSwajHfbWnnhg1W42Xq8Rkc3eGAcDjjKR39Pcnv6+y7ue1jHPc4BrQSXE8AFF0tpNKvWI4K9h+9LnonPhexkuOe45wDXfMSozTNPt2djrtR8L6tiy6wWslGCN57iM/KCFrmSzrEOk6aNJuVn1ZY32JJ4d2OMMGCGu5Ozy4eJIjX9O/yJ4fr3+a2V7MFmMyQSskYCWlzTwyDgrLnhlc37yTR6THWq6X1cQXnuvM7377Z2He3Dugt6UDI4AnHZwVg0fTtSg0SOKK9v1tyXME1B8chySQ1uX5YBkAAg8ApPCZOdLPvt+M36UJAxkgZ9KoNDZGoO9bZtIG6dLcLIcw4dNhuN8eNw44zxC+X6ZOasPfXTLds972w1AGOeYJhnifiHl4Xo5qzFd/P2I17+ToBcAcEgH5V6qBa2cmnr6xPepOsagytB1abBLukawZLD25HMK7UrDpukjfBNGYS1pdI3Ak8EHLe0ccfKEpGyiIiiIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiIIPRf302h/vFv/iwKXURov76bQ/3i3/xYFLqKIiICIiAiIgIiIIvZP8Aeuf+8b3/AJUqmVDbJ/vXP/eN7/ypVMqoIiICKhyazqFAa261akdWnksx05SeNeVgOGZ7CBkekEeNbjtTIsbsldkj+moNdI57suL/ABnjzH/8UjWL+X1J0+v0XBFXItfnlp0ZXQxB1q6+s4Ang0FwyPTwUZsxrGoU6GmN1AVTStGRkcge7fYW7xy8k4IwD8iC7IqjV2puzv1GCvBFdmggbNCYYZIw4FxaR4fwsYzlpwVryalqV/UdGfQnpSWT1lj8xyMjZhreDmE72R2HtQXZFWtH1iTUdSoGetGyaStPvua4ndcyQNIHoOM8eKsqIIiIoiIgIiICIiAiIgLQt6Np920yzar9LKzGN57t3hyy3OD84W+iAiIgIiICIiAsTKteOxJYjgibPIAHytYA5wHLJ5lZUQEREBERAREQEREBERAUHH/DO9/dtb/VnU4oOP8Ahne/u2t/qzoJSf8AESf1D/ktHZD+Ceif3fB/ptW9P+Ik/qH/ACWjsh/BPRP7vg/02qCWRFW9k9rodpbmp1oqNisaEvRl0o4P5/QeHL5FRZEXzIHmNwjID8HdJ8RVJrarPs7StSaxJqEupxwF7oppN+KY5ALot3kMkcMA8eRUF4RUiXaTWbNPdrMhhsMtwx9PJUmZHI1/iDX7rsjxrYk2stM1g021emZDOyvMI60znOccZe1wBa1ozyJzhWkW57Q9pa7kRg8cLBp9Gtp1ZtalEIogSd3JOSTkkk8SVUa+ty6Zs8x8ViDpzPYd0c0UszntEjuQZxA8WTwCxjWdUffvapp0VYw97K1mSOw53Ih53W45H0nsCnqtd/RekVX2v1RlXR9N1JwlEYtQyuZGCXEHjjA5rVvbW3a8dNrIIDPYgNrwIpZm7mfBYOjBO8e08FeouSKmjWp4tSsXmQuaZ4qLTBNkdH0jyDw8RGVI39fkrzanD0laA1XxMidIx8m+XN3iN1vEn0BDisKKp0tpb+oRaaypBXE1qSeN75Gva1vR58INOHcccjxU+JrkFGzNcZB0sYe5giJwWgZGc+NJ01I10bqKm1te2jsurMZW0xrrdU2YyS/EYbza7jxJyOIxhe6jtjJX0ylfi6vmSBk01UxSSPAP/U3gz0FyV338hcUVO0fWZPdRqWlQgb7rbppHzEhrYxHHwZ2uyeXi5lev2umZcuQx9WtMZXlmhdFFKwZZ4i53guz2tU5X6WLgigNE1XUp9QbU1SGq0y1W2YnVy7wQTgtdnmfSFFbRapqVuC11ZldlCtqENd5LnCVxEjMkEHAGTjHjVrWu+NJelroihtKtGanqj2RiIxWp2AtJOSP43HxqpQa3qh2NNE3JTqz2tLLBPh9G5m/v59ADh8yl6X8vqtaujIqdb2om06rppE0E5dDD08RikfIS/AyXt8FvPPhc1sTbQakytqdxsFUV6dgwNad4ukO+1uefDgT861WqWtKKt63tDboz3Ya1eGR8DKxjDyRvGWQtOfkwsL9oNTrOsUbNeo/UG2IYYXRlwiPSZwXA8RjB8fFRVqRVqrtDcOow6daggFgWjBM+MndI3N4Obnl8hyvlu0F+3O2lShrNtSWJ2NfLvFjGRkDJAOSTkcMhBZ0VIm1LV9N1LXrcTKktes+F07Xl4Lvwbd4M44HbxytyxqUsgv06Y6C1PqTa0ckZO9gsY5z+PIhueXYnf29xa0VLmtTWINQ1W1Z1Qw1LToWV6D2t6NrMZc4EjezzPoWV+u2WWJW6ZWgMti7FC10znYIdHvbxGeY7Akd/mTot6Kpza7q7dLnkAoMu1rTqzmGN72zv4boYA4EE58ecL61vaWzpD6zZX1JJQ2PrVeOGVzgXEA4cMtYOPDe5oLUix2HvjgkfFH0kjWktZnG8fEFV6+0t59FocyqdSlsMgbXMb4+gc4E+GHHJxg8RwPiQWxFVTtDqfWI9PFar1/rZrSPy7o/gb4eBz5eLPzrGzay0dZ6oKnSxR2hVlEdaYuLuAMgdgsDQTyJzjxpGs0cFuREQEREEHov76bQ/3i3/AMWBS6iNF/fTaH+8W/8AiwKXUUREQEREBERAREQReyf71z/3je/8qVTKhtk/3rn/ALxvf+VKplVBF4HNLi0OG8OYzxXqCNtaFptvT7VCzWD61qR0kzC48XE5JBzkcexaWpaE6S1VNCKFkfTwyWZZJnb27EfBDW4IPjGcj51kg2npTHVmiOZsml7/AErHAAyNbnwmceIyCPlC3DrOnNkrQzW4YZ7LWuihkeA92eXBI5V6fwT6+v8ALWZszpTLjbTYZd9kxmY02JCxjzzLWZ3RnJ5BfNfZTR67ssryOYGPY2KSeR8bQ/4W6wkgE9oC+jrgbfr1nsgLJZJmOkZNkRhjc8eHPtHiWbU9XjqaWy/WDLMb5I2tLX4Dg5wbkHj2qcjmxQ7OadCZXRi0JJYhEZOty74YDkBrt7LcHsWWloWn0pYpYIpDLG57hJJM97nF4AcXFxJccADj2LLPrGm14pJZ79aOOOTo3udIAGv+KfSvjWNUZp+i2NTia2dkUXSNAfgOHy8VbKfA0DTQ3dbC9vgSR5bK4ENe7edxz4ypGNjY42sbndaABk54BaNbW9Ls15rEGoVpIoPxz2ygiP5exYZNdrOOnuovitw3JzCJY5MhvAnPDnyT0T1SyLQi1vSpRYMeo1XCtxnIlH4P+t2LCNpdCcARq9Egv6Mfh2/C7PlRUqi1JdUoQ3Y6U1yBlqT4ELngOd8gWOLW9KmudSi1Gq+1kjoWyguyOfBBvoo25r2m09Ti02xbijuTML443uxlY/dDpkNeu+/qFGvJNG14b1gEEHkQeGRwPFBLItCLW9KmbYdFqNV7a/44tlB6P5exZp9Qp13PbPahjMbQ54e8DdBOAT8pQbKLRm1ODqAuVZ68sReGh7pQ1hy7HwuPH/2sVraDSaotdLqFcPqsL5mCQFzAO0KCTRRbNo9GdTgtnU6rYLBxE90gAcfGPlWWxrelVbIrWdRqxTuIAjfKA455cPSqN9FqP1ShHebRfcgbbeMtgLwHn5AvrVLZoabauBnSGCF8m5nG9ugnGVOVlXNNlFG6Zrum6lA6StdrPdHGHzMZKHGLh419xa1pc1OW5FqFZ1WI4kmEo3WH0nxKzokat9FCUtp9Psx3bElmvFTrSiNtkzAskyAc58S2rOvaRViils6nUiZK3fjc+UAPb2jtCKkUUfrOqM0zSJdRa1s0bA0jw8AguAznj25X1X1nTLNSW3BfrSV4TiSVkgLWH0nxIN5FDWNoKw6k+i6K3Dac9oljl4DdYXeLOeWFm03WqtylDPNLFBK+ATviMgJY3tPo9KCTRaDNb0qSmbjNRqurB26ZRKN0Hsz2rNQv09Rg6ehahsRAlu/E8OGezgg2UUJBtD1qR5pabcmqse5nWxuNjJbzxl28RkEZAIX3oO0VDWYIzFZri0Y9+Su2UOdH8qCYRaEOt6VO2R0Oo1XiJ4Y8tlB3XE4APyngsp1KiHTNNyAGGRsUo6QeA92N1p7Ccjh6UG0i1KuqULdmWtVuQSzw/jI2PBc35QttAUHH/DO9/dtb/VnU4oOP+Gd7+7a3+rOglJ/xEn9Q/wCS0dkP4J6J/d8H+m1b0/4iT+of8lo7IfwT0T+74P8ATaoJZeBoGcADPPA5r1FR49oe0tOcEYODhRUOzelxtka+KWx0kZiJtWJJiGHm0F5JA4DkpR7txjnYzgEqJ2f2io63VifFYri0YhJLWZKHOiz2oPt2z9F9GSnK63LC94f+FuSvcxw5Fri7LceghfbdDpMtttRmzHKCC4stSNEhAwC8B2HnHxsrBqG0lGvplq7TsV7fVnNbK1kw8HJA4kZwtuDWdMsU5LkN+tJWiOJJWyAtYfSfEnqejWk2b0t7Gt6GRgaHj8HO9pc17t5zSQeIJ8R4LNFoenQwyxRwEMlrsrPG+7jG0ENHPsJ48167XNJbTZcdqVUVpDuslMo3XHsBW+x7ZGNexwc1wyCORCVyL5tabTqs0NaGSPMdZzXxDePglvL5fnWk7ZvTCxrY454dxzix8FmSNzN45IDmuBDc+LkpdEEbZ0PT7TZxPE95nYxkjuldvEMOWkHOQQeORxWBuy+lNDyI5+kfIJXTG1J0u+GloO/vb2cEjnyUyiCOp6Hp9IwGtA5pgc98ZMjjgv8AhE5PHPpWxFQrxQTwsa8xzuc6QOkc7JdzwSeHzLZRBpQ6VShdA6OIgwQmCPwycMOMjnx5DitGTZTR5IRCa8gi6JsTo22JGte1vwd4A+FjxEqbRBHP0LTnyGR0B6Qz9Y3g9wO/uhuefIgYI5Fa8ey+kxkkQSnMTogHWJHBjHc2tBPgj0BTKKDVj0+tFZjssjIljhEDXbx4MHix/wC1o29mdLt232Z4pi58jZXsbYkbG57cYcWA7pPAccKYRUa1ejWrRzxwxlrZ5HSSDeJy53M+hajdntLa9jxVG+yr1Rrt92RF8Xn+nmpRFBDzbMaTMRvwSboDAWNneGu3Mbpc0HBIwOJW0/R6L6dqo6DMFt7nzNLj4TnHJOc8OPZyW8ioh4tmdLj6U9FNI6YxmR8tiR7ndGd5mS5xPArYtaLQtPsPnhLn2CwvcHuByzO6QQfBIzzGFIIgiXbOaY6q2AxzDdl6YStsSCXf5bxkzvE44c18e5jShWjrxxTxCOR0rJIrMjJGud8Ih4dvcfHxUyiCPdolB8FuF8T3suBon3pXEvwA0cc55AL2HRqEN83o4SLBc5+8XuI3nNDScZxyaB//ABW+iCGu7L6VdszWJI5432BicQWpImy/12tcA751sN0TT2ytlbAQ9srZhh7uDmt3QcZ7PEpFEETZ2c02xMJnsnZI2Z04dFZkjIe4YJ8Fw8S8s7NaXaeXTxzP3tzfBsyYkLfglw3sOIwOJ4qXRBpUqLoILEdizJOZ5XvLiSN0O5Nbx4ADHL5Vqx7NaYyKWN0c8plc1zpZrMkkgLfgkPc4uGPFgqXRQR1fQ9Pr9AY4nF8Mpla98rnOLyMFznE5ccduV73npi+b0fTxTOdvvEVh7GSOxjLmA7rjjtCkEVBERAREQQei/vptD/eLf/FgUuojRf302h/vFv8A4sCl1FEREBERAREQEREEXsn+9c/943v/ACpVMqG2T/euf+8b3/lSqZVRW6WyMFTbG3tK27YdLZj3DA4+A3l7OSsiIgpmq7NahNpt+WkI2akbFgw5f4MsUh4scfFkcfQQF86zo2vXejrMc7q7BBuNjlY1g3cF2+CC4nIOMEBXVEjT6fQnX6/VR9T2Tv6i4MMghYLlifea8HIc0bocPGCRxCmda0+9q2zDaZiFe08xb7YpAAzdcCS08uQ4KfRStKOdqNLs3qsVfT2Rb572vlZGa0rGPnY8DD/DBAd4jnnk8VLT6JJ7iJNHqxPEjq5Y2OeRriCTnBcOHj8XBWNFeMEaSrGp6VqceoWLWksjj360UWWFocQ13ENzwBxyJ4LR0/QNXhayR/GYai+yHTytc4AsIBcWgAnPYFdUTv62nf0pQZdntdum9JcD5Hzae6uBNNGWl5cD4IaBhvPmSVK6ls9LPLrT4a0H/wAvTY60J4DLxv8AA9g4t/8A6CtKJOsV33qscb75eymappGvXLcLC55rRTwPYGSsbGGs3S7eBG8XZBxggclsw6BZjr1h0EQkZqzrTiCM7hJ457cYVqRL7/T2StK75+6E1Opd7/VbtWATQmu+vL+EDTHkgh3HmFEUtm7jKkkdivC550VtMZcD+Ey7I+TiOKuSKVpXfP3avW++XsqF/Zu3LWMVaGFh70CrwIH4QOaQPk4Hisd/SNW1aS9NYoRwNnhgjZE6Zrid1+XZI4K5orets1pXfL2Re0VGa9pXVqjWl/SxOAJwMNeCf0BQr9I1N9nUa9Ou6nRswzh7ZJ2vZJI8cHMA8JuTknKtyKUtqZqtDaLUNLiqthkrsNQwuiisR53+WXuIOWEY4DisjtnbbqGrxvghdNaqV4oyXA5cxuDk+Lireis636kaV6KbqGk67b1Os6RzzWgtRytDZWCMMaOOW43i7nxzhTU75tb2Zt9FXdDLZgljjjlOCcggZ7MqYRJ1iiNJtV7Gj6jDLBNpcdeKaLS3VgTjAfvNIGOzAd6FGM2f1jpLdyWKSw82a07IbM8bnSiMuy0loDRzGFe0S+ffG0rSu+FKYzTdfabk8NfqnW7fSvirzR9KG7gAw4gtByOKj6FHUdK1DTKzqEd21HQmD43StBAdJz3jgfLhdDXzuM39/dbvgY3sccfKnf0pe/rat2tCt+4YaNF0UtpsTG4ccMJDgSPk4LA+jrcs9+/WqsoTTMghELZGOe5rHEucD8EOwcDPYraiTrNnKlK07Z7VY3MfYaXON2adxlma5+66LdGS0AE57AsOn7KanU0ezpx6OXrDI5XSSvBcJGuBMZ7WEDh2K9ogp9nQr2o2ZbktKKv0s9XerF7XZbE7JcSOBPHgOwBTemafLW1PWJnsa2K3Mx8e6eeI2tJI+UKVRO+/0RWdFg1fTKveeXT2y1mF7Yrkc7QNwkkbzTxyM44LVbs1a73aVWayKF8FWeGV7SPBL24GMc+KuCKcV5qZJs9evxBs1OGm6tQdWi3Hg9K/ILXcOTQWg8e1YqGzOqR39OsTiL8Kesal4efw7S5zMdoy/wDwhXhFb5nKlN0/Rdcm1mK3qdixHu1pYnysmj8Fzi05iaG8Bw/jZVtqwmvXZE6aWctGDJKQXO+XAA/QsqJ6AoOP+Gd7+7a3+rOpxQcf8M73921v9WdBKT/iJP6h/wAlo7IfwT0T+74P9Nq3p/xEn9Q/5LR2Q/gnon93wf6bVBLIiKj5laXRvaOZaQFSNP2e1WWpptGzTipCjWljNmOVrukL2FuABxHPJz4wryilFufM2U1A6XYhdBO+2ytHXjNizE6KRrXAkANaCBw/jKTNDXJJr9+vVbRlm6KMQskY57mNzlwPwQ7jgZ8QVuRWxRYdB1WtRkeatmW+bcs0E7LcYkiDgOLjgNdnHEYVt012oBoi1CKPLIo8zRu4SPx4fg+IArdREEXj3NY0ue4Na0ZJJwAF8RzwykiKWN5ABIa4HAPI/OisiIvHvbGxz5HBrGjJc44ACD1F41wc0OaQWkZBB4ELyOSOUExva8NJad05wexB9IiICIiAiIgIiICIiAiIgIiICIiAiIgIi+ZJI4m70r2sbkDLjgZPABB9IvmSSOPd6R7Wbzg1u8cZJ5Aelevc1jS57g1rRkknAAQeovGOa9oexwc1wyCDkEL1AREQEREEHov76bQ/3i3/AMWBS6iNF/fTaH+8W/8AiwKXUUREQEREBERAREQReyf71z/3je/8qVTKhtk/3rn/ALxvf+VKplVBERBz+zSoR6Xr+qvAh1GK7P1eyxxbJvg+A0Hx8cDHjW3JrW0M+sTQ0qc7xUdC18LGw9G7eaC4vc54eOZxujHDxqzx6PpcV116PTabLbzvOnbA0SOPaXYyvuzpen27MVm1RqzTxHMcskLXOYfQSMhI0onW/wA1YralrHTxXJdQa+u/U3VOrdA0Dc3iAd7Gd4fLj0K4RyRyt34nte34zTkLEKVUNDRWh3RJ0oHRjAf8b5fSvuvXhrRCKtDHFGCSGRtDRk8+ATlRztkREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBQcf8M73921v9WdTig4/4Z3v7trf6s6CUn/ESf1D/AJLR2Q/gnon93wf6bVvT/iJP6h/yWjsh/BPRP7vg/wBNqgllWtkta1vVbmqRazoztPirS7td5BHSt49vPkOI4cVZUVHzJ+Ld8hXO9nKd6ho8Ot16VauyCrLI/oZ3PfdODjfbugDB48yujHjwKxwwQwQthgiZHE0YbGxoDQPkU60qjt1naVuky2HtljZKyF0NmxHBgOc4Ahojc7LcHIJ4rfOqXaL9R0+7fnsTMliZWlhrx9M4vbndDSAzPA8Sp+HRtKr9L0Gm04+mcHSbkDRvkcQTgcSstjT6VkSizTryiXHSCSJrt/HLORxwrKQp+n6xrOpihUZdfVkfZtQyyvhidIRHjdyBlgd244L70vVNaA02zc1Bk7Lb54XQiBrWtMYfh4I45O5xBOOPDCtsGnUa3R9Xp14ujJLNyJrd0nnjA4ZXj9PqmFsbK8LAzeMZEY/BlwOSOwnJ+kqTw0I9VNpa1qw0+lYs6jHd74UZZTH0DAIXNaTkYHEeI5zxWSpqBgmvTOkljsWIKjI+rRNc9z3MzhrXeD28+CsWi7PafpNFsEdWq6UxCOeZsDWunAH8bt+clbcmmafLE+KSjWfG8Na9joWkODeQIxxx4lZ4oqOn6xrOpdRqNuvqyPt2YJZXwxOk3YwMZAywO+TgpJluzc2K1J92Rss8cdmF0jW7u/uFzc48WcKeg06jW6Pq9OvF0ZJZ0cTW7pPMjA4ZX2KtdsD4GwRCGTeL4wwbrt7i7I8ecnKmWsUuM1MSpt/XrNKOiaEtpzIBXinYIougBeBwc5xD84P8XKyx3tUtXoKVS62oJrlpj5GQMJ3WAYwCMZ9JVmk0jTJZmzy6dUfKwBrZHQNLmgcgDhZmUqrJGyMrQte1znBwjAILvhHPafGtTNzfzSIqKR2z1izqehNNyY9OS+J8sQ3CcEjeHYVobNUmSbNWqfSztjFqwzebKd/Aldw3uaskMMVdm5BEyNmSd1jQBk8+S8ighhYWQxMja5xcWsaACSck/KSszqsaILZubodjNP3ZAJTVxEHO4udg4AzzPBVgk0NOqWNMe8WrumyS3HhxLnOGMvPpBJGV0AUajWQMFWANrnMIEYxGeWW9nPxL4raZp9WaaarRrQyz/jnxwta6T+sQOPzqzrMyRpEILZ+Ktp+uTVKBDajqUUz272R0hJGflI+lbG3dcT7M3HGSVnRM3wI3locRyzjmPQt12z+l9C2GCnDWiE7Z3MrxtjEj28RvYHHipCeGKxE6KeNksTxhzHtBDh6QUnUjRX9qa4dJo1kyygx3oGtYHkN4u4kjxn5VtbS6d37o9RhsVWyMmY97J2GRrgDndc0OBwflUrLBFMGCaJjwxwe0OaDuuHIj0ha9rSdNuNlbc0+pOJSDIJYWu3yORORxx4lOVevsKdTZXvzafpVupWipRTWI5Yq2WwSyMAwQPnPDJ4qx7Hzun0CsZJC8jeDHOOS5gcQ0/Qt2TSNMlotoSadUfTZ8Gu6BpjHyNxhewaZWgvOuRM3XmFsDWgANYxpJAaAOHNW0RNuuI9ttOn6WVzpa04LXPO60Dc5DkPGo9tZul7X03sqw1a1kygTQzmR9k7pd+EBA3QOJ/jeLkre6GJ8zJnRMdKwEMeWjeaDzAPizgLTq6LpVOaWapplKCWUESPirta54PPJA4pGlKr22tZklfvpVrV5TG1rn3esHpIGgjjG3GCT/AFh860rRY6S3qjnPOow6lDFXc5xDhG4tAaB2FpJIVsdoOjPmimfpNB0sIAieazC5gHIA44YWeTTaEt1l6SlWfbjGGTuiaZGj0OxkJGkk6tg4kY4NdjIIy08QVUtLsHRNK1t0Edqy6LUHtjAa+Z5JazicAuIycngrLptCHTq3QV94tL3SOc85LnOJJJ+crPFDFCXmKJjDI7ffutA3ndp7TwCnf2FT2EtwA6rC6xYfIbmTJahkiL3Oa3OA8Dx58HmBha1qvGyXUr+zjHQx1q0wnsMJPWJSOQ+Nu8ePbwVwdRpvdvOqwOd0nS5MYzv4xvfLjxrVq7P6LTsizU0jT4LAyRLFWY13HnxAyk6/oRoh9noa9HXGVtO4QTacyeYBxILy7AcfSRn5cLRdYvwHWZ36jJO2PVYoWQSxRlrAXRcR4OeRwOPp58VbqWm0dP6TqFKtW6V29J0MTWb57TgcSvH6Xpz7Mll9Cq6xJuh8phaXO3SCMnGTggEfItXrffG/4StK74dyp165dvTU7di+xsA1oQNpdG0boY/AO98Le4Z54weS9u67ZsXJ4I5bUun26tksM8UTWeA0/i90754/GCtx0fSzdN06bT62SCZ+gb0hI5HexlGaPpkcsksenVGyyZ33tgaC7PPJxxys1pXfCmr1vvihNhdQs6hTcLJMHQMZGym5o3mN3eDyfHvc+HBWhYY6laKUSxV4mSBgjD2sAIYOTc9noWZambZiKgREUUREQQei/vptD/eLf/FgUuojRf302h/vFv8A4sCl1FEREBERAREQEREEXsn+9c/943v/ACpVMqG2T/euf+8b3/lSqZVRqR6pQl1GTTo7kDrsbd58AeN9o7SFtqFrbL6TW2jsbQQwOGozs3Xv3zjHDPDt4BTSCrx7Vyu2vfokmmSwV215JhalODJuEA7rfi8efoWts3trLq+pVILOmdVrajHJJQm6YOMgYcHebjwTjj41KW9BfZ2sg1h0zOgjoyVXRbp3iXOznPYoHSNiNU021BI3Va8kemwTRaY0wHLDIecnHwsehI5X3x/gnnXfD+Utre1E+mbR6ZpTNLlfDcmEbrbzusaSCcN+MeC0W7cyHWuh7240rr3UOudMN7psfEx8HxZypPV9Ct6pPoM8tqIS6dYE85DDiU7uDu9nFRDth7R1oPGoxd6Ov98DW6L8J0uOW9nG7nikcde+H7Wk8NO+P8N/avbGvszqdOC9E3q08Msj5d/wgWYw0NxxJJwsvupFDRq1/aGnLTknBf0MDHzGNnPLiBwOOfYsW1OyEO0mr0bF10bqleCaN8Rad4l4wHNPiI5qIvbE67fo0atrXmyMrQvgeMPaJGn4Lzg8XAcOPA4Ui69f/v8ADWlpiXa6hDqLny6hANOGni5widvbpOA7e5Y9HNbbdq9MfpXfNjbjq+/uACq8vJ/q4zj0qBrbD26wjLbVOYs0ltAsnhLmPIdnJGeX6Vgj2E1mPSYqceu7gbaMzoGukEW4RjcBzvYHPmrPp3r7JHf6e6dm262ehqU7L7jjFca8wbsTiXlpwW4AzvceSybYbSe53RotQZXbL0srIx00nRsZvfxnnBwPmUPoGwtjSZ9De+7FK3TX2HO8A5f0nLHZhSe22zMm0kFMRTxMfVlMgisML4pcjGHAH6Ey9COOqQ2Z1d2t6NWvS1zVlmbvGEuyQMkAj0HmCqxJt9ah1ieCfS4eoRag2iZmWcylxxg7hHLj2rd2F2SubNWLcl29Hd6ZjGMfh29G1ucMGT8EZ4eNZdG2KpU9a1HVr0Ne1asWjNBIWHMLSMY48M+lXTe9P5j9rT/r6t2vtdotjUTQhtOdLvPa13Ru3Hub8JrXYwSOwLTb3Qtm31DbbblMDXsjMgrvwHOzgcufA57FFaN3PpdM1fpjYrT02SySw77X9LGXg+nd8fYtqPYqwzZXSNG65D0lG6yy+QMO68NeXEAdvFSOX5fys8ZptQd0PZueaOJtqZr3y9CQ+u9vRvPAB2R4OfFlSE21GlwazHpMz5o7Mj+jYXwODHOxndD8YJUHe2Js2YtWY27C03tTiutJYfBazHgntPBYJdhdSn2ij1OzrAnjhvi1G2TfLgz4mM7ox4iAkcr74fz+hPOu+P8ACQrbbadXql+pXGyyPtywRMrVpN47h4jd5nHjPJScu1OlRG8JJZQaNZtmwOid4MbhkHlxPDkqzb2CvyaTLSit0S+S3NYbM+J4fCXnILHAggj6CvvU9h9WndbFTWIt29p8dS0+xEXPcWDG8CD4/GprXr/Huul+n8+yc92WiuvN0+OxIbj2Me2PoXHg9u81x4csc+xfFXaaKPYv3QWpBZY2Jz3OrwuYH4JHBruI5eNfGhbLzaXqV+3JZikFqnBXaGsILTGzdJ+Qr3Tdl31thfc3Paa55gfEZmNwPCJOcH5VcuE13xTHjFvuLbPTjodfVpobscMw+CKr3ObgZPADl6eS+b23ez9Jld8tqV4sV+sxdFA9+9HnGeA8WFEXdjtevabp1SzrUIbVidDJHE17I5G4w1xwc7w+hfem7C2aQqh16F/QaRJp/wAA8XOJO98noSedd6T/AARytK0dutn7z5mVrb3GKu6zkwuAfG3mWkjwsehYY9utG1Clcdplwtmhqmw0z13gFoHwgMZcB48KJubH2qOl1ZussmOnaJPTdHHGcyuc3gW/RyWrs/sfqeo6JVsaleia4aOalSLoCwxB7RnpM8yOSTzrvj7QRyvvh7ysGz20VvUton0HugkqjTYbTZGRuaXOeeJ4ngPRjKtSp+nbKalplqW3Sv1hYOmQ04y+IkNcw8XEZ4g9it0YeI2CQhzw0bxAwCfGrNcu9Ui+/lD6REUUREQEREBERAREQEREBQcf8M73921v9WdTig4/4Z3v7trf6s6CUn/ESf1D/ktHZD+Ceif3fB/ptW9P+Ik/qH/JaOyH8E9E/u+D/TaoJZERUeEhoJJwBxJVYftZDY1KrBRLxBJHM900tdwa9rGkhzDw3hnsVlmjE0L4nfBe0tOPSqtW2b1QdShtXKhr0a8leHo43Bzw5m6C7PjAxyU6rCVdr1WvVpy2encyeNjusMru6Mb2MFx/i5z41gs7XaTWsyQSvsZjmMDntrvLOk+JvYxk+IeNRV/Y65bhggddifHFFCxpeXjoyzGd1oODnHjypM7PylkjesR+FqQufBPL4vyrWls8mC3tbA2TT5KzZnQzWZIJ4jXf0zXNYSGhnPOceLktmztDDJXjnoWGnpIZ3tjkhdkujHEHlukHmCte1s/fGodeo2q7ZW3X2WslY4tIdGGbpx9OV8RbL2d1j5rURncLTpi1h3S+bHwfQMLM3XfRY4rBpc77Wm1LEuOklhY926MDJaCcLZWhpVW3TijrzyxPgigjjjDGkOy0YcT6Dwwt9ayq5pIutRERRRERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREEHov76bQ/3i3/AMWBS6iNF/fTaH+8W/8AiwKXUUREQEREBERAREQReyf71z/3je/8qVTKq2i6vBplazVuVdTbKL9t/gaZYkaWusSOaQ5rCCCCDwPjUh7pqHk+rfmi1+zVRMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMoob3TUPJ9W/NFr9mnumoeT6t+aLX7NBMqDj/hne/u2t/qzr7901DyfVvzRa/ZrV0yyL+0963DBbZB1GvEH2KksG84STEgb7RnAcOXagm5/xEn9Q/5LR2Q/gnon93wf6bVvTAmGQAZJacfQq7s5rtals9pdWzU1Zk8FOGORvem0d1zWAEZEeOYUFqRQ3umoeT6t+aLX7NPdNQ8n1b80Wv2aomUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mgmUUN7pqHk+rfmi1+zT3TUPJ9W/NFr9mg+NF/fTaH+8W/wDiwKXULs7IZ7OtWhDYiisXw+LrED4XOaK8LSd14Bxlrhy8SmlFEREBERAREQEREBFStW7pWlaVqVmhYq2jLXkLHFoGDjsWp77OieSXPoCM7+PV0BFz/wB9nRPJLn0BPfZ0TyS59ARN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/fZ0TyS59AT32dE8kufQEN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/fZ0TyS59AT32dE8kufQEN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/AH2dE8kufQE99nRPJLn0BDfx6ugIuf8Avs6J5Jc+gJ77OieSXPoCG/j1dARc/wDfZ0TyS59AT32dE8kufQEN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/fZ0TyS59AT32dE8kufQEN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/fZ0TyS59AT32dE8kufQEN/Hq6Ai5/77OieSXPoCe+zonklz6Ahv49XQEXP/AH2dE8kufQF9Sd1bRonBr6dzJaHcAORAI/QUXfx6r8i5/wC+zonklz6Anvs6J5Jc+gIm/j1dARc/99nRPJLn0BPfZ0TyS59AQ38eroCLn/vs6J5Jc+gJ77OieSXPoCG/j1dARc/99nRPJLn0BPfZ0TyS59AQ38eroCLn/vs6J5Jc+gJ77OieSXPoCG/j1dARc/8AfZ0TyS59AT32dE8kufQEN/Hq6Ai5/wC+zonklz6Anvs6J5Jc+gIb+PV0BFz/AN9nRPJLn0BPfZ0TyS59AQ38eroCLn/vs6J5Jc+gJ77OieSXPoCG/j1dARc/99nRPJLn0BPfZ0TyS59AQ38eroCLn/vs6J5Jc+gJ77OieSXPoCG/j1dARc/99nRPJLn0BfTu6tozY2PNO5uvzjgPFwRd/HqvyLn/AL7OieSXPoCe+zonklz6Aib+PV0BFz/32dE8kufQE99nRPJLn0BDfx6ugIuf++zonklz6Anvs6J5Jc+gIb+PV0BFz/32dE8kufQE99nRPJLn0BDfx6ugIuf++zonklz6Anvs6J5Jc+gIb+PV0BFz/wB9nRPJLn0BPfZ0TyS59AQ38eroCLn/AL7OieSXPoCe+zonklz6Ahv49XQEXP8A32dE8kufQE99nRPJLn0BDfx6ugIuf++zonklz6Anvs6J5Jc+gIb+PV0BFz/32dE8kufQE99nRPJLn0BDfx6ugIuf++zonklz6Anvs6J5Jc+gIb+PV0BFz/32dE8kufQE99nRPJLn0BDfx6ugIuf++zonklz6Anvs6J5Jc+gIb+PV0BFz/wB9nRPJLn0BPfZ0TyS59AQ38eroCLn/AL7OieSXPoCe+zonklz6Ahv49XQEXP8A32dE8kufQE99nRPJLn0BDfx6ugIorZrXa+0Wm9fqRyRxdIWASYzwx7VKo0IiIoiIgIiICIiD87bd/wAMNW/tLlAEgcyAp/bv+GGrf2lymu51M4QWqsUFmCxakYyLUYqgmbGfiPBHAFWIuHjy1zlRsr1dDu6ZGdlnwnS2W9Rfqb4ZLETy0B+fhcOAHoPBZdS2S0mpRrT2aT4ZI7rYLMdOeScuaRk/CaOPD+LlTv7e5uT336OdRQyzb3QxSSbjd5240ndHaccgvhdKl2eo1LV99OAwVJNImmhdDal/CYI+EHYI9LTkLXbslp7pmvFKU1e8gtF++/d6bHPOf0ckvv8AX2Xy5uu+Xu56i6La2d0DoJ6kVGZltmlMuix1hxG8RxG6eGFFbHw05dmNelm0rr08bY8NDnBxBPi3eIxz4JPP0/8AiRhM16//AFT0XQreyuiVdnWzy7wmko9YZZD5Sek57u6G7m74sk5WYbObOu1yLTGadYfI2kLj8WXfhTuZ6No5jJ455qzpfffAjCZrvvi51JBNEyN8sMjGSDMbnMIDx2gnmkcE0rJHxQyPZGMyOawkMHaSOS6lPolLWZNBr2qctSGLTppWUpJHb2Q74Jdjex4+WcL3StE0lp1elVsNqV7NKLp94vLYTv8AHBeASOzKd/f2Xc7/AE93KUXQaWy1aXXdQZLoscdCrIyECa5K05P8YFoJcSOPiCzS6Ppmm6ZtRWi0p111W1GxmXu3w08RxHHh+nxqXpffepGzm+++TnbYJnwvmZDI6JhAfIGEtaTyyeQXwr93P9Or6rs3q9K5YEEElmvvOJxnifBB7TyWfSdl9JsMv2runmERXOrmq6eX8Az42Whxc48xngrzrvl7pGNxE98/ZzpeAg8iCrfslp+nnbmSrhtmCLpTWbMMCR7R4IIKn7GjXdfdpB13UHCGa26F9Y0RXdE4NJLQ7xjhgcE4xHqbk6uZL76CYwGcQydCHbpk3Du57M8sro7dldAk1ujWMDmCQTievHLKRhrSWuDntac9o5L60OPS9Q2Xlih0SzNSdqTGCsyw4ubwxvlwGfTjkka8O9aNyp170tzNF0rRtiaD9UtQWqsc9I3HQQWDae14wPE1oIJHa4gLFpezmz4i0iC7Rmnnv2Z65lFhzNwMJw7A4E8lI1NyY4udLwkDmulaJslpDotNZZ06zeNyeZslhkzmtgDCQAQ3hxwoXYKFp1/Uq8bN5xqTsiZzJODgD0pZuTcX1U/I7V6unbM0I4tL2Zp6vRIfJfmIimaWO+DwJB4kLT0bZupqWq3J7eiMgpdaEDWS25WOY4890AEknnxwFedG5pbnqLo9XZrQKu7Hcoy2nSaw+gx3WHM3WeInHMhYL2y+l24Wt0ehIyxDqppObJZJE7QMkkn4PzKRr38veCcJjv5+0uforltxs/Q0vTKFylAyvJLK+KWOOd8rPB8YLwDn9CpqRNpljOPEWxe/Ht/+1H/2NWuti9+Pb/8Aaj/7GonJrZC+mNc97WMaXOccBrRkk+hWrZmIy7I7RMa0Oe7oWtz2lysL9lKen1K1s1GVr9W7XY/orMkodvEZ3t4AA/1Vqtf0WMZmLhzWWKSGR0c0b45GnDmPaWkH0gr5XSta2eralqFi02rJNYk13oJnMc78V4wQOXyrR1bRtB0rS9Tty6fLM+HU5KkDW2HNAbu5Geecc/SsXpffL3anZzdd8/ZQ0RFpzEREBERAREQEREBERAREQEREBERAWef9yVf/AM/+5YFnn/clX/8AP/uUWObXQEHkcq19zqvHNq9uToWT2oKcktWJ7d4OkHLh4ytuhV1faLVTLtDQbKytXL3CxvVRu555Y3edg9gVWMbi1KRdROg6Rpc+vQw6UbYbp8c8cJkeSN48WtPwvn5rQ0vZGnPoMs2oUGQzuqyWYpGWpC/A5AsxugeLicqTOl996NeXN056i6JqujVtQn2dq6fobcTVWSPl6d7GubgktLuWfHnmtl+yOhjUaDn1SK89KeWSGGxI5u8zGC1zgHfSMKzp9fokYTPD0+rmSKybV6fpsOnaPqOlVX1WXonl8LpTJulrscCeKrajMxQiIqgiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiIO49yH+B7f7TJ/6V2VJ7kP8D2/2mT/ANK7KPbj/jAiIjQiIgIiICIiD87bd/ww1b+0uUXU1K/SjfHSvWa7JPhthmcwO+UA8V07Vu5xNr+q3tTZqMcLZ7MmI3MJI3XFv/pavvQWfO8PqilvNls8t6ZhzqHUL1eGSGC5YiilOZI2Sua157SAeKyv1rVpC0yapdcWkOaXWHnBHIjj4l0D3oLPneH1RT3oLPneH1RS08vNz2XV9TmlfLLqNx8j4zG97p3EuYf4pOeI9C9bq+psrtrs1G42BrS1sQncGgHmAM4wug+9BZ87w+qKe9BZ87w+qKHl5udnUr5cXG9ZLnR9ET0zslnxefwfRyXxTvW6LnOpWp67njdcYZCwuHYceJdH96Cz53h9UU96Cz53h9UUtPLzc8bquotqGm2/bFV3AwCZ24f/AMc4Xz3xvdaZa67Z6ywBrJuldvtA4AB2chdF96Cz53h9UU96Cz53h9UUtfLzc9fq2pPnjsP1C26aLPRyGdxczPPBzkJNqupTmUz6hbkMzQyQvncd9o5A5PEehdC96Cz53h9UU96Cz53h9UUPLzc/brOqtLnN1O6C5gYSLD+LRyHPl6F8R6rqMcs0seoW2STjEr2zuBkH/Uc8fnXQ/egs+d4fVFPegs+d4fVFDy83No7VmKF8EViVkMhDnxteQ1xHIkePC2o9b1aKZ88eqXmTSAB8jbDw5wHLJzxV/wDegs+d4fVFPegs+d4fVFLTy83MzLIZelMjuk3t7f3jnPbntW1Y1XUrXR9Z1C3N0RzH0k7nbh7Rk8F0L3oLPneH1RT3oLPneH1RSzy83P5Na1aWZk0up3XyxghkjrDy5oPMA54ZWOrqeoU2blO9agbku3YpnMGTwJ4FdE96Cz53h9UU96Cz53h9UUXy83PK+q6jVY5lbULcLXO33Njmc0F3acHmvBqd9piIvWgYXF8REzvAceZbx4E9oXRPegs+d4fVFPegs+d4fVFLPLzVjQdrjotYCKpNLaDnOMjrzxG9x/jOjxgkfKq4yxNHY6xFK+Obe3g9ji0g9oI5LpXvQWfO8PqinvQWfO8Pqil62eXnVOdT6jesWGWbF2zLOziyV8rnOb8hJyFm796tvyP76Xt+XHSO6w/L8cs8eKv/AL0FnzvD6op70FnzvD6opZ5ebnZ1PUCQTetEiXphmZ3CT4/P4Xp5p3yvgEC9Z4y9Mfwzvxnx+fwvTzXRPegs+d4fVFPegs+d4fVFDy83Ormo3rwAu3bNgA7wE0rn4PbxK1l073oLPneH1RT3oLPneH1RRPKzcxWxe/Ht/wDtR/8AY1dG96Cz53h9UV8s7ldi8OmGqRMDSYsGM/xDuZ+fdz86L5WVKVFrrq+gS6TVqRRGw4GxYDnF8gByBgnA+ZasmsapK1rZdSuva3GA6w8gY5ePxLoPvQWfO8PqinvQWfO8Pqilnl58HPo9X1OJ0zotSuMdO7elLZ3AyHtdx4n5Vimv3J43xz27Ekb5Olc18rnBz/jEE8/Suje9BZ87w+qKe9BZ87w+qKHl5uYoune9BZ87w+qKe9BZ87w+qKWnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKzz/uSr/wDn/wBy6P70FnzvD6or5HcssTudVGqRA1ubujPhb3FFjZZObQTy1pmzV5XxSsOWvjcWuafQQtw63qxsiydUvGwG7glNh+9u9mc5x6Ff/egs+d4fVFPegs+d4fVFLTys3PWatqTLHWGajbbPubnSidwdu9mc5x6F63WNTbD0DdSuCHj+DE7t3jz4Z8a6D70FnzvD6op70FnzvD6oovl5ues1XUo4oYo9QttjgOYmNncBGe1ozw+Zev1jVHyCR+pXHPAcA4zuJw74Qznx+PtXQfegs+d4fVFPegs+d4fVFLPLzc2ls2JoYoZZ5XxQgiJjnktYDzwPF8yxLp3vQWfO8PqinvQWfO8Pqilp5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5WbmKLp3vQWfO8PqinvQWfO8PqilnlZuYoune9BZ87w+qKe9BZ87w+qKWeVm5ii6d70FnzvD6op70FnzvD6opZ5Wax9yH+B7f7TJ/6V2Vc2G0h2g6VPpj5hM6Cy7MjRgHLWu/9qxo9WMVEQIiIoiIgIiICIiDS0n9zSf2mf/Vct1aWk/uaT+0z/wCq5RG19VxFOeK7fgfJahhcK9t8bS1zsHgDjPp5pHKBZEVUGtXaTZZIY45dMp2hUf00j32HnIBdvE9pHAgn0rS0fWrvWNV0/TYo3z1pbE7ush34TwjutZxGeXE+LgEF4RVWXamaYF+nQQyRvFeKN0hIHTSnkceJrcE+PipXRdQtWbF2lqDIRZpuYHPgyGPDhkEAkkePhkpSWlHuazd33Bu8cN3jjJ7AvcHsK5JtY6GtrQZbhhrNOoAQ78O70jcDiCYXb3En+MfkVmpVQ/Yy0+3pMMkscznshlrOAdg4Di3daTwz4hlI4Ws8aXRrmvLgxwcWnDgDndPYexerndKlpcmo14q+l6ZOXWAywGaRYhMfg5zvPOMjhz7V0TkrSCIiiiIiAiIgIiICIiAiIgIiICIiAiIgIiIC0tJ/cr/7RP8A6r1urS0n9yv/ALRP/qvUG7hCCOYVZ2lc4azUAcQOo2uR/wClRWw8DodRrA1YtPJ09r+jimLxbz/HOQMEeMcefNWNe/n7E6d/L3XvB7EVS1GpONoG6WyTGnXybkw3jlu4RvNHocd0/T2rUftJdFuY1ZrL6s1GxYrvsQRNblgG6Wbp3iOP8cKXpZWtLwipPWdoekMZ1pvHThd3uqR5DuHgDh8Hj8vpTVdprbK1W1TksF7Y4HWY2QxGFpkxwc5xDvGcbuVqta770S9L771XZFT36nrDZp7nX2dWh1QVRV6BuHRlwbxdjORntSLWNUkNe71tnRWb7qfUhE3MQBcN4O5lw3cnOR6FO/t7nf39lwRUCpqesVtF0mOK3buT6hNKDK2KAvj3d47rQ7daSceMk88KyxaldrbMuvarXMF2NjgYzu5Ls4bwaSMnhwBSV50msHsRVfWK0unbBzRZLrDYmucS7BLy8E8flOFGN1W3S0u5dmY466bEVeaMYcIGOcA3cDiAW4OQSRkninOk5WvD5I4y0PkY0uOGhzgM+PgjZY3RCVsjDERvB4cN3HbnsVRjv6x0lKDVK8ke/ZlYx9iOISSR9C5wJDCQ05yOGMhaWj2tT07R9LbJdZPXtafIWwugaBEWMLhg4yfTnKTpErHGIX1rmvaHMcHNIyCDkEL0AnkFR36nrMle1NWvsgjpUIJxEK7CJHFuXA5HAfJhSWvdDq+h3he0mXEFR80U8wYWF24TlmHF2flATLSzHWlmII5hfIkY6R0bXtL2gFzQeIB5ZCplNslPo6OjywaXGzTm3ZXiFruneeHHe8Q3eOOPEcVqRXdVtTahrFW02k8abWsPh6Frw92HnB3uIHPlxSdO/n7JGvfy93QF8skZJvdG9rt07rt1wOD2H0qoWtb1NzL16C1FDHQ6H/4hiB6bfAJyTxHPAx2eNYNE1O0Nfv0W5qwmzNMHuYD1h+PgN7Mcz4z4knQXhFWdM1qzYOzjZJ2OfegkknAaMuLWjiOzifErMkxRE2LSq/vlqHyxf9q3VpVf3y1D5Yv+1RW6Bnkvh8kcbmtkkYxzs7oc4AnHE4Ve25iM9HT4RXjs79+JphlkLGycHcCcHA+YrQZXu6T1WrOIGR2ZbLm14z0jYGCIkMa9wB5jPADnhJnSZ6HOIW3rdbGesw4wDnpByPI/P4u1ZlzeaeeTQY6sTo2blHT3RuMYJDi7mT4+XJTrtUu0n6jQuX5552SxsrSwV4+leXgndDThmeHM4WpikiVrXy97I2OfI5rGNGXOccADtJVK07WNZ1TvfVZddVkknsxSyugidIRGRjgMsDuPHHBb0tyxd2C1GW45sk7a9iN72t3Q8t3m5x4s4UnSLWNZpaAQQCCCDyIXqp+m65Yl0eWWxNPWsGVlaGnDCx0sRx4PwuBLhxyTugfIVgoaxrOpClUjuuqyvtWIZZXwROkIY3IyBlgdx444KzGqROlruio1XWNcjqVbli/HN1mOw3ohXa0NdG0lrgeeeHEHgpijq882oaPC+eMts6e+xMABxcCzB9A4lSu/19hPySMjAMj2sBIaC4gZJ5D5V9Ku7cTPg0ivNDC6w9l2u5kTCMvPSDAGVEy6/rE8WmxU3yzT3I5ZnmtDFvRuaQOixI5o4HgTxdwKRqq7CRhkMYe3pAMlmRkDtwvpUezqOoVbc12eNtW91KsJWENcGEy4I8Y5elSN/XJI9S1Km2zKCx0MddlaJj5N9zS4gb3DOAT4XAIizphUvTta1bUItOgbZMEs1yzXmlfFGX7sYcQcDLQ7h4uC2dtoLEnedtaV3WIrDpWOHDecyNx447cIRqtePGiokGpt1HaqlrfSubRbBLHHxOAGs3nnHjweHzI/aTU4zqDYpJ3AVGWaz7kETecm7wDDndI+MAUoXtFXY712pqctW3eEzG6cbO8+NjMO3jnkBwAwoqHVNbvwCSDUmwCPSYbjsV2O6SR29nORwBx4k7+/svf2913RUybXdTsQW7sFqKq2lVgmNcxBwnL25OSeIHiGMLPLr9xun6hO6VkUsV6GGNrmjLWuLct9J4lWtaS+a1Pe2NjnyOa1jRlznHAA7SV4+WNkRlfIxsYGS8uAAHblVO5Yvalouv2pbm5BCyzA2m2NuBuggFziN7Pj4EDitWze1XTKE8Fi7Haa7SjYj367AI3NLRjAHFvhePJ4KR39Z/Ze/t7ryOPLihBHNV3a2UdFpdezM6GlZtNjsvDtzLcEhpPiBOAtfWidno6VHQKr4evTkONZsbnNw3PgiRwbk+k/MiLUip8VzaO5ZrU5rHeybqb5pQYY3uLg8hp/jAZHMArBQ1DUrl1t12oyR/8A6Oyya7I2bjnZcDzGcZAPP9CevfP2Xv7e67r5EjDIYw9pkAyWZGQO3CqE2qajFo1OR9+1LqFquLPR1K0JDGhoJ+HgBuSM5OexbGzFx+oasbsoaJJ9Mge7d5ZJKta133ol6X3y91pREUVpUP3TqP8AaR/pRrdWlQ/dOo/2kf6Ua3VAREVBERAREQEREGlpP7mk/tM/+q5ZrdOC42Ntlm+I5GytGSMOacg8FoafYsMilbHRklaLM+HtkYAfwrvETlbPW7fmyb10f3lBjfomnSXeuOgJlLxIW9K4Mc8cnFmd0u9JGV8y6RWhAnpVY3W4pHzRb8z2Avf8LLhk4PZgj0LN1u35sm9dH95Ot2/Nk3ro/vINDSNnq9bRXUbsUUjppXTzCPIaJC7e8E8CMcMHgeAUlQ0+tp8b2VWOG+7ee+SR0j3nllznEkn5SvjrdvzZN66P7ydbt+bJvXR/eVtGnJs1p80vTWBJPKZRI+SZ2+XAcmceTePIYWVmh1GVOpl9h9USB7YnzFwbjk0Z47ueODkLP1u35sm9dH95Ot2/Nk3ro/vIrVbs/VMUzJ5rE8ktgWOmcWtex4AALS0ADgMcu3Kl1pdbt+bJvXR/eTrdvzZN66P7yWN1Fpdbt+bJvXR/eTrdvzZN66P7yg3UWl1u35sm9dH95Ot2/Nk3ro/vIN1Fpdbt+bJvXR/eTrdvzZN66P7yDdRaXW7fmyb10f3k63b82Teuj+8g3UWl1u35sm9dH95Ot2/Nk3ro/vIN1Fpdbt+bJvXR/eTrdvzZN66P7yDdRaXW7fmyb10f3k63b82Teuj+8g3UWl1u35sm9dH95Ot2/Nk3ro/vIN1Fpdbt+bJvXR/eTrdvzZN66P7yDdRaXW7fmyb10f3k63b82Teuj+8g3VpaT+5X/wBon/1Xp1u35sm9dH95ammWbTazw3TpXDp5jkSxj/8AeO4c/FyQbDtJil1Q37E80xEToo4JNzo4w74WAGgnPpJWy2pWa6Fza8QdA3diIYMxjsb2D5Fh63b82Teuj+8nW7fmyb10f3lRsuhidM2d0TDKxpa2QtG80HmAezgFqx6PpcT5Hx6dUY+QEPc2BoLgeeeHHK963b82Teuj+8nW7fmyb10f3lBn6pWznq8Wej6LO4PgfF+T0LXk0fTJXxyS6dUe+NoaxzoGktA5AcOAXvW7fmyb10f3k63b82Teuj+8rYzGlVLHMNaEtdJ0rh0YwX5zvH058a+G6dRZdddZTrttuGHTiJoeR/WxlfHW7fmyb10f3k63b82Teuj+8g+XaLpToZoXabTMU79+ZhgbiR3a4Y4n0lZ20ajKsdVlWBtePBZEIxuNxxGByCxdbt+bJvXR/eTrdvzZN66P7yDanhisROinjZJG74THtBB+UFYpaVSZ73y1oXufH0bnOjBLmfFPo9Cxdbt+bJvXR/eTrdvzZN66P7yg9raTptSNkdWhVhZG4vY2OFrQ1xGCQAOBI4LJ1CnuRx9Vg3ImlkbejGGNIwQOwY4LF1u35sm9dH95Ot2/Nk3ro/vKjKKNMMewVYA2Rgje3oxhzQMAHtAHiWV0Ub4TC+Njoi3cLC3LS3ljHYtXrdvzZN66P7ydbt+bJvXR/eQfVrTNPtsiZao1pmQ46NskTXBnyZHBZXVKzjKXV4iZmhkmWDw2jkD2jifpWDrdvzZN66P7ydbt+bJvXR/eQfUmmafLYhsSUaz54RiKR0TS5g9BxwX2aNQkE1YCRJ0oPRj4fxvl9Kxdbt+bJvXR/eTrdvzZN66P7yWFbSNMqTmxV06pDMSSZI4WtcSeZyB41urS63b82Teuj+8nW7fmyb10f3kG6tKr++WofLF/2p1u35sm9dH95alazaGoXiNOlJJjyOlj4eD8qglJYYptzpomSbjg9m80HdcORHYV5LXhmex80Mb3MzuFzQS3IwcdmRwWv1u35sm9dH95Ot2/Nk3ro/vIPvvdR3d3qdfdDWtx0TeTfgjlyHi7F7Y0+laEos068olx0gkiDt/HLOeeFj63b82Teuj+8nW7fmyb10f3lRkg0+lX6Pq9SvF0ZJZuRhu7nnjHLK+xUrCu+sK8Qgfvb8W4N129zyORzk5WDrdvzZN66P7ydbt+bJvXR/eQfU2mULAeJ6NaQSNa1+/E07wbyB4cQPEvYNOpV+j6vTrxdGSWbkQbukjBxgcMhfHW7fmyb10f3k63b82Teuj+8gyspVGCMMrQtERJjAjA3CeeOzK0pNndJNaxBBQr1enjdG99eFrHbrvhcQPGtjrdvzZN66P7ydbt+bJvXR/eUGd1aB8UcT4WPZGWljXNBDS3kR6QsFjSNMsxPis6fUljkf0j2SQtcHO+MQRxPpTrdvzZN66P7ydbt+bJvXR/eVH27TqLo3Rup1yx0Yic0xNwWDk0jHL0LCzRNJZXfXZpdJsD8b0YrtDXY5ZGF99bt+bJvXR/eTrdvzZN66P7yDJBp9KuIxBUrxiIl0e5GBuEjBIxyyFlkhikfG+SNjnxkljnNBLSRg47OBWt1u35sm9dH95Ot2/Nk3ro/vIMkdCnGIxHUgYI97cDYwN3e+Fjsz41ii0bS4WvbDptNgkGHhsDRvcc8eHHivet2/Nk3ro/vJ1u35sm9dH95B9XNMoX3RuvUq1h0X4szRNfufJkcF9x0akYIjqwNBjERDYwMsHJvyDJ4LF1u35sm9dH95Ot2/Nk3ro/vKD2TS9OlkgkloVXvrgCFzoWkxgct044fMvJ9I0yxa63Pp1SSzw/DPhaX8OXEjKdbt+bJvXR/eTrdvzZN66P7ytjyTR9MltPtyadUfZkaWPmdC0vc0jBBOMkYWaWjUmGJasDx0fReFGD4Hxfk4Dh6Fi63b82Teuj+8nW7fmyb10f3lBsWa0FqB0FmGOaF4w6ORoc0j0grUj0TSYqbqUemUmVXnedA2BoY49pbjC++t2/Nk3ro/vJ1u35sm9dH95Bkr0KdYMFapBEI2dGwRxhu6z4oxyHoXw7SdNeYC+hVca7S2EmFv4NpGCG8OA+Redbt+bJvXR/eTrdvzZN66P7yo+rGl6fZiiis0a0scIxEySJrgz5ARwWWCpWru3oK8UbtwMyxgHgjkOHi9Cwdbt+bJvXR/eTrdvzZN66P7yWN1Fpdbt+bJvXR/eTrdvzZN66P7ygUP3TqP8AaR/pRrdUfpT3vl1B0kRicbIywkEj8FH4xwUggIiKgiIgIiICIiDS0n9zSf2mf/Vct1aWk/uaT+0z/wCq5R20OrWtFsR2CwzU5mGJsbWZc2f+Jx7Dy+hQTyKAi1uepRvi/F0tnT44zM5pDRI5wzgDHDHJZYNcmsWbkcNAdFU4STS2Axud0OGOHp4nxKomkVKubYQyU47Tp4q0dTUI47T69kTRuYWF3B4Az4uGOYU9U1p89mpBLSfA6zXksNDpAS1rS3GcDmQ4H0elO/pZ3+yXRQFbaOW86tHp+nGWeWMyyNfOGNiYHluS7ByTjlhaGma/ehsTst05JqjtSfWbaM4ywk+CAzHwRyzlOZytbkUBW2k6axAXUZGULM5ggtdIDvPGebMcAcHByfmUTt5bvsnrU6Fy2xth7WSxx1wWNbxOd/cc7eO7jAz6UVdUVS2f1G/PauN1C7be2vDvuidCyMOBzyJjjIIx8iq97Vb51RnQ6sBL4IquOoRuDWfxt4h4bn5Wu+dOdI6qioerahP1HSxUl1EtcHB5q22uc8iRgJLw4AjicfLyC2dGk1d79FD9ZtGK0yR74pYYnOAZjwS7GTnPE5VoXNERRRERAREQEREBERAREQEREBERAWlpP7lf/aJ/9V63VpaT+5X/ANon/wBV6g3UVf1+3Zr6rWjhnexjqdl7mtOAXNbwPzKK2Lt3LF6JjpdREYpNksR6hKHl73cnx8T4PPs+RWNe/n7JOi6oqtel1OPW+88U83RXXixHZ3uMMTcdIwH5cAeh3oWJ+1krLtmGM1rUba000L44ZWgGMDgXu8F+c82qcrWtaW5FT+/u0W+Y+raWHGkLoOZMBnjYePPjz5ehZdU2rdVipzwGu4SxxPlr9DK97d/H8dvgs5/xua1WtJa1oqs7X9VbZll6vT6hFqApuGXdK4EgBwOcczywvpm0N97obQr1Rp9i2akQy7pWuyWh7uOCCRyGCB41O+/1O+/0WdFSK+02q1tG0+S4a01q9JII3sqzPbG1u9neazLjywMY9KtGh35NT0uG3NXfXkfkOjexzSCDjOHAHB5jI8aUN9ERFEREBERAREQEREBERAWlV/fLUPli/wC1bq0qv75ah8sX/aoN1FD7Vag7TtGlfE97J5nCGF0bHPc1zuG8GtBJwMngPEoCtqc12log6eR9qvqDoJHzMewvLY34c5pAPEbp49qsE6LuipFfabVK2j6c+4a01u86TckZVme1jW5zvNZlxPDAxhSOna9qWp26sENOKtv1unmNljw5uH7pAacHjzGURZkVV0vaHU55NPmuwUmUrskkbejLt+MtBIJJOMEA/ItK9tXdMWpxU5aj3x0pLME7K8rWjdIBGXcH8+BacIq74TlzVI2hu6lHS1CPeqNut0xsj7EbXgEF5GAN7hw8fapmaWXQdEpVqkFY2ZZGwxtaHNiDnHmQSTj50pLTyKnUdSuURrb7tipFbFxrGno5JGOO4Pgsad4/IFm07aTUdTOnxVIKrJLLJjI+Vrw1hjeG5DTh3HPI8Qnf0sWtFXqt179lr9mFogkjNnd6MngWveM8fHwytCvrl2d+zrJKmoVWykdNNOYwyb8GT/FeTz48QEjX6fUnT6/RcEVPftdOye9HGK1psdZ88L44ZY2ndOMFzuDvlak2vbRQm019bTCa1Rt1xBkw5hB8AcfhcDx5ehO+/wBF77/VcEVX1bah1KxV6F0EkbzEJYBDI6Ru+QOL2+A3mDh3NYZNoNcMxdBV08wO1B1GMPL97OcB544x2j9KV3380vS1uRVc7Q2maZKbD6UF6Ky+AgQyytkLQDlrG+FyPpwsGna7q+p3ak1VtYV5NPNh1ZzHbznBxGASRgkjxjgnf0te/wBlvRVartHbdBEbDa3WXXIoJK4ikjfCHnxhx4nsI4FZrW0Fpt6xRrQQGfrrasDpCd0ZjDy52OeOPAY8SV3+nunff6LGip1y1rVTXbksHUpJIdOZJOHh4Y7DjwYM8CR4yStifaS8+OzapVa5q0oI5rDZXHffvNDiGEcBgducovNaUXxDIJYmSNBAe0OAPpX2iCIiKIiICIiAiIg0qH7p1H+0j/SjW6tKh+6dR/tI/wBKNbqgIiKgiIgIiICIiDS0n9zSf2mf/VcvrUqEWoxRRzOe0RzMlBYRzacjn4lqafdZDFLG6G04izPxZXe4fjXeMDC2e+Ufk937JJ7FBo6ns3DqM9qQ3rkEdtrRYhhLA2Td5HJaSPmIWWXQKstW9XdJNu3JGyPORlrm4xjh/wBI4HK2e+Ufk937JJ7E75R+T3fsknsQR0eytPLnTz2LDn2GWHmQMw5zG7oGA0ADHiAXo2ZijbWFbULtd1YSMicwsJEb+cfhNPgjAx4xjmpDvlH5Pd+ySexO+Ufk937JJ7FbEfX2ZipioaGoXa0leMxdIwxuMrN7ew7eaQePjAB9K2O8NboDD0s26bnW85Gd/OccuS2O+Ufk937JJ7E75R+T3fsknsS0pp19na0FiJ4sWHV4JTNDUcW9HG858IcN48zgEkDPJbGr6TBqpqCy2N8UE3SujkYHB/gkY/Tn5lk75R+T3fsknsTvlH5Pd+ySexRWlpmgt0+5esVzVh6wwMjZXrbgYBnBdxO8ePo+Rasux9Sxbgt25pJ7EbXb07gBIXHGC0jAZjxADCl++Ufk937JJ7E75R+T3fsknsVsac2z8NyOuNSs2LEkAcGvY8wl2SCM9HjJG6F9V9GfBqNWWOaNtKnG5kEAjcX5cBkueXHPLsHyra75R+T3fsknsTvlH5Pd+ySexLG6i0u+Ufk937JJ7E75R+T3fsknsUG6i0u+Ufk937JJ7E75R+T3fsknsQbqLS75R+T3fsknsTvlH5Pd+ySexBuotLvlH5Pd+ySexO+Ufk937JJ7EG6i0u+Ufk937JJ7E75R+T3fsknsQbqLS75R+T3fsknsTvlH5Pd+ySexBuotLvlH5Pd+ySexO+Ufk937JJ7EG6i0u+Ufk937JJ7E75R+T3fsknsQbq0tJ/cr/wC0T/6r075R+T3fsknsWppl+NlZ4MFs/h5j4NZ55yOPYg+p9Jkt6wLlueN9eOF8UUDIi13hjDi528c+jAC2YtKpwy1ZYoi19WLoYnB54M7Dx4/PlO+Ufk937JJ7E75R+T3fsknsVsZZKdeS5HbezM8THRsdk8GuxkY5eIKPj2Z0mM5bBIQInwta6eRwYx3BzWgnDR8i2++Ufk937JJ7E75R+T3fsknsUDvXT397ojvdX6tnfP4vs5+jnzWpLszpMoa18Em4GsaWNneGu3Pg7wBw4jHMrb75R+T3fsknsTvlH5Pd+ySexWx47SKLopIjCdySwLDhvu4yA5zz7Ry5LHHoenR3etshcJA8yBhlcY2vOcuDM7occniBnisvfKPye79kk9id8o/J7v2ST2JY1W7OaY2AwsjnawSmVm7ZkBicc56Mh2WZyeDcc1J14W14GQsdI5rBgGWRz3H5XOJJ+da3fKPye79kk9id8o/J7v2ST2JY3UWl3yj8nu/ZJPYnfKPye79kk9ig3UWl3yj8nu/ZJPYnfKPye79kk9iDdRaXfKPye79kk9id8o/J7v2ST2IN1Fpd8o/J7v2ST2J3yj8nu/ZJPYg3UWl3yj8nu/ZJPYnfKPye79kk9iDdRaXfKPye79kk9id8o/J7v2ST2IN1aVX98tQ+WL/tTvlH5Pd+ySexalbUIxqF53QWzvGPgKzyRhvjGOCCRnqQT2K88rC6SuSYjvHDSRgnHI8FryaPRkvddfCTY32yb2+4Dea0tBxnHJxH/wDBfXfKPye79kk9id8o/J7v2ST2KjVbs3pjYOgZHOxjZDJGW2ZA6JxzncIdlgOTwbgcVuV9OrV52zsEjpmxdD0kkrnuLM5wS4nPHxnivnvlH5Pd+ySexO+Ufk937JJ7EHw3RdPbBXgFfMVZznRNL3HBcCDnjx4E81gi2a0qPfHQSPD4HVyJJ3vAiOMsGScDhyHJbXfKPye79kk9id8o/J7v2ST2KDXGz2m9A+F8c0jXwdA4y2JHuMecgbxOeZW3qGn1tRq9Wtsc6PIcN15Y5pHIhwIIPpBXx3yj8nu/ZJPYnfKPye79kk9itjUj2a0uONzGRThzpemMvWZOk38Y3t/e3s49Kz0dE0+g+F9WAsdCHtYd9xwHkOdzPHJAWTvlH5Pd+ySexO+Ufk937JJ7EsfUWm1IqMtJkRFeUvL2bx475JdxzniSV4/S6ckdSN8OWVBiEFx8Hwd35+HavO+Ufk937JJ7E75R+T3fsknsUGozZnSWb34CV29EYcPsSO3Yzza3J8EegLbl0qlKZi+Ikz1xWk8M8Yxnhz9J48075R+T3fsknsTvlH5Pd+ySexBrTbN6XNJvyQScSxxY2d4Y5zMbri0HBIwOJGeC2BpNIBoEJw2ybQ8N343Oc8/0cl73yj8nu/ZJPYnfKPye79kk9itpTDNoGnSuLzFIx5ldKXxzvY7ecAHcQQcEAcOS+WbO6ZF1boYpYurRmKIxTyM8A82nB8Icc8crY75R+T3fsknsTvlH5Pd+ySexRWp7mtM6GaJ7LEhmcxzpZbUr5ctOW4eXbwweWCvRs1pYglhEU34WYTuk6xJ0nSAYDg/e3gcDmCtrvlH5Pd+ySexO+Ufk937JJ7FbHzHpFOMSeDK90sHQPfLM97nM48CSSfGePNYZdntMlcwugeA1jWFrZntbI1vwQ8A4fj/qytjvlH5Pd+ySexO+Ufk937JJ7EsbgAAAAwAvVpd8o/J7v2ST2J3yj8nu/ZJPYg3UWl3yj8nu/ZJPYnfKPye79kk9ig3UWl3yj8nu/ZJPYnfKPye79kk9iDdRaXfKPye79kk9id8o/J7v2ST2IN1Fpd8o/J7v2ST2J3yj8nu/ZJPYgUP3TqP9pH+lGt1R+lSCaXUJGte0GyOD2Fp/FR+I8VIICIioIiICIiAiIg0tJ/c0n9pn/wBVy3VpaT+5pP7TP/quUdr2vyaPqlCF1dr6czXOsS5O9E0EAOx4xk8VIE8ighrZfdfC9wiay71dhYze6Qbm9xzy+ULLpmuVrMLGmSWWTqvWXPMQblmSOQPPgeComEVWO1jI9Tl3oLU1E0obLOhgBMbXF2XP48sAcOPjUtZ1qvWkr78Nl1ecsDbTGAxAu+Dk5zxyPF40pLSaKvajtG06bqc2nxT5ptcOsOjBj32niOec/MvBtNBNRlJbbpzxMie7pq4y5r3ABzRnBBPD0JGosSLR1bVINJrRT2WTPEsjYmNiZvOc53IY+ZR1ba2hYnZF1a/FvTCu98sGGxSk8GOOeZ4csjiOKcRPoox+tQQ3+qWYLNfIcWTSsAjk3Rk4IOeA7QE0zW6upTGGKOxE8s6SPp493pWfGb2j6EVJooy43XDYcaMumNg/iieKQv8AnIcAsGoy6lV2fuTXZ6zZ42Od0laN4DWgeIF2d7n405Wc6TSLlek6vq9O7ZZdtapYjY6Itdary4ZvZ5gP4DlzVj2j1/VKWut06nEx0zqTpGBj94vcDzEeOfYMpOiRquKKkbJarr0zbbtWinHRwdJ0tis+Nu9jOAM+L0c/QsNTXtS1CCxWr6rVY+SRpZIYS5zGvJwAWyHsI48QhytfUWppNl13Ta1p5YTMwPBY0tGDy4Ek/pW2kgiIiiIiAiIgIiICIiAtLSf3K/8AtE/+q9bq0tJ/cr/7RP8A6r1BuooXWLl12p09L06VleSdj5ZJ3sDyxjcDDQeBJJHNaFy9rGnazTqsD9Te6pI97Q5sLXYdzPAjOFRaUVYO1EW/HbbBZML6sUr2mQBsbXSFpcRjmPH6Fsz7Sf8AzH06VF9mfpjDEOlDWyFrQ55zjgG5A8fFKRPIq97pjPHXZQ0+We5L0gfXdIGdF0Zw/LuPjxjtytGrtPLQ2Zp377Y5DJvmQz22RPADyMNB+EQPEOxFW9FE6xqMtevp01UgCzaiY7ebnwHAn6Vh17WWaRa33xzyCOlNOY2PAa4NLeGO3jwPyp39LE4ircm1bakdt2q0H03QQtnYDM1wka47o48A0555W7s9r0Gtiy2IRtmrODZGxTtmZxGQQ9vApSWl0REUREQEREBERAREQEREBaVX98tQ+WL/ALVurSq/vlqHyxf9qg3UUFtdqM+nUar69k1ultMifK2DpS1pBzhuDk8B4lrVNduQaPNbtsikaycshmtPFMTR44OIcOBzkYwM4V77/UWZFTp9ousF16KSw2m/TRMIo5ACHdIG5B5Z5jK3pdp5I7c7O9crqley2tLZ6ZvBxxghuMkce1K7/Okvv6rGirrtp39ajEemSvpSW+qNtdKBl/HJ3cZxwPHK3dW1aWpbipUqTrlqSN0pYJBGGMBAJJIPHJ4BOVrzpKoqTT2zjo6Np3XS2a3JWNiYz2WREN3iOG98J3oHYtvTtpWz6/YpwOfadY6GSvDvBvRxFmXPPYOXzq1qlrWirtzacV9Sn08V4HztikfEGXGuc4sGcPaBln6Vs6frMp2bGr6rXbX3YOmcyKTpMtxnI4DiexTla86TKKsSbXGmJu+2mSU+jq9ZBMzXBzS4NAzwwcnj2LyHbKvNXe6KsJrDLEcDoq9lkrcv+CQ8cD6exK7+iLQiqI2g1KnqmqOtafJJVriJ0obOCK4I47vDwu08lJXto4qWq1KcjITHac1jHi03pMuHA9Fzx6UE4irlPah9iauZdMlhqWJ5II7BlB8Nu9zbjkd08V9aftLJcuUY3aZLFWvl/VrBlB3mtBOS3HDIHAJGosKLQ1vVYNG059218BpDQN4Ny4nAGTwHylQ0W2tN1R9qWEdDDKYbEkEzZmxuxluC34Qdy+VFWhFVNV2ht04rE8NKQWmUopuryzgMZvPLez4Xap6UXrGnDcfHRtOALjwlEfbjIAPD0IjdRROzdyzcpzPtSNmbHM5kVkMDBMwY8LA4c8jh2L4oarLJpl/VLGDWjdI+BrRg9GwfpyQUnRY1TKKubM6vYvWC2/NM2WWETRQPrCNm74yx3N3MDj9CsaTFJE2IiIoiIgIiICIiDSofunUf7SP9KNbq0qH7p1H+0j/SjW6oCIioIiICIiAiIg0tJ/c0n9pn/wBVy+LemMt6lDalcHRMgkhdEW53w/Hj+ZYaGo0oIpop7cEcjbM+WueAR+Fctnvvpvl9b1oUEBX2a7z1TJJelnir2zaaG13Pfubu6GYbkkjtA+ZfGlaDqDtNpzQWWU5n0TWmjnrl5DSSQR4Q3XDePPPyKxd99N8vretCd99N8vretCd/sIMbMX4GltHVIYw+hHSl6WqX5DQ7wm4eMHwvHkfKsVrYts1mF7bURjhdCYjLAXyxCMN8Frt7AB3ePDPE8VYe++m+X1vWhO++m+X1vWhW9bStKQ13Zixdu27EturEJ4nRjq9Ysc4Hl0h3yH48WAFsals868+RwtBm/Wigx0ecbjw7PPx4wpHvvpvl9b1oTvvpvl9b1oS6VqWdnqbpIZakUNaUWmWJnsj4yluef0818SaA58c7OsgdLqLLuej5bpad3n/08/TyW93303y+t60J3303y+t60JE138vaDvv9UBHsaDqYuWbMUh/ChzxARNI2QEYc8uOcZ4YA5Lc2b2ai0OUubFp3CMRslgqdFKR/1u3iD8wCk+++m+X1vWhO++m+X1vWhImidWvNFtAZnmC9pTYifAa+jI5wHpImGT8wXxYq6vPptqvcfp9p8rdxrY4XQtAPPO+ZAfoW33303y+t60J3303y+t60KcqFMr7G6hDemsGtRc1+5us6SLwd3P8A/renxAKZ13Zl+p2X2WNhEs0AZIZHl2HBwPDhyxnsU13303y+t60J3303y+t60K2K5peydnT7s7w+oY5K0kYfGHNO84AAFpzw4c8+PkF91NmJ6j5JGsbK5kMLYWSXHnfewuOSS07o8LkAeSsHffTfL63rQnffTfL63rQlho1R9DSadSVzXSQwtY4t5EgeJbq0u++m+X1vWhO++m+X1vWhJm0puotLvvpvl9b1oTvvpvl9b1oUVuotLvvpvl9b1oTvvpvl9b1oQbqLS776b5fW9aE776b5fW9aEG6i0u++m+X1vWhO++m+X1vWhBuotLvvpvl9b1oTvvpvl9b1oQbq0tJ/cr/7RP8A6r0776b5fW9aFqaZqmnsrPD7tdp6eY4Mg5GRxH6EGbVtHZqMtewy1YqW6xPRWK5G8AeYIcCCD2EL2DSty1DbsXJ7NiKF0O/I1jd4E5yQ1oGfkWTvvpvl9b1oTvvpvl9b1oQRM+hRadQk6rXs33mn1MQB7BvNy45JOAOLuP6AvrT9mhBpWnQm1NDeqBzutRbpcXvHh53gQQSfGOxSnffTfL63rQnffTfL63rQrYjzszCxtc07tqrYh6TNiPcc+TfOX7280jiePLh4lrO2Mpms2uy5ba0QmF58BzntJJ5lpwcnmMKZ776b5fW9aE776b5fW9aEsYtS0hl6hWqttTVzWex8csYaXAtGBwcCD9C1bWzjb0Zbf1C1YkNeWuZS2NpLXkE8GtAyN0Y4Lf776b5fW9aE776b5fW9aEsa1/QKl+SV9h0p6Su2AgEDADt4OHDnlbWm0n0onsktyWS52d6SONhHo8BrR9K8776b5fW9aE776b5fW9aEtKbqLS776b5fW9aE776b5fW9aFFbqLS776b5fW9aE776b5fW9aEG6i0u++m+X1vWhO++m+X1vWhBuotLvvpvl9b1oTvvpvl9b1oQbqLS776b5fW9aE776b5fW9aEG6i0u++m+X1vWhO++m+X1vWhBurSq/vlqHyxf9qd99N8vretC1K2qae3ULzjdrhrjHukyDjhvFBu6hQjvdW6V729XnbO3dxxcM8D6OKwavo8eqSV5XTywywb245jWu4OGDwcCPnxlZe++m+X1vWhO++m+X1vWhBGN2SpNqCsJ7O4K3Vslzc7u/v55c8rak0GtJBahMswbZstsPIIyHDHAcOXBbPffTfL63rQnffTfL63rQrff1KVyxo1t+rwRVIr0VKO91pwkfD0APHJbg9ISSeR4BTup6QL1uG3DdsU7ETHR9JAGEuY7BLSHNI5gceazd99N8vretCd99N8vretCnKjnaMj2Vr14aradyzBLXh6ETbscjnsznDg9pHPx4ys0mzdV9114TTMtmRjxMzdBbujGBw5Ecwt3vvpvl9b1oTvvpvl9b1oVtKRlfZOpBZjl6zYeyMSBkTgwACQYdkhu8fnJW3Do7INCk0uaWe7AYnRhsm6125jAaCAPpPH0rY776b5fW9aE776b5fW9aFOVLztW6OgWdQvWX6sL4rGoKzOtvi6TIfvAtEWQAMDieJPNTTdDBhijs3p5zFYbOxxjiYct5DwGgEfp9K2u++m+X1vWhO++m+X1vWhW+/qlI+/s1Hct25++FyFlzcFmCPc3JA3kOLSR6cELyTZaq+8LIs2GNFhtjoWhmN9vLwt3ex6M4Uj3303y+t60J3303y+t60JE0vFrR6DWjr1IBJK5tWw6wzJHhOdvZB4cvDP6FBVNG1FmqVOrR3YatBsvQNuSRGNpc0hoZuZcRx5v4gBWbvvpvl9b1oTvvpvl9b1oUGKfTOv6PFS1KV0koawvmZgHpBx3hw7fQtaXZyG3Xjr6lbmuQsc5xjeyNjXkjAyGNbnHiW93303y+t60J3303y+t60K2NCbZmvPBLHPbtSOkqNqmRzm7wa1xcHcvhZP6FsalpMmo6P3um1K2wuAD7EYjD3gcwRu7uD4+Cz999N8vretCd99N8vretCTNjHV02SDTpaUuoTztezcY8xxMMbcYw0MaB+hbEVGvFpzaAZvVxF0RafG3GDlY+++m+X1vWhO++m+X1vWhJmyNGvpuiR0bTbDrdmy6OLoYBMW4iZnOBgDPIcTk8FKrS776b5fW9aE776b5fW9aEspuotLvvpvl9b1oTvvpvl9b1oUG6i0u++m+X1vWhO++m+X1vWhBuotLvvpvl9b1oTvvpvl9b1oQbqLS776b5fW9aE776b5fW9aECh+6dR/tI/0o1uqP0qaOeXUJYZGyRusjDmnIP4KNSCAiIqCIiAiIgIiINPSSeqycT+6Z/8AVct3J7StHSf3NJ/aZ/8AVcsOqaq6nZgqVaj7dycOcyJrwwBo5uc48hxH0qCUye0pk9pVedtbRrxf/qMU9WdtgV5ISwyFriMg5aDkY8akRrOmm82kLcfWXYxGQRzGQM4wDjxc1USGT2lMntKhDtZoO8W98oiQCcBjjvYOCBw4n0DJWzLrumRUobrrbTWm/FyNY5wP0Dh86KksntKZPaVoTaxp8M8ED7TTLOA6NrGl5IPI8AcD0lR2h7UUdTY2KSeKO6S8dCN7Hgk8iRgnhyyiLBk9pTJ7So6LVIG6TFqFmVhicwOL4GPe057ABnHzKGq7Z6bJrF6u+24wxRxGNoqy7wJ3t7I3c45c0Fqye0pk9pVa2k2gm01jJKktUNdCZQJ687iezi0YHzr40jaB1jS7Np1wWbDK3T9F1R8TGcM43iBlFWjJ7SmT2lUujtdqM5sFlPT7rYYnSPFW1uloaSOOc5zhWjS7U12hDZnrdWfI3eEfSB+AeXEehKRuZPaUye0rxEV7k9pTJ7SvEQe5PaUye0rxEHuT2lMntK8RB7k9pTJ7SvEQe5PaUye0rxEHuT2lMntK8RB7k9pTJ7SvEQe5PaVpaST1V/E/uif/AFXrcWlpP7lf/aJ/9V6g3sntKZPaVEavqVmC7V0/TYIpbdgOfmZxDI2N5uOOJ5gYC0LevXtN1OpW1Cv0pkrvkfHRiLzlp5jJzjCos2T2lMntKgTtJSE0UvTyOrTQRyNAh+DvvLQ4nxceBHiWa1tFRrzy1wyxNOyURCKGPec927vEN48cAgnsRExk9pTJ7SoSXabTxWrywNsWHWN7chhi3pBu/CyOGMHmtfTtoz3graldr2ZWy77nyQQ+DG0OIy4Z4cAgseT2lMntK0NU1BtHSpbzAJN1gMTfjuPBo+ckLQ2k1q1oumVbTasc0skrGSx5Pgt3S5xb6QAcIqeye0pk9pVfu7Qui2h0zTasLJYbbS6WYuPgAtJZjtzun6FsS7RU4H2W2obdcwRGU9LFjfYDgubx480RMZPaUye0qMp61WtzwwNisxvnjdJH0se7vMGOPP0rTk2s09rYTFDdndNCZ2shg3iGA4JPHhjCCfye0pk9pUJPtPp0TYns6xOySEWC6CIuEcR5Od2D9PBZ3a9QbDcmD3vjqMY+RzW5Ba4ZaW9vBBKZPaUye0qGsa7CX2YKcViaWGNxfK2PMcTt3IDjnn8mVoadtXDa0venFivZ6k6wJX18MeGjwnMGeOD4uCKtGT2lMntKj7mosp6K/UH+GGQ9IBjBeccBj0nH0rU1u9qtHROvV46XSxQ9JYjm38ZxxDSPT2pOhGtJvJ7SmT2lV8bQGjExmrMEtkx9M8UInObFF8Z2TkLZ7/1++Fao2rccLXGGw2MGJ4xnOc5x8yUl80vk9pTJ7SoK5tBBFFdjey1TmggdM100AO80cC5oz4WDjhwU0w7zGnOcjKD7ye0rSqE98tQ4+OL/ALVuLSq/vlqHyxf9qK3sntKZPaVFbQX7VCCr1FkDprFlkA6fe3W7wPE44+JasWvSVJLkGuRxQzVo2S71clzZWOJaN0HjneGMekIJ/J7SmT2lVy3tLGHVHRl1ZvWhFbjtR7r427pdxHi5c1uz67DDp8d41Lz67wXFzIOLGD+M4Z4DxoiWye0pk9pUPQ11l7V7FCKnZ3IWMcLJaOjcHDI45z4+HBfbdUDX6hussWjWnEfRQwjeblrTgcePPOUErk9pTJ7Sq3JtLH1qtMwuFB1WeWZro/wjXRuaCMeIg5GFvXtoKFAF1l0oAriwSGZ8AkAfPkjgglsntKZPaVD6rqksWz9jUKsUkMjACxtiPB+EBnGeWCnuipdWMzRPKOlEMfRR56eTGSI/jYwePLgUExk9pTJ7Sq5LtJELlaSNzhS6tYknY6P8Ix0ZaCMeIjJ4KUGqVzOyBoldK+t1lrWs5s4fp4jgnff6Dfye0pk9pUI7aejHC99iK3A9kzYXQyQ/hA5wy3gDyKy6pq76enQTw1JHWbMjYoK8vgHfd8bngAAk/IglsntKZPaVXJddvaZLNDrFSJ7xWfZhdTJIkDMbzcO5EZCyx7T1up1p5qd1ks8XSmAQ7z2MGMvOD8Hjz/Qnff6Ceye0pk9pWhe1WpS0o6nK9zqm61wdG3eLg7GMD51F+7DTg97JK2oRuic1s2/Wx0O98Eu48Ac+lPQ9Vjye0pk9pUPNtHp8N11Z/TlrJGxPsCPMTJHYw0u7eI+lY4dqKE11tZsdsB1h1YTOhxH0oJG7vZ9CcROZPaUye0rxEV7k9pTJ7SvEQe5PaUye0rxEHuT2lMntK8RB7k9pTJ7SvEQe5PaUye0rxEGnQ/dWo/2kf6Ua3FpUP3TqP9pH+lGt1QERFQREQEREBERBpaT+5pP7TP8A6rlp6tRvjVKuqaU2CWaKN0MkE8hY17HEHg4A4IIHiK3NKIFaTJH7pn8f9K5bm834w+lQVWXRNVkD9QcKp1J9yOwYBK4RhjAQG7+7nODzx8y+ItmbDdZdYsRunry2+t8NQkYInc/xYG6/B8eQrbvN+MPpTeb8YfSrw776JOqt6doFiszRBIICaMsz5cHPww4DHD0hac+z+s97204J2iEusF0cVp0PF8hc0lzW5IAPFvD5VcN5vxh9KbzfjD6VJ1VWtH0nU9Gsxuihq2Y5a0EM7nTljoiwYO74J3gc8uCVtn7UNLS4T0G/VsySyEOPEODuXDnxCsu834w+lN5vxh9Ks6pGiJ02G3o+zlau2uLNuCIM6ON4Ac7+sccPT+haDNG1ChI3V67o7GqvcXW487rZ2HHgNPi3cDdJ7DnmrLvN+MPpTeb8YfSl62cqV7aTTn2qb54may+eaPcEFW7uNYSP4zd8Nx24yvqts6YNJMLbd51h9ToiyxckkjDi3HwScc1P7zfjD6U3m/GH0oqox6Fd0qnck6Nl2aeB8LYqUIjILsnJL34wCVZ9OifBQrRSDD2RNa4dhAWfeb8YfSm834w+lLR6i83m/GH0pvN+MPpRXqLzeb8YfSm834w+lB6i83m/GH0pvN+MPpQeovN5vxh9KbzfjD6UHqLzeb8YfSm834w+lB6i83m/GH0pvN+MPpQeovN5vxh9KbzfjD6UHqLzeb8YfSm834w+lB6tLSf3K/8AtE/+q9bm834w+laekuHVX8R+6J/H/SvUGtrGlWbVyrf062ytcrBzQZY+kZIx3NrgCD4hyIXsWm2n6hBfu2IHTR13wuEMRa05OcjLiQpTeb8YfSm834w+lUVOfQ4tL0yV1yWWzH3v6n0deu573O3nEEBuccSPkxzWXTNAuw6fptkWWR6tD0ksr5oy9j3yDww4Ag8OGMHxKz7w+MPpTeb8YfSlorjNnLdR9exp96Ftxhm6Z88JcyTpTvOw0OBGCBjj4vGtCzsTNY0+KnLfhmayF0ZM0BcGuLi7fYA4AHj48q5bzfjD6U3m/GH0oqOtaWbEenQvmHQ1Hte9u7+NLW4b4+HHj9C+9V0/vgaeXhra9gTOBbnfAa4Y/wAS3t5vxh9KbzfjD6UnVFZobJup9XPXy98Nl0geWcej3CxjBx/ig8/lWrBsVIx8733IOklqurukZA7ekJIO+8lxyeHiwFcN5vxh9KbzfjD6UVEX9Ktvt0rdC1DFNWhdC7poS9rmnHEAOGDwWDRtnX6aa5fbEpipGsT0eN4lxdvc/TyU9vN+MPpTeb8YfSnHvvqitQbM26ddsVLUImF9OOpYdJAXbwZkBzPCGD4R55Cx2dlbIhtVNPvxQU7MEUT2yQF8jejGAQd4DiO0K07zfjD6U3m/GH0paoOPRrtea6ytcrilc3nSRyQuMjXFu6S1wcBjkcEFY7Gzb5qdWuLTW9BRlqb3R8y8Ab3PxY5KwbzfjD6U3m/GH0oRojbWlGzWoVnzDoa0jHyt3fxu4OA58PCAPzLPrFI6jpdqkJBGZ4yzfIzu58eFt7zfjD6U3m/GH0pOqRpwQdzQ7Tp3zUbkULp6ra04lhL8tHjbgjB4nnkehY6Og3aV50kd2B0AhFeEOhd0kMYH8V29jJPHOFYN5vxh9KbzfjD6UFOj2JkBsufcriSem+q6RkDt55cQd95Ljk8PQrgxu6xrc5wAF7vN+MPpTeb8YfSlj1aVX98tQ+WL/tW5vN+MPpWlVcO+WocRzi8f/SorFr2nWNRgrCpPFDNXsMna6aMvad0HgQCD4+1R93ZfvnBcOp2my2rTY27zYsRxhjt5oDSTkZ55JyrFvN+MPpTeb8YfSqKo7YqtYpx1rUOnxxiyJpW1K7oxIA0gA5cTkZ5/oTVNk7ep1I69vUIZwyB0IM8DnAdjwA4Dfxwyc/IrXvN+MPpTeb8YfSgh9N0ixp+ounjsxPryQRxyRuiO/vMbugtdnAHoIKiI9Lm1p2pyRl0MD9Q6RsdqB7WTtETW+E3LXYzxHyK37zfjD6U3h8YfSnNOEKrU2OEFOOqbbdxkFmE7kW7+NdvcOPDHLC9l2Yv2w43tSrud1VldvRVi0ANcHZOXHicK07zfjD6U3m/GH0pfffzGlrmn99dJs0C8ME7Q0uIzgZB5fMoOfY6N9COi2aF1WtOJqcM0Jc2PwSCx3EZbxOORHarTvN+MPpTeb8YfSiq0zZRnQxR71Wu0V54ZGVICxhMuPCALjjl485Xz7nNSmLn2tViEnUuqMNeAswMg7xy4njjBxj5lZ95vxh9KbzfjD6U77/VO+/0VWhsgajnubPWj37UVgsggLWDcBGBlxPHPMlTet6adUqNjjmME8UrZoJg3e3Ht5EjxjiQR6Vv7zfjD6U3m/GH0pYgW6HctzzWNYuwzTOrPrQitCY2Rtf8ACOC4kk4Hj8S0bOyEttlOS3Jp1m1Wr9WPT1HOicwYwd3fyHcOecceStm834w+lN5vxh9Kd9/qqDubMUZqT4qsFerYe2Nrpo4+GGkHAGeXBfV7QXWu+uLIb18RAeBnc3MenjnCmt5vxh9KbzfjD6UtFem2cme6eu24wafZsizNGYiZN4EEhrs4AJb2E8eays0BzascPWW+BqJu53OYLy/d5+nGVObzfjD6U3m/GH0pGnffQ77/AFeovN5vxh9KbzfjD6UV6i83m/GH0pvN+MPpQeovN5vxh9KbzfjD6UHqLzeb8YfSm834w+lB6i83m/GH0pvN+MPpQeovN5vxh9KbzfjD6UGnQ/dOo/2kf6Ua3Vpafxs6jjykf6Ua3VAREVBERAREQEREEVp9ClPFLJNTrySGzPlz4mkn8K7xkLZ716d5vqeob7F5pP7mk/tM/wDquWSS7DHfhpOLunmY57BjhhuM8fnUHx3r07zfU9Q32J3r07zfU9Q32LE3V4ZHSCBjn9FK+KTJDd1zRk4B5/MmnaxW1HTxarvjL+i6R0HSt3meh3Z86DL3r07zfU9Q32J3r07zfU9Q32LLFaifX6Z0kbAAC/8ACAhhxnBPLxr2O1XlmfDHYhfKz4UbZAXN+UcwrSWw969O831PUN9id69O831PUN9i19S1OzWvQ06WnOuSyRukOJmxhoBA8fyppeqT27lmpc091OaBrXEGZsgcHcuIT1Vsd69O831PUN9id69O831PUN9iiau1ME9fTZC+qHWZSydonH4DDXHj2fB8a3dQ1qKvVglqsNk2PxZAIYGjm9zj8FoHFKGz3r07zfU9Q32J3r07zfU9Q32LU0/Xob9lgrMdJUlyI7LAcB45teObTjiO1b127DRZG6cu/CyNiYGjJLjySi3x3r07zfU9Q32J3r07zfU9Q32Ly3qlOna6vZl6NwgdOXOHghjTgkn517DqVSSGCV8rYOsDMTLBEb3f/iTlKDvXp3m+p6hvsTvXp3m+p6hvsWY2qzZ+gdYhE2N7ozIN7Hbjmvrp4cNPTR4c3ead8cR2j0INfvXp3m+p6hvsTvXp3m+p6hvsX13yobpd16rgO3SenbwPZz5r662wSWBKWRxwgEyOkbjBGePZ86DH3r07zfU9Q32J3r07zfU9Q32LJ16n0Bn63X6Ec5Olbuj584Xr7lSOOOSS1AxknwHOlaA/5DnilDF3r07zfU9Q32J3r07zfU9Q32LY6eDp2wGaITOGRHvjeI7cc1o09Yit6Z11jN1xa8shfI0Odukg8f8A34lBm716d5vqeob7E716d5vqeob7Fq67rHevT47DYy58hAaNxz2jhk53fQDxUBp22s9i2IrFMMZ0u54EMhcRgcR2c/GrEXNJelrT3r07zfU9Q32J3r07zfU9Q32LYknijmihfI0Sy56Nnjdjnhae0GoP0nSZ7rIw90e6A1xwDlwH/tRWTvXp3m+p6hvsTvXp3m+p6hvsVSftxba1w6nXyzpCXFxwQ0MPDj4979CudOY2acE5bumWNr8dmRlWtLS2HvXp3m+p6hvsTvXp3m+p6hvsW4iK0+9eneb6nqG+xammabQfWeX0arj08wyYWngJHADl2KXWlpP7lf8A2if/AFXqD3vXp3m+p6hvsTvXp3m+p6hvsWHVdWFCavWhrSW7dgno4YyG8BzcSeAAWjY2mZQuVodXhbQbNC6R2+/fc0g4x4I4jx5VEp3r07zfU9Q32J3r07zfU9Q32LAdZptsxtdbrdBLGx0bg47zi5xDfRg+L0rJb1nTafSizcjjMTmseDkkOIyBgDicceCUPvvXp3m+p6hvsTvXp3m+p6hvsWKzrml1qkNqa7EIZvxTgS7f+QDj7FqUdpaUml1bt6aOuLJduY3nNwHEA5xw5eNKEh3r07zfU9Q32J3r07zfU9Q32L71C7FQ0+e7Jl0cUZfhvN3YB8vAfOsNrUhVZRMsD965MyENBGWFwJ4/JhKH33r07zfU9Q32J3r07zfU9Q32LWuayyC3aq7rI312QvMkzsMIkcWgcOOeH6QsGmbS0rd2ejPNFDbZZfCyLJ8IDGOOMZPYlHBId69O831PUN9id69O831PUN9ixUdWrWGyNfZrmWMOe4RuJAYCRnj8nFBrmmOnghFxnSWADEC1wD88sHGOKDL3r07zfU9Q32J3r07zfU9Q32LcRBp969O831PUN9id69O831PUN9i3EQafevTvN9T1DfYnevTvN9T1DfYtxEGn3r07zfU9Q32J3r07zfU9Q32LcRBp969O831PUN9id69O831PUN9i3EQafevTvN9T1DfYtStptA6heaaNUtaY90GFuBlvHHBS60qv75ah8sX/AGqD3vXp3m+p6hvsTvXp3m+p6hvsWHW9VGlRQEV32JrEwhiia4N3nEE8XHgOAK8GqGN8AvMipF8UkkkcsmXtDccQRwI48T8ioz969O831PUN9id69O831PUN9iwRazVsvrdTsRPZNKYzvhzSSGk4aCOJ4LPY1SjWtx1J7DW2JPgxgEn58Dh86UWd69O831PUN9id69O831PUN9i+BrGnvty04rcT7UbSTEDx4cxnkStSntHSdp1CxqEsdaW5E14Z4RaCfTjA+dOI3u9eneb6nqG+xO9eneb6nqG+xa1XaHTbNm9XjnPSUnETZjdgYAJOccea+vdDpHVBbN+IQF/R7xBHh/FxjOfmQZ+9eneb6nqG+xO9eneb6nqG+xfDdUrWNKm1ChKyxHHG9wIyAS0E4PjHJYYdepNrUn3Z2V5rcbXNYQSMu8WcY59qUW2e9eneb6nqG+xO9eneb6nqG+xYe/2k9f6h16LrQf0Zj48HfFJxjPoWTvvp/XnUjaYLLQSYyCOAGTg4weHYg+u9eneb6nqG+xO9eneb6nqG+xYaWv6TfmdFTvwyvawvIBI8EcyCeYSnr+k3pHx1L0Ur2NLy1uc7o5nlxHpQZu9eneb6nqG+xO9eneb6nqG+xYG7QaQ6rJZ6/EIYnhkjnAt3XHkCCM8VsafqVPU4HzULDJ2MJa4tyN09hB4hB53r07zfU9Q32J3r07zfU9Q32LW0bWYtQqxvmMcVh7ZH9ECThjXluf0LJNrmlwRwSy3GNjsDMT8HdcOWc44fOlDL3r07zfU9Q32J3r07zfU9Q32I3VKL7ppMssdZBwYm5JBxnj2cCtxBp969O831PUN9id69O831PUN9i3EQafevTvN9T1DfYnevTvN9T1DfYtxEGn3r07zfU9Q32J3r07zfU9Q32LcRBp969O831PUN9id69O831PUN9i3EQafevTvN9T1DfYnevTvN9T1DfYtxEGn3r07zfU9Q32J3r07zfU9Q32LcRBoaXFHDLqEcMbI4xZGGsaAB+Cj8QW+tKh+6dR/tI/0o1uqAiIqCIiAiIgIiINLSf3NJ/aZ/9VyjdZ0mXUdf0+XftRV4oZQ+WtMYyCcYGRx44UlpP7mk/tM/+q5bqkCmVdDvV5mNEU8jGahPKJJpQ9xY6PAcSTk5PBaen6LdFWpBHoslOetSnjsTEsxO5zcNaCDl3HjxxhX9E5V3wo52oztMnZqenaXuBsN6CKa7HkZaYMcx/wBXgN//ABWehR1iTainet1HRMjdMJt2KJrACCG4cDvvzw+F4/ErVDRqQWprUNaFlifHSytYA5+OWT41sLV80rkq201SKxrlKS1o1nUoG13jdga07jt4c8uaP0r52cghoajqtiLSLenVuijIjkjBc4gHOA1zsq1opypXPqjGso6ObmhWoIatjfsSvqh2/wCA8A7rMuPEjmPGpHaN02qaPUsh9upV621roG1y7fj6TAc5m7vYxx3SPHxVwRBT9Jhlm2q6atqNx0Qrb029S6BshDgA0gsGeBPHmFN2qs9rXqj3xkVKkbpGuJGHSngOHoH+alUToiq7T7P2dY1urNE58ba9Zxjkz4BlDwWte3+MOC0NpoNd1mm6NumPhc6sA1rGQvIk47wL3HLRwGC3jx8SvKJHCl52qLtPuM1ybqVGdsdkO6zLYbGY8lmMxuyXg5wMYxzWm2hqtmrTrO0meHqumzV3OkczDnluAG4ceB7ThXpE5V33qkaKX7loulONLi3e8/Q/Bb+O48Pl5cf0rE7RdQMb3z03SsD6b5IC5uZwxmHNHHBIPiPA4V5WG1Vr3IHQW4Y5oXfCjkaHNPzJff52V338lHostyM1humaZ0MUmpASxCOOR8TeibxDXHc3s4yM8Mr5h0jUqumU3DT7cmpRPl6PwIXxBrn5Ae0kAZ7WjI8SvNOpWowNgpV4oIW8o4mhrR8wWdOAo40G+7aF01zre7JbZOyWtFC5jAAPBL3eGBzGBla9DQNVq0tRZYqusvu1J44SS3erHwsMHH4Lsg57ea6AicqXnar7U1r79AoV6UbzP0sTXtbCJcAA5y0kAj5Sq7Wp6rX1eg10b+rxPYZpuobrmneJLSQSccgN3IxzIXSkVvW/W0rSlZ2r0qO2/pjDLbuSt6CozGGVs/CfkcuHjPyLPqulQ1Nnn1aVbO9LCXtaC7fIe3JI+QKfRRXN36JqNWxZs26zjQ3ZOhjaJJC1zgd4lgccbxxjny5BX7S2Oj0ymx7S1zYGAg8wd0LaROVJPGxERFFpaT+5X/2if/Vet1aWk/uV/wDaJ/8AVeoNLWaN/vnT1TSmwSzQMfFJBM8sEjHY5OAOCCB4kbRuWtXrajbrwQllWSJ0bZek3XOPiO6MjCmkVFIl0QadpUjtXs1q9dmmtr9IZPgyte5zSM4zxxjx5WfTNJ1Lq2m6wYoZdR35LFiCV5YHGRoAw7BwWgNHLllW9zWuGHNBHYRlepaKlX0LUtOlq26sNWzMDY6WB8pjYzpXb3gndPLGOXHJWnPs3rztFi05s0YZ0D2lkNl0TWvc4nJw3L24PLgryiKiL2m2LVXTahLOgiex1nwvhBg4AdvhYPzJtHpHfiOjC+OOSGK2yWZjyRlgBBxjx8QpdE/+pwVKxsoYZtQGlw14ILDa263fPwmPLnE8/ERhed49VdNLWdBUFSXU+udZEp32tBBxu7vPhzyrciR33+RMWoWp6bJAKGnMswN1KxPLHJEx+XGtI7LjjmAAOfLJUhqeg6ta1GHclHU4LUUkTRZLGNjYR4JjAwXcDxJVs3W729uje7ccV6kaUTqIiIoiIgIiICIiAiIgLSq/vlqHyxf9q3VpVf3y1D5Yv+1QfGtwzWKfRRafWvhzsPhsS9GMdoODxUHBs9ea2t1psFqOOCzGa8kpwGyFpZHvEcQAMZ/QrYioqunaNqzbFKS25jYK1oyRwusGZ0UfRluA8tGeJ5eILa1jTtQl1eG1pkMcD/AElsWS0uYDxa6Pdw8dnEKwIlpSn6bsvYqag0ztknhilllhmN5wa1zs/wD7rGPHzytW7s1rs+jxaaJ2dGypHE1rLTo2NePhbwDfDB4Y5YV6RI0VW36frUL9XZSMLG25WzRT9NhwO61rm43eHBpw7j8i0tO2a1COwJrRY4HUI7JEtgzODWtxxcRxKuKJE0iFq6XPDU1mI9GHXJZXxYPDDm4GeHBQmqbO65bpR0mzt6FkMLGtbaMbGFuC7eaG+HkjhkjCuqJGn0+i9/qpFehe1KfWKcUNZtV+rB8lkyeGzcEZwG44nhwORjK2JdC1qzrMNq1OHsillcCbJ3C1zXBobHjDSMjJycq3AAcgBlepyiDqqkmzc503Tq73QxCtTmhme0/BL24yOHEdqjaEl3UNWEenP09s1XS3QNmqzCZgdvDG8QMNJwfB44V9Xy1jWZ3GtbnngYS9b75+6cu++SmQ7M6m+WzJZLXdNPUk3Z7RmdiJ5LsuLR4uQwrFp9CWtqeq2XhgjtvjdHunjwbg5Umid9/oKjW0TV9P6tJWiqzyCvNBI18xYG77y4OB3Tnny4LVvbOa9Po0OmtnZuNqCItjsuia2TjkuAGXg9nBXhE77/VUTommy0bepTTCP/5MrHNLTkkCNrePzgqWREQRERRERAREQEREBERAREQaVD906j/aR/pRrdWlQ/dOo/2kf6Ua3VAREVBERAREQEREGmdMq7znDp27zi4hlmRoyTk8A7A4led7K/x7X2yX7y2HWa7XFrrEIIOCDIAQvOt1vKYPWN9qgwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvJ3sr/HtfbJfvLP1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvJ3sr/HtfbJfvLP1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvJ3sr/HtfbJfvLP1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8vGaTUYMMNloyTgW5RxJyT8LtWx1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvJ3sr/HtfbJfvLP1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvJ3sr/HtfbJfvLP1ut5TB6xvtTrdbymD1jfagwd7K/x7X2yX7yd7K/x7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8AHtfbJfvJ3sr/AB7X2yX7yz9breUwesb7U63W8pg9Y32oMHeyv8e19sl+8neyv8e19sl+8s/W63lMHrG+1Ot1vKYPWN9qDB3sr/HtfbJfvLwaTUDnOBshzsbxFuXJxyz4S2Ot1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Bg72V/j2vtkv3k72V/j2vtkv3ln63W8pg9Y32p1ut5TB6xvtQYO9lf49r7ZL95O9lf49r7ZL95Z+t1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Bg72V/j2vtkv3k72V/j2vtkv3ln63W8pg9Y32p1ut5TB6xvtQYO9lf49r7ZL95O9lf49r7ZL95Z+t1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Bg72V/j2vtkv3k72V/j2vtkv3ln63W8pg9Y32p1ut5TB6xvtQYO9lf49r7ZL95O9lf49r7ZL95Z+t1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Bg72V/j2vtkv3k72V/j2vtkv3ln63W8pg9Y32p1ut5TB6xvtQYO9lf49r7ZL95O9lf49r7ZL95Z+t1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Bg72V/j2vtkv3k72V/j2vtkv3ln63W8pg9Y32p1ut5TB6xvtQYO9lf49r7ZL95O9lf49r7ZL95Z+t1vKYPWN9qdbreUwesb7UGDvZX+Pa+2S/eTvZX+Pa+2S/eWfrdbymD1jfanW63lMHrG+1Aq1YqrXthDvDdvOL3ueScAc3EnkAsy+Y5GSt3o3teM4y1wIX0qCIiAiIgIiICIiCOl0etLK+Rzpt57i44cMcfmXz3jqfHn+uPYt3rdbrPVusQ9YxnoukG/j5OazKCM7x1Pjz/XHsTvHU+PP9cexST3NY0ue4Na0ZJJwAEaQ5oc0ggjII8aUI3vHU+PP9cexO8dT48/1x7FJolCM7x1Pjz/XHsTvHU+PP9cexSaJQjO8dT48/wBcexO8dT48/wBcexSIexz3Ma5pc3G80HiPlXw+xBHv9JNG3cAL954G6Dyz2JQ0e8dT48/1x7E7x1Pjz/XHsUmiUIzvHU+PP9cexO8dT48/1x7FI77C8sDm74GS3PEDtwgewvcwPaXtwXNB4jPLIQR3eOp8ef649id46nx5/rj2KTXzJIyKN0kjg1jRlzj4ggju8dT48/1x7E7x1Pjz/XHsWy3UabqRudYYK45vdluPlB4hfEOq6fMY2stwh8nwI3u3Hu7MNODx+TilDD3jqfHn+uPYneOp8ef649i3etV+sdX6xF0+M9Fvjex8nNYrGp0K0/QWbkEMu7vbskgbw+dNBr946nx5/rj2J3jqfHn+uPYts3agqm0bUPVxzl6Qbv08lhi1fT53Rtr245nSfBbFl5+cDkPlShi7x1Pjz/XHsTvHU+PP9cexZTrGmNkkjfqFVj43Fj2vla0g9nErdaQ5oc0ggjII8aCN7x1Pjz/XHsTvHU+PP9cexbk9uvXljinmYySXO41x4uxzXxX1CrYglmilPRxfDc5jm7vDPjA8SaDW7x1Pjz/XHsTvHU+PP9cexbfXauHF08bd1gkdvnd3WnkTnkFgi1rTZmNfDcjla7jmPLsfLjlzHPCUMfeOp8ef649id46nx5/rj2LZuajSo/uy3BAcbwEkgBI9A5lfVS9Uu56pahnIAJEcgcRntA5INTvHU+PP9cexO8dT48/1x7FuG3AK0lgyfgY97fdg8N3n/ktY6zSHFzrDR43OqSgD5SW4CD47x1Pjz/XHsTvHU+PP9cexSa8cQ1pc4gADJJ8SCN7x1Pjz/XHsTvHU+PP9cexSTHNe0OY4OaRkEHIK9ShGd46nx5/rj2J3jqfHn+uPYpJxDQS4gAcST4l8mSMRdKXtEeN7fzwx25QR/eOp8ef649id46nx5/rj2KSBBAIOQeIIXqUIzvHU+PP9cexO8dT48/1x7FJr5e9jMb7mt3jgZOMnsShHd46nx5/rj2J3jqfHn+uPYpNfMb2SMD43texwyHNOQUoR3eOp8ef649id46nx5/rj2KTRKEZ3jqfHn+uPYneOp8ef649ik14SBzIGeHFKEb3jqfHn+uPYneOp8ef649ik14SBjJAzyShG946nx5/rj2J3jqfHn+uPYpEPY57mNe0vbjeaDxGeWV9JQjO8dT48/wBcexO8dT48/wBcexSLJGSAmN7XgEglpzxHML6ShGd46nx5/rj2J3jqfHn+uPYpHfZ0nR77d/G9u5447cL5msQwDM80cQ4nL3BvLnzQaHeOp8ef649id46nx5/rj2LaN+kIGzm5XELzhsnSt3XHsBzhffW63WOrdZh6fGei6Qb+Pk5pQ0u8dT48/wBcexO8dT48/wBcexbrLNd7pGsnic6L8YA8Es+XsX0yeF7wxksbnlu+GtcCS3tx2elBod46nx5/rj2J3jqfHn+uPYt5tiF0b5GzRmNhIe8PGG455PiwsgIIBByD40oRveOp8ef649id46nx5/rj2KTRKEZ3jqfHn+uPYneOp8ef649ik0ShGd46nx5/rj2J3jqfHn+uPYpNeOcGtLnEBoGSSeAQRveOp8ef649id46nx5/rj2LfgnhsxiSvLHLGeT43BwPzhZEoRneOp8ef649id46nx5/rj2LdfbrRgF9iFuX7g3ngeF8X5fQsj5GRgGR7WgkAFxxxPIII7vHU+PP9cexO8dT48/1x7FJr5e9sbHPkcGsaMlzjgAII7vHU+PP9cexO8dT48/1x7FJAggEHIPIheb7OkMe+3fA3i3PHHbhKEd3jqfHn+uPYneOp8ef649ik0ShGd46nx5/rj2J3jqfHn+uPYpNEoRneOp8ef649id46nx5/rj2KTXhIAyeACCN7x1Pjz/XHsTvHU+PP9cexSLHtkYHxua5rhkOacgr0kAgEjjyShG946nx5/rj2J3jqfHn+uPYpNEoRneOp8ef649id46nx5/rj2KTRKGCnVjpxGOIuLS7e8I5P/wDXBZ0RUEREBERAREQEREFfsixFqM7NNbZJnc4zB9dzWNO5gOZJgDPAcMn5lgL79vo2MbqEbRFA2Rxa9h3t7w+fHlzKswIOcEHHPB5L1SNCVXmqXmQyhhvSbzp4918j3jc3fB4E9vI81iczUWUi2j15kIbEJOmZK94PHf3W5DscvgkePCtq8BBzgg44HB5JQgdMqWnWq3WbV2WGODeDnCSEOdvnAc0nJIHiJOfGvNRg1Av1OetJaEjQxtdoc4swQN4taCA48/n5YU+CDyIPi4FeoKrHHdjirnrF+2elJERgsQcMjm4kkY/6yQVkZSuvdG6SXUAXicyATSAAj4HI8PRjn6VZkJwMnklCE07rRstdcFviIt3AcG724d7e8WM/pwte9VtDXpLoifNVjERdCGE758Lwm9pbkHH/ALwrECCMg5HaEBBJAIyOYzyV5pypWpJNRLGwMbe6Vjpy9+48DBB3MO5HmML6ey7VjdEG3ZYpI4t95fK9zDjwiMHe+YEKyLwEEkAgkcxnkpSqpB31dXaZxeDOjjEuA8P3d929jx72N3lxws0lWbprVqmL7d2ODoA90oLsE53g7i7hz3sqygg5wQccDgoHA8iD8hVFcimtVrZsTi9mN8psh290Rj47m5nwc/B5ceeVI65VdboF7X7nRtMhY8Ow7Azg7rmnPzqSBB4tIPyFeqVpRztUW1LXVbgY2Z75a7XdIx00Y3iPG5zzvYHYfQvjS45a4grzNmkkMlZwkDZHtwO1xyG/JlXFebwyASMnkM81eaK9bp2DqUcVUydG642xIXVjgYxn8JnGOGMYz8y1tbgvNtSyRQ3WQyTREGN0B3nA8/CJI8WByVrXhIHMgZ4cSpSofU22Jdn52Ojs9NjgJMF7j4s9E4AfSFB6DDdiMMgnni33sjlazB6Q7rnHi8uPZxBHzK6ogqDINRh1CqzotRYB0xjYx1Y4bkY4nOT25KsJqWJfD743Id4Z6MNhO76PgH/MreXy97GDL3NaO1xwqKrr1edtyNr7j3sDAHSyBoLcnx7uAR82fStN1TvpRu9a6tEWbvE9JH4IGA4NL8HPIOOPnV33gCBvDJ4gZ4lN4E4yCRxxlSi9VM0XRYIWusRR9FG2JzXPEr2tAweLTvEfKMuHjyDwWrptSZjqE0745I3yM3ukhcRjhkBzm4xw8R8XBX7n6V4XAAlxAHaSrztOSs7Y7jjE3qzpntaX/g4Y3v4f1ncvlaQtCm2OWtDD3vL39Ya4x2Y42vflruDsE8M+PdA7Arq5wY0lzg1o5knACMe2Ru8x4c3tachSIWVJuaezS29A6On0vQzSmSFga8AtOQRz3QeRWF08G7M4z13xPDhXa2VoeCTzc3ePaQMcePEK+8xj9C8c4Bp3nADx5PBUalqTUmzEVKtOSLHB0tlzHZ+QRn/NfOb0tOy23XgjcY3BggmdJvcD2sb/AO1ukgDJOAgIIyDkKTFxRGisUO+VatX63Ha34pmGQRNe5pi3SAA0DxHGRzzxXrItQsh75DfYBDO9jd97DvdJ4GcejkOxWYEHOCDjgcHkvUnUjRV5pdTkuRlsVuN2N14a2Qtc3c+FnO6DvHGAM8EMdqStYjttvusOrNbAGiQs+Bxzjwd7PxuKtCIQrUkNytiFvX3UwYjJuOke/G6d7dPwueMhvJZw+8NFdC1tzpiS5ji13SCLf5E89/d+dTyxzxxzxOhlzuvGCA8tJ+Qg5+hUViN8zpJmtdqbqTLW64NMpmaOjBA+PjeP/wDQW3JYtx6fRjnM7JxKzfc4EbwJOAT4zjGVNVasNSMsrs3QTvHLi4k9pJ4lJ6sNh8b5mbzojlnhHAPbjOD86grFF92SoHVjfkM0BZK6bfI3y7Ac3e4cBnlwWS7FqlKy9lFtl9aqGzMazJEgwGmMdv8AGOPkVlhjirxsgiAYxo8FufEsiSKnCLrbMkImvyW4jX3TvvMYyAX738Xt5/MpK2bTrtc3op2V913g0ZJXjfyN3eLQDjGeYwpZkMccskrGYfLgvOeeBgLIqKtjUi2bo++AsdHKJi7f3M58Do88M/1fnX1apWBIxj+vyV45YZCRJI53wSHYIOeeOA5Kzpy5oKg6LV3uvOdautm3ZA2FleUAjeG6Wv3i3IHYAeeVt2akzLrA8XpKsFprmlskrnYLDniDkjOPkVjBBGQQQfGF6oK+0Wq8sd18VnE8kplZGxziOGGAtHyfNlaET7z5dxztR622KExtDn7rXE+Fvjly+MresbYY2TPmawCSQAOdnmBySBWHxXY2Pa+O+1jjOYhWDwelLyWl274sYxnwVkdJqztRixFYZIMsfhrzGR0fwsk7g8LxAZ9Ks68BBJAIyOYzyStKFSjr2A6SQO1NjjVY175I5nkybw3gMeEAf+nh2LdgfO2M3LNCyeq1w2ODD5XPcTxIJG8fF6VYMjOMjPZlAQeRB+Qqirxx/AtPqWZd9s4lYKkjcSPxyaQDjhjPJZIzI6WnSnrWWOrMYelFZ7hJLu4HhgYDRnicqyopQq1RmodRbp7Y7BjfGyOR0kG50byfCwcDIxk54/LxUsykyLXOkjrhsTqu454ZwJzwBPyKTRUQEdORtSSjHXdHFNedkBmGtjzn6DjHzrDI65FPdEUVywx3DpD07OjG8AQGcjgEkFmCQPnVkJDRlxAHaSvVBVasOoztxM7UGsZHOY/CkjJO8NzPHJOM4BJSWS7HNBJZdebO+aENDS9sRaWjIP8AFznOc8ValquoVn2hafG50oIIzI4tBHj3c4z6cIIfTJdUN6dzYJcOjB6Oy6VkbX7x4Bzt7PD4oAXjadyW0x00l5ofblEgbPI1ojwd3GCMDOMEYViBBJAIJHMZ5ISACSQAOZKCqyy6r0VMdFcbMxkfhBsh3zveFvYIaMAfxs5yvKkc15jmmS+WPM7bDn77mYDju7oPAngODVbFjghjrx9HCwMYCTgHxk5P6Sggq5tV6uozzdJmdh6JzIHRbu6w+EWkkt+dasAuvrB0DtRNZzITMXmTpCcnf3M8eWPg/MrTIxssbo5BvMeC1w7QUjY2NjWMGGtGAOwKitaZp7+v1pXR3BGyxYe10rng4ON0uyeOfTzX3qkFmW+4ubde5tmF0LY97oujGM5x4Oc558eSsiKdDqqb3apM+1uMvRB8fFoEvgO3x8Fzjx8H4oAUjLXsDTtYrAWHt3XCDfLnucCzxE5J4qbRK0ovW1bljt1GyQRsuSV3Niy8vle5hw7eI3TvHk0YBHNYIe+LYBLNXtOkdWbG9xa8OaOkPHwfCJDcHAOfSrUCDnBBxwOCvVRUo4dTnru6R2oNLIJDFh0jCXb43cjOSceI5WzK27XjmhDLskLnR/hN6V7mZblxG6d48fECAFZEUFVgi1SSq6eY3hPHBEY27z25fvHey3PE45g5UjrXTi1VdALMpHOGPpGtdxHEvbwBHY7gVMoqKnK/VJZbfRx3Yt+J+WgS4a7fGN1xOM4yfBAC2XVLkM8ron3ntFkNYHyve3oy054E8RnxnkrESAMk4HaV6DkZHJStBUqkV6GixtZmoM3IWmZsm/neDwSGA/8ATng3gth7Z7OoR2pIr/QR3CWDEjCGmIAHdHHG96O3KsZc0HBc0HsyvpUVJp1SczhrL0QkYwuaBKNx2+MhrnHjwzxbgKe0tk0TrcUhmMbJvwJlc5xLcDxniRnK30QEREBERAREQEREBERAREQVeV9+HU9SETZo4ZHPML42/Dl6NuM8OXDh6V9PvW7krW1prLYj1drntjLcEk7+Mj6VZuKZPapBKq3r1+Cu6Jr7Qkje/o5cEmTBGGnA4/oCyusWBOetS2K9V0zy+SFhDs4bujgCcc1ZcntTJ7VYFYgbdql0tV87jLbnHROHgYw8tOMdoHH0rY0e7L0hMk1qeF0TA500ZBbMTgtHDl+gdqn0ye1SNCVRkvagyQNjs2nWXMlMsLmcGEHhu8PEOzKkKtx7al3M1iaEgivLMw7xO5k54cge0KUg0+GCwbAdM+TiAZZS/dB5hueSzWYW2YJIZHPDJBuuLHFpx8oStC9VXgu2nT7sdqwZWOriOFrfAc0taX54dhJ5ry7JqEccdiGQ1W3ZXvklLHktwAI2ndBI4DKs1apDVLzA0t393e4nxAAfoCz5ParKQrnS6hG988lmd/RSwt3GMIY5pA3jjGfYviV9+rC23C2UvvPc1zA3O4XHDHHswFZsoiqvJNbr7rXT2CRZeDFG0tdKN4cd4Nx9PNeRSz17bbU5tANZZDI2tO69wk4AgDxhWnJ7Uye1ShUrjrem13MdZsQuZCx8fRN8GSRziZC447VmuSanHUnsMszjetGM7zTuxR9oAGfnU5a0+G3IHzumLQADGJSGOwc8W8itvJQVJ9jV+lpRHUWtYWNIn6GTErt7iDw7O3CNdbr13CGW06dnWi7faXFjubccPnVtye1MntQhW533oHuhdZtmA9C6SbGXsB3t7dwPQPkyvmhLNfbGJJpXsrvlk6aRhzwOGcMcSOfzKw2YG2YujdJKwZzvRSFjvpCVa8dWERQghgJPE5JJOSSfGUFXfqFtunuaJLZfvOIs5cQ4huQAN3PE+Ij51sQTai8my+ayHCeBgi3cMLXNbvZGO0n5FZcntTKoqcWo3IpWl81uaY1pXz1y3AY8FuN3h4snllfMcr591+o9LYqRSyMa58TnZywbpwRk8c4OFZK9CGCwZw6Z8mCA6WUv3QTkgZ5DgPoW1k9qlCAp1HR29Imlif0wrvbI45OBjgD2LFdM0l23fpyWGbsERYGtIDzvHIII48PErImSqKxA2z1joG2rrDJek6XGfBZuuLcHGADwWGXr7qDGzSWZ+mgc57ZG5w5r2gYGOHDKtuUyoIrXndb0S4IGF7s7oa5h4kOHi8YUXfgv6ZXb0E0UDbMpdK6CN+5F4PAAAEjJ9CtKckoVaKWzVN2SeezNM+OLBYHBmCGgvAxwwc+n0LYisW5tnbL3mSSVsrmxucw7zmh3A4I48PQrDk9qZVFbkk1Bu/KZrL+kmnj6Nzcta0A7uBj9Kz6lPPFpNJzJpY5Cwb0cYLXyHdHAEA7p+VTqZKnI5qk2fU4J9QdDDKxrukdXG7nfkx/H+bl28Vkov1Gdldr9RlkjlsEOdExzXMb0ZOCXDtAVpymT2oKvFa1CtWjklktzmWu4vyMbjg8AEYHDgSVnhkt29nLwfJO6QOe2N4Ba9zRjBGRntVhyUQVQWdQdqUEUV18ddrWdGJY3kzN3fCzgYzntwvvpNRhp0pWzTT3Ja80m7KBwfuDAAxw+RWjJ7VgfVifbZadvmWNpa3LjujPM45Z9KEK3Rk1GwIGv1GZ8ckp3nRMe1zAIycEuHbhZIbWoVqzZJX25zJVLn7wwWO3gMjhw4ccKz5PamVRUa3XbkzJHz2QYWTiOZrSHOAxu8SP/AOKz98bz71Nv4dji5jZGFrt17S3JdjGBx4c1Z8lMntUEForrolp9ZnsSieq58olHBrwW4xw4cCeCwS37gf0DXz9O2ebeAjOAzdJZxxjHJWRMntQVOwLojrtmtXXR7sM0j+O80n4XIcvQtmS7ZL+q787nmzIHDoz+K3HFuTjGOSseUye1Ji4ojRAbOSW+90kdtskc8cTdyPHghm74JHp7fStRh1NtYSm5dc8UmTbpHOTPEYxy9CtSZVnjaclUNrVn3Lpda6MsbJu1xE8nGPBION39KzN74QyPd1u5II3QbrX8Q7exv54ceZ+RWXJ7USFVc6hqBgjihdO60yCfpQYzweCN3xYJxnCxNmkgkuvhmuSRyuiaLL2uBaA1xPJuSM8OXjVtye1MntUoVKE35WuvGSyywyo04a3G+4PPMY48PEvqlZu1TdMsM4jy90DYwQHEkbxPDgRzHoVrymUFWozX7kzIXWrTYQ+X8I0FpcAGlvEjtJW++S5PpelnpJopZnxidzBh2C058XBTWSiorDJdVgg6SOaxPK5s4DZRkDdJDDy54HzrHRfqVgQNfqMz45HuLnRMc1zcNzglw7Va0ye1ShUbJvu00tnltS9LXjkdvMyWOEgzgY4cOOFks3rccErIprbod9xgsuDt44aPBIAycuJxwHJWrJTJ7UkVyK9YDpJbb7fTtha6GtG0hsngAknhzznmfEsuhahIZJIbUssgfKGwOc13HwcniQDgKeye1DxIJ4kciVeaK1O6aLW7boJLDZXzQ7kbWno5G4Adk4xwGfGte5bt2KDqrjPJKK1gTtMZ4uGN0Zxx8eMK25KZPapWlLetqpPfvso7kpsxWg55eWA7rSAN1rcDiCCPoOVsRzai5xsumsAiWBoh3fAw5o3uGO0n5FY8ntRVFd1a1YZqs8UNqw17I43QxRty1zieOeHYtR1rV3T6g51oxyRxy7tdsbyRj4Jacbv6eKtDII2WJLDQRJI0Ncc8wOSy5PapSq5PJdgkdC6zb6vvQuknxl7WkO3sEDtDfkytPr9s0ukku22xtbP0crWcXvD8NDuHZ8itNqBtmLo3SSsGQd6KQsd9IWs/SaroWQ5nbE0EFjJnAPycne+Nk9qSIOXUr7p4uidYa7owHN3SQ78Hnf5YHH0pabd6s1ktm65hjgme8fCad/wsYHZ4lamgNaGt4NAwAPEF7lXmiBksTw6Lq0zHyNfG6UxPLcHAHA8uK0bNzUGQSdTszvrGSMGxMx28zIO9jAzjO74uGVZ7MEdqvJBMCY5GlrgDjgVlHAADxKKqsctqtJ1iexZsyGmNzog5rXneOTgjgQMc1tU7V1+iai8Syvkjc4QSFh3iMcCMjJ+hWDJ7UyqKvcdqcF+rWZfkji3GOEkzHOMrifCB3Rj0YOEZYuyCaOOzakJniHTsBDQ0vw4BpHgnHPmFaMlMntQVhztQiY4mxamBlmi3ZBkbgaS08uefH41JwyyHS53VZnS2WRDwCPxb90cAP/SlMr5YxjN7caG7x3jgcz2qcqOaq1umN8yRS2Zw59cOfNGc/wAbeHEcgfoVsTJ7UVQRERRERAREQEREBERAREQEREFXuX30pr7WTGBz7RIkLmhoxG04Jc13E+IAZK+a+s25ZWuNwdLmDdpiNv4QOaC7xb30HgrUsMNZkM08rC7encHPyeGQMcFIJVl2t25H2m1rPDcDmh2450J3w3BAaAOHiJK2Zr1uGw6tNfMULJnNdbcxgPwQQ08N3iSfF4lY8rBbrusMa1lmeuQfhQluT6DvApyFZGvWehoHrH4Z7Yi9rt1om33YJa3dJOB2EAKQ0q3cfYqmxZdK2z02WFjQGbrjjGBnl2kqYrQR1a8cEIIjjaGtBOeCyqoqN25ahv8ASQN+BYla57WDMbN1uXY/jELbOrSueKzLYM7rTmNADd8x7pLTjHyccKxopWlLeqvbPTvklrMdZNg9TBe9wbvB29xaSAOXYtSfXbRmuCtPjEErmxv3XOhc1wAyA0Yzx4En5lbEyqK1b1OzUv16nXHSPD2NkbKGNMoceJDQ3OB25HzrFSuWNPpQufPLLFJHK7cDG/gyHcCDj08c5VqRQVajqN69MyBl/DN+UGaIMeXhoaRx3APGeQW3Z1KfvNptl1kVnWHxtllDW8AQc8wQFPLDYrMsGEyF2YpBI3B8Yzz+lX+BV7Gr6nivHHbqxMeZNy1YeI2zYdhv8RwOR4hjPiK2Yb0tS1KbN/weu7srJCwNjYWjHHAIBPjVlyiCpTa1bNR8xviuBC98LujZ+GcHEBvEeIAcBx4rNNrU/fBsUVpkQO8x7Jy3DMRk7+A3Ibkcy75lOXqIu+DJZsMiLd18UZaGyD05BP0ELaaN1oA4AcAoIOpqFl+h27EUj554t7dedx7XHAOWlgAc35s9qjmaga8157dRdN0pia23+Da1vA8zulv6FbkykirR6nqE9XrItFgjqslLGxtw9xdg5yM4x2YW9rV6SCzVj6+KUckMjy/dacuG7geED2lTawvrMfbisku6SNjmNweGDjP+QSRXWa3afdqRuf0cjtxktd27nJZvFwbu72M4GS7HiwvinrVjqgmfddZD6wdK5rWN6u8kAccYA4n4WeStThvNLTyIwsdWBlWtFXiLiyJoa3ePHAVFaralqFtpDL2Gxsmd0kbGO6Td5cS3GPkAW/esSvi0iw60+sx8gMrm7oBy04ByDzPD51NogqR1y3K6yK1ngYg9ocGOdCekDcEBowcHkSStqxetxTSVZr5iiZOWOtuYwHHR7wB4bvE8OSseUUrQU6vq09WnQhjnLXgN3mv3QJt555DdLj8xGFbopY52dJC8PYSQHDkvvKKgiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIg//Z";
function openImgModal(title, src){
  document.getElementById("img-title").textContent = title;
  document.getElementById("img-view").src = src;
  document.getElementById("img-bg")?.classList.add("open");
}
function applyFuri(){ document.body.classList.toggle("no-furi", st.furi === false); }

function renderConflicts(){
  const el = document.getElementById("conflict-card");
  if (!el) return;
  const issues = [];
  DAYS.forEach(day=>{
    const slots = day.slots.map(sl=>{
      const m = String(sl.t).match(/(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})/);
      return m ? { n:sl.n, a:+m[1]*60+ +m[2], b:+m[3]*60+ +m[4] } : null;
    }).filter(Boolean).sort((x,y)=>x.a-y.a);
    for (let i=1;i<slots.length;i++){
      if (slots[i].a < slots[i-1].b) issues.push(`Hari ${day.d}: slot bertabrakan — "${slots[i-1].n}" vs "${slots[i].n}".`);
      else if (slots[i].a - slots[i-1].b > 0 && slots[i].a - slots[i-1].b < 15)
        issues.push(`Hari ${day.d}: jeda hanya ${slots[i].a-slots[i-1].b} menit sebelum "${slots[i].n}".`);
    }
    const spent = st.exps.filter(e=>e.dayIdx===day.d-1).reduce((a,e)=>a+e.amt,0);
    const alloc = day.tr + day.fd + day.at;
    if (spent > alloc) issues.push(`Hari ${day.d}: pengeluaran ¥${spent.toLocaleString("id-ID")} melewati alokasi ¥${alloc.toLocaleString("id-ID")}.`);
  });
  el.innerHTML = `
    <div class="card-hd"><span class="card-lbl">点検 · Pemeriksa Konflik Jadwal &amp; Anggaran</span>
      <span class="tag ${issues.length?'tag-red':'tag-ok'}">${issues.length?issues.length+' peringatan':'Aman'}</span></div>
    ${issues.length ? `<ul style="margin-left:18px;font-size:12.5px;line-height:1.65;">${issues.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`
      : `<div style="font-size:12.5px;color:var(--sumi);">Tidak ada slot bertabrakan dan belum ada hari yang melewati alokasi. Tetap cek kereta terakhir di halaman Peta.</div>`}
    <div class="row" style="margin-top:9px;">
      <button type="button" class="btn btn-sm" data-act="furi-toggle">ふりがな Furigana: ${st.furi===false?'Mati':'Hidup'}</button>
      <button type="button" class="btn btn-sm btn-hanko" data-act="open-sanga-id">Peta Kaisar Bahasa Indonesia</button>
    </div>`;
}

const PREP_ITEMS = [
  ["visitjapan","Visit Japan Web: isi imigrasi + bea cukai, simpan QR offline (screenshot)."],
  ["passport","Paspor: masa berlaku aman, foto halaman identitas tersimpan terpisah."],
  ["insurance","Asuransi perjalanan aktif 27 Des–5 Jan, nomor polis tersimpan."],
  ["esim","eSIM Jepang: beli, jangan aktifkan sebelum mendarat; unduh paket bahasa Jepang offline."],
  ["suica","Welcome Suica: beli fisik di Narita T2/3, isi awal ¥3.000, cek sisa di mesin/aplikasi."],
  ["yen","Tukar yen: siapkan kebutuhan ¥64,650 bertahap, jangan tukar semua saat kurs buruk."],
  ["bus","Bus Daeso–Incheon 27 Des 07.00 sudah dipesan."],
  ["power","Powerbank + kabel, adaptor colokan Jepang tipe A."],
  ["meds","Obat pribadi + salinan resep bila ada."]
];
function renderPrep(){
  const el = document.getElementById("prep-card");
  if (!el) return;
  if (!st.prep) st.prep = {};
  const done = PREP_ITEMS.filter(([id])=>st.prep[id]).length;
  el.innerHTML = `
    <div class="card-hd"><span class="card-lbl">出発準備 · Checklist Persiapan Berangkat</span>
      <span class="tag tag-gold">${done}/${PREP_ITEMS.length}</span></div>
    ${PREP_ITEMS.map(([id,label])=>`
      <label class="prep-item"><input type="checkbox" data-prep="${id}" ${st.prep[id]?'checked':''}><span>${label}</span></label>`).join("")}
    <div class="row" style="margin-top:10px;">
      <button type="button" class="btn btn-sm btn-matcha" data-act="ext" data-t="Visit Japan Web" data-u="https://www.vjw.digital.go.jp/">Visit Japan Web</button>
      <button type="button" class="btn btn-sm" data-act="ext" data-t="Welcome Suica" data-u="https://www.jreast.co.jp/en/multi/welcomesuica/welcomesuica.html">Welcome Suica</button>
    </div>
    <div style="font-size:12px;color:var(--sumi);margin-top:9px;line-height:1.6;">
      <strong style="color:var(--ink);">Strategi tukar yen:</strong> kebutuhan harian ¥64,650.
      Pada kurs aplikasi 9,0 = KRW 581,850; pada 8,5 = KRW 549,525; pada 10,0 = KRW 646,500.
      Tukar bertahap 2–3 kali, sisakan cadangan KRW, dan jangan kejar kurs sempurna.
    </div>`;
}

const SHOT_TIPS = {
  1:"Malam tiba di Stasiun Koga dan jemputan kawan; foto papan stasiun 古河駅.",
  2:"Sungai Tone pagi berkabut, eksterior Sekiyado Castle, uap sento sore.",
  3:"Yomeimon Toshogu dan Jembatan Shinkyo; cahaya pagi miring di pegunungan, datang sebelum ramai.",
  4:"Toyosu pagi, Kaminarimon dan Nakamise Asakusa dari sudut rendah.",
  5:"Tokyo Tower dari Shiba Park senja, lalu lonceng Zojo-ji malam.",
  6:"Meiji Jingu pagi sepi, Omotesando, panorama Tocho menjelang tutup.",
  7:"Nijubashi dan parit istana pagi; jangan foto berlebihan saat pemeriksaan.",
  8:"Enoden di Shichirigahama, Daibutsu, jalan Komachi. Peluang Fuji dari sisi laut bila cerah.",
  9:"Detail Edo-Tokyo Museum, onsen Narita malam terakhir.",
  10:"Sayap pesawat matahari terbit dan ketukan Suica terakhir."
};
function renderPhotoGift(){
  const el = document.getElementById("photo-gift-card");
  if (!el) return;
  const spent = st.exps.reduce((a,e)=>a+e.amt,0);
  const plan = DAYS.reduce((a,b)=>a+b.tr+b.fd+b.at,0);
  const left = Math.max(0, plan - spent);
  el.innerHTML = `
    <div class="card-hd"><span class="card-lbl">写真・土産 · Foto &amp; Oleh-oleh Hari ${st.day}</span></div>
    <div style="font-size:12.5px;line-height:1.65;">
      <strong>Shot hari ini:</strong> ${esc(SHOT_TIPS[st.day] || "")}<br>
      <strong>Sisa alokasi harian:</strong> ¥${left.toLocaleString("id-ID")} dari ¥${plan.toLocaleString("id-ID")}.<br>
      <strong>Ide oleh-oleh:</strong> Ibu — teh/snack lembut tanpa alkohol; Erin — stationery/karakter; rekan kerja — snack kemasan satuan Tokyo Banana/KitKat regional (cek bahan); diri sendiri — eki stamp, goshuin, SOU・SOU.
      Beli berat di Narita/Tokyo Station hari terakhir agar ransel tetap ringan.
    </div>`;
}

function renderMap(){
  ["ibaraki","tokyo","kamakura"].forEach(k=>{
    const b = document.getElementById("c-"+k);
    if (b) b.classList.toggle("btn-matcha", st.corr===k);
  });
  const c = CORRIDORS[st.corr] || CORRIDORS.ibaraki;
  const idx = Math.min(st.stIdx || 0, c.stations.length - 1);
  const sAct = c.stations[idx];
  const viewH = st.corr === "tokyo" ? 310 : 205;
  const zoom = Math.min(2.4, Math.max(0.8, window._mapZoom || 1));
  const pan = window._mapPan || {x:0, y:0};
  const lineCols = ["#8BC34A","#E63946","#F3A712","#2EC4B6","#B8C4CE","#F4A261"];
  const corrCol = st.corr === "kamakura" ? "#2EC4B6" : "#F3A712";

  const edgesSvg = c.edges.map(([a,b], ei)=>{
    const sa = c.stations[a], sb = c.stations[b];
    const col = st.corr === "tokyo" ? lineCols[ei % lineCols.length] : corrCol;
    const midX = Math.round((sa.x + sb.x) / 2);
    const pts = `${sa.x},${sa.y} ${midX},${sa.y} ${sb.x},${sb.y}`;
    return `
      <polyline points="${pts}" fill="none" stroke="#F3EFE6" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>
      <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline class="rail-flow" points="${pts}" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>
    `;
  }).join("");

  const nodesSvg = c.stations.map((s,i)=>{
    const sel = i === idx;
    const labelY = s.y < 52 ? s.y + 24 : s.y - 16;
    const jpY = s.y < 52 ? s.y + 36 : s.y - 27;
    const kanji = (s.jp || "駅").replace(/駅.*$/,"").slice(0,2) || "駅";
    return `
      <g class="st-node" data-act="go-st" data-i="${i}">
        ${sel ? `<circle cx="${s.x}" cy="${s.y}" r="13" fill="none" stroke="#FFD166" stroke-width="2.5">
          <animate attributeName="r" values="12;21;12" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.95;0.15;0.95" dur="2s" repeatCount="indefinite"/>
        </circle>` : ""}
        <circle class="st-ring" cx="${s.x}" cy="${s.y}" r="${sel?11:9}" fill="${sel?'#C73E2E':'#FAF7F0'}" stroke="#0E2233" stroke-width="2"/>
        <text x="${s.x}" y="${s.y+3.5}" text-anchor="middle" font-size="${sel?9:8}" font-weight="900" fill="${sel?'#FAF7F0':'#16324A'}" font-family="'Yu Mincho','Hiragino Mincho ProN',serif">${kanji}</text>
        <text x="${s.x}" y="${jpY}" text-anchor="middle" font-size="10.5" font-weight="900" fill="${sel?'#FFD166':'#F3EFE6'}" font-family="'Yu Mincho','Hiragino Mincho ProN',serif">${s.jp}</text>
        ${(st.corr !== "tokyo" || sel) ? `<text x="${s.x}" y="${labelY}" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="0.6" fill="${sel?'#FFD166':'#A9C3D4'}">${s.name.toUpperCase()}</text>` : ""}
      </g>
    `;
  }).join("");

  const trainPath = c.stations.map((s,i)=> (i? "L" : "M") + s.x + " " + s.y).join(" ");
  const stripHtml = c.stations.map((s,i)=>`
    <button type="button" class="rail-stop ${i===idx?'active':''}" style="--stop-col:${st.corr==='tokyo'?lineCols[i%lineCols.length]:corrCol}" data-act="go-st" data-i="${i}">
      <span class="stop-dot"></span>
      <span class="stop-jp">${s.jp}</span>
      <span>${s.name}</span>
    </button>
  `).join("");

  const legendData = [
    ["銀座・宇都宮","Ginza / Utsunomiya","#F3A712"],
    ["丸ノ内・京成","Marunouchi / Keisei","#E63946"],
    ["日比谷・横須賀","Hibiya / Yokosuka","#B8C4CE"],
    ["東西・江ノ電","Tōzai / Enoden","#2EC4B6"],
    ["山手・常磐","Yamanote / Joban","#8BC34A"],
    ["有楽町・りんかい","Yūrakuchō / Rinkai","#F4A261"]
  ];
  const legendHtml = legendData.map(([jp,name,col]) => `
    <span class="rail-leg" data-act="copy-txt" data-txt="${name.replace(/"/g,'&quot;')}">
      <span class="leg-bar" style="background:${col};"></span>
      <span><strong>${jp}</strong> ${name}</span>
    </span>
  `).join("");

  document.getElementById("map-wrap").innerHTML = `
    <div class="rail-map">
      <div class="rail-map-head">
        <div>
          <div class="rail-kicker">路線図 · RAILWAY MAP</div>
          <div class="rail-title">${c.title}</div>
          <div class="rail-sub">${c.sub}</div>
        </div>
        <div class="rail-vertical" aria-hidden="true">冬の路線</div>
      </div>
      <div class="rail-tools">
        <button type="button" class="rail-tool-btn" data-act="map-zoom" data-dir="1">＋ 拡大 Zoom</button>
        <button type="button" class="rail-tool-btn" data-act="map-zoom" data-dir="-1">－ 縮小</button>
        <button type="button" class="rail-tool-btn" data-act="map-zoom" data-dir="0">全体 Reset</button>
        <span class="rail-hint">Ketuk stasiun · seret latar untuk geser · ${Math.round(zoom*100)}%</span>
      </div>
      <div class="rail-svg-wrap">
        <svg id="rail-svg" viewBox="0 0 600 ${viewH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram jalur kereta">
          <defs>
            <linearGradient id="railSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#1B3A56"/><stop offset="1" stop-color="#0A1B29"/>
            </linearGradient>
            <pattern id="railGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M30 0H0V30" fill="none" stroke="rgba(169,195,212,0.13)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect id="rail-bg" width="600" height="${viewH}" fill="url(#railSky)"/>
          <rect width="600" height="${viewH}" fill="url(#railGrid)" pointer-events="none"/>
          <circle cx="528" cy="46" r="30" fill="#C73E2E" opacity="0.92"/>
          <polygon points="392,${viewH} 478,${viewH-74} 564,${viewH}" fill="#0E2A3F" opacity="0.9"/>
          <polygon points="455,${viewH-56} 478,${viewH-74} 501,${viewH-56} 488,${viewH-63} 478,${viewH-57} 467,${viewH-63}" fill="#F3EFE6" opacity="0.92"/>
          <path d="M0 ${viewH-16} Q 37 ${viewH-30} 75 ${viewH-16} T 150 ${viewH-16} T 225 ${viewH-16} T 300 ${viewH-16} T 375 ${viewH-16} T 450 ${viewH-16} T 525 ${viewH-16} T 600 ${viewH-16}" fill="none" stroke="rgba(46,196,182,0.5)" stroke-width="2.5"/>
          <path d="M0 ${viewH-6} Q 37 ${viewH-20} 75 ${viewH-6} T 150 ${viewH-6} T 225 ${viewH-6} T 300 ${viewH-6} T 375 ${viewH-6} T 450 ${viewH-6} T 525 ${viewH-6} T 600 ${viewH-6}" fill="none" stroke="rgba(169,195,212,0.4)" stroke-width="2"/>
          <g id="rail-viewport" transform="translate(${300+pan.x} ${Math.round(viewH/2)+pan.y}) scale(${zoom}) translate(-300 ${-Math.round(viewH/2)})">
            ${edgesSvg}
            <circle r="4.5" fill="#FFD166" stroke="#0E2233" stroke-width="1.6">
              <animateMotion dur="11s" repeatCount="indefinite" path="${trainPath}"/>
            </circle>
            ${nodesSvg}
          </g>
        </svg>
      </div>
      <div class="rail-strip">${stripHtml}</div>
      <div class="rail-legend">${legendHtml}</div>
    </div>
  `;

  /* Drag-to-pan on the map background + wheel zoom */
  const svg = document.getElementById("rail-svg");
  const vp = document.getElementById("rail-viewport");
  if (svg && vp) {
    let drag = null;
    svg.addEventListener("pointerdown", e=>{
      if (e.target.id !== "rail-bg") return;
      drag = { x:e.clientX, y:e.clientY, pan:{...(window._mapPan||{x:0,y:0})} };
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener("pointermove", e=>{
      if (!drag) return;
      const rect = svg.getBoundingClientRect();
      const scale = 600 / Math.max(1, rect.width);
      window._mapPan = {
        x: Math.max(-260, Math.min(260, drag.pan.x + (e.clientX - drag.x) * scale)),
        y: Math.max(-160, Math.min(160, drag.pan.y + (e.clientY - drag.y) * scale))
      };
      const z = Math.min(2.4, Math.max(0.8, window._mapZoom || 1));
      vp.setAttribute("transform", `translate(${300+window._mapPan.x} ${Math.round(viewH/2)+window._mapPan.y}) scale(${z}) translate(-300 ${-Math.round(viewH/2)})`);
    });
    ["pointerup","pointercancel"].forEach(ev=> svg.addEventListener(ev, ()=>{ drag = null; }));
    svg.addEventListener("wheel", e=>{
      e.preventDefault();
      const cur = window._mapZoom || 1;
      window._mapZoom = Math.min(2.4, Math.max(0.8, cur + (e.deltaY < 0 ? 0.2 : -0.2)));
      renderMap();
    }, { passive:false });
  }

  document.getElementById("st-swipe").innerHTML = c.stations.map((s,i)=>{
    const chips = (s.slots || []).map(sl=> `<span class="slot-tag">${sl}</span>`).join("");
    const prev = c.stations[i-1], next = c.stations[i+1];
    return `
      <div class="st-card-slide">
        <div class="eki-sign">
          <div class="eki-band">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <div class="eki-jp">${s.jp}</div>
                <div class="eki-romaji">${s.name} Station</div>
              </div>
              <span class="tag tag-gold">${i+1} / ${c.stations.length} · 駅</span>
            </div>
            <div class="eki-prevnext">
              <span>${prev ? "◀ " + prev.jp + " " + prev.name : "◀ 始発 Origin"}</span>
              <span>${next ? next.jp + " " + next.name + " ▶" : "終点 Terminus ▶"}</span>
            </div>
          </div>
          <div class="eki-body">
            <div class="addr-box"><strong>住所 · Alamat:</strong> ${s.addr}</div>
            <div class="dep-board">
              <div class="dep-head">発車案内 · SLOT RENCANA (BUKAN REAL-TIME)</div>
              <div class="slot-row" style="margin:0;">${chips}</div>
            </div>
            <div style="color:var(--sumi);margin-bottom:10px;">${s.note}</div>
            <div class="row">
              <button type="button" class="btn btn-sm btn-kincha" data-act="ext" data-t="Maps · ${s.name}" data-u="https://www.google.com/maps/search/${s.q}">Google Maps</button>
              <button type="button" class="btn btn-sm btn-matcha" data-act="ext" data-t="Navitime" data-u="https://japantravel.navitime.com/en/area/jp/route/">Navitime</button>
              <button type="button" class="btn btn-sm" data-act="ext" data-t="Yahoo! Transit" data-u="https://transit.yahoo.co.jp/search/result?from=${encodeURIComponent(s.yq)}">Yahoo! Transit</button>
              <button type="button" class="btn btn-sm" data-act="copy-txt" data-txt="${String(s.addr||'').replace(/"/g,'&quot;')}">Salin Alamat</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("st-dots").innerHTML = c.stations.map((s,i)=>`
    <button type="button" class="dot-b ${i===idx?'active':''}" data-act="go-st" data-i="${i}" aria-label="${s.name}"></button>
  `).join("");

  initRoutePlanner();
  const sel = document.getElementById("rt-sel");
  if (sel && sel.options.length === 0) sel.innerHTML = ROUTES.map(r=>`<option value="${r.id}">${r.n} (~¥${r.yen})</option>`).join("");
  const rt = ROUTES.find(r=>r.id===sel.value) || ROUTES[0];
  document.getElementById("rt-info").innerHTML = `Estimasi: <strong>¥${rt.yen.toLocaleString("id-ID")}</strong> (~KRW ${Math.round(rt.yen*st.fx).toLocaleString("id-ID")}) · ${rt.t} — ${rt.note}`;
  const stNoteKey = `${st.corr}_${sAct?.id || idx}`;
  const savedMemo = (st.stNotes && st.stNotes[stNoteKey]) || "";
  const inp = document.getElementById("st-live-note");
  const disp = document.getElementById("st-live-saved");
  if (inp) inp.value = savedMemo;
  if (disp) disp.textContent = savedMemo ? `Catatan tersimpan di ${sAct.name}: "${savedMemo}"` : `Belum ada catatan jam lapangan untuk ${sAct.name}.`;
}

let _stScrollLock = null;
let _stScrollDebounce = null;
function stationOffset(sw, i){
  const ch = sw && sw.children[i];
  return ch ? (ch.offsetLeft - sw.offsetLeft) : 0;
}
function goStationSlide(idx, smooth=true){
  const c = CORRIDORS[st.corr] || CORRIDORS.ibaraki;
  const total = c.stations.length;
  st.stIdx = ((idx % total) + total) % total;
  save();
  const swBefore = document.getElementById("st-swipe");
  const prevLeft = swBefore ? swBefore.scrollLeft : 0;
  clearTimeout(_stScrollLock);
  _stScrollLock = setTimeout(() => { _stScrollLock = null; }, 600);
  renderMap();
  const sw = document.getElementById("st-swipe");
  if (sw) {
    if (smooth) sw.scrollLeft = prevLeft; /* animate from where the user was, not from 0 */
    sw.scrollTo({ left: stationOffset(sw, st.stIdx), behavior: smooth ? "smooth" : "auto" });
  }
}

document.getElementById("st-swipe")?.addEventListener("scroll", e=>{
  if (_stScrollLock) return;
  const sw = e.target;
  const c = CORRIDORS[st.corr] || CORRIDORS.ibaraki;
  if (!sw.clientWidth || !sw.children.length) return;
  let idx = 0, best = Infinity;
  [...sw.children].forEach((ch, i) => {
    const d = Math.abs(stationOffset(sw, i) - sw.scrollLeft);
    if (d < best) { best = d; idx = i; }
  });
  if (idx === st.stIdx || idx < 0 || idx >= c.stations.length) return;
  st.stIdx = idx;
  save();
  document.querySelectorAll("#st-dots .dot-b").forEach((d, i) => d.classList.toggle("active", i === idx));
  /* Re-render (map highlight + station note) only after the swipe settles,
     instead of rebuilding the swipe track under the user's finger. */
  clearTimeout(_stScrollDebounce);
  _stScrollDebounce = setTimeout(() => {
    if (_stScrollLock) return;
    const left = document.getElementById("st-swipe")?.scrollLeft || 0;
    renderMap();
    const sw2 = document.getElementById("st-swipe");
    if (sw2) sw2.scrollLeft = left;
  }, 220);
}, { passive: true });

function renderFood(){
  const area = document.getElementById("food-area").value;
  const rows = area === "all" ? FOODS_FULL : FOODS_FULL.filter(f=> f.area === area);
  document.getElementById("food-list").innerHTML = rows.map(f=>`
    <div class="food-item">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
        <div style="flex:1 1 200px;">
          <strong>${f.n}</strong> · <span class="tag tag-ok">${f.tag}</span> · <strong style="color:var(--kincha);font-size:11.5px;">${f.p}</strong>
          <div style="font-size:12px;color:var(--sumi);margin-top:2px;">${f.d}</div>
        </div>
        <button type="button" class="btn btn-sm" data-act="ext" data-t="${String(f.n||'').replace(/"/g,'&quot;')}" data-u="https://www.google.com/maps/search/${f.q}">Peta</button>
      </div>
    </div>
  `).join("");
}

function renderBudget(){
  const planJpy = DAYS.reduce((a,b)=> a + b.tr + b.fd + b.at, 0);
  const actJpy = st.exps.reduce((a,b)=> a + b.amt, 0);

  const pill = document.getElementById("b-pill");
  pill.textContent = `¥${actJpy.toLocaleString("id-ID")} / ¥${planJpy.toLocaleString("id-ID")}`;
  pill.className = `tag ${actJpy>planJpy?'tag-red':'tag-ok'}`;

  const eDay = document.getElementById("e-day");
  if (eDay.options.length === 0) {
    eDay.innerHTML = DAYS.map((x,i)=>`<option value="${i}">D${String(x.d).padStart(2,"0")} · ${x.dt.slice(0,6)}</option>`).join("");
  }

  document.getElementById("e-list").innerHTML = st.exps.length === 0
    ? `<span style="color:var(--sumi);">Belum ada pengeluaran dicatat.</span>`
    : st.exps.map(e=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px dashed var(--rule);">
          <span>${e.img ? `<img class="receipt-thumb" data-act="view-receipt" data-id="${esc(e.id)}" src="${e.img}" alt="Struk"> ` : ""}<strong>D${String(e.dayIdx+1).padStart(2,"0")}</strong> · ${esc(e.cat)} (${esc(e.note)})</span>
          <span><strong>¥${e.amt.toLocaleString("id-ID")}</strong> <button type="button" class="btn btn-sm" data-act="del-e" data-id="${esc(e.id)}">✕</button></span>
        </div>
      `).join("");

  document.getElementById("suica-val").textContent = `¥${st.suica.toLocaleString("id-ID")}`;
  const qs = document.getElementById("q-suica-sub");
  if (qs) qs.textContent = `Saldo ¥${st.suica.toLocaleString("id-ID")}`;

  document.querySelectorAll('[data-act="fx"]').forEach(b =>
    b.classList.toggle("btn-kincha", parseFloat(b.dataset.r) === st.fx));
  const jpy = Math.max(0, parseFloat(document.getElementById("fx-in").value) || 0);
  document.getElementById("fx-krw").textContent = `KRW ${Math.round(jpy*st.fx).toLocaleString("id-ID")}`;
  document.getElementById("fx-idr").textContent = `Rp ${Math.round(jpy*105).toLocaleString("id-ID")}`;
  const tf = document.getElementById("fx-tf");
  tf.textContent = jpy>=5000 ? "Memenuhi (≥¥5.000)" : "Di bawah ¥5.000";

  const dailyKrw = DAYS.reduce((a,b)=> a + b.krw, 0);
  const otherKrw = 45800 + 20000 + 15000 + 25000 + 100000;
  const beforeReserve = dailyKrw + otherKrw;
  const totalPrepared = beforeReserve + 120000 + 50000;
  const remBelowCap = 1000000 - totalPrepared;
  const fmtKrw = n => "KRW " + n.toLocaleString("id-ID");
  document.getElementById("budget-breakdown").innerHTML = `
    <strong>Rencana Sebelum Cadangan:</strong> ${fmtKrw(beforeReserve)} (Harian ¥${planJpy.toLocaleString("id-ID")} = ${fmtKrw(dailyKrw)} @9.0 + Bus Daeso-Incheon PP KRW 45.800 + eSIM KRW 20.000 + Asuransi KRW 15.000 + Kecil/Loker/Kairo KRW 25.000 + Duty-Free/Oleh-oleh KRW 100.000).<br>
    <strong>Cadangan &amp; Buffer:</strong> Cadangan darurat KRW 120.000 + Buffer kurs/harga KRW 50.000 = <strong>Total Disiapkan ${fmtKrw(totalPrepared)}</strong> (sisa di bawah batas KRW 1.000.000: <strong>${fmtKrw(remBelowCap)}</strong>). Pesawat &amp; penginapan di luar anggaran ini.<br>
    <strong>Rutinitas Malam 30 Detik:</strong> Bandingkan total aktual harian (transport + makan + atraksi + belanja) dengan plafon hari itu; jika berlebih, kurangi belanja atau aktifkan Plan B gratis. Pembatalan gratis voucher ART HOTEL Narita berlaku sebelum 7 Des 2026.
  `;
}


const VOUCHER_SAMPLES = {
  agoda: {
    provider: "Agoda",
    kind: "hotel",
    title: "Hotel Mystays Ueno Inaricho",
    dates: "30 Des 2026 - 2 Jan 2027",
    code: "AGD98472105",
    day: 4,
    amountJpy: 0,
    rawText: "Agoda Booking ID: AGD98472105\nHotel Mystays Ueno Inaricho\nCheck-in: 30 Des 2026 (15:00) - Check-out: 2 Jan 2027 (11:00)\nNon-smoking room, dekat stasiun metro."
  },
  trip: {
    provider: "Trip.com",
    kind: "ticket",
    title: "Keisei Skyliner / Narita Access E-Ticket",
    dates: "4 Jan 2027",
    code: "TRP66291048",
    day: 9,
    amountJpy: 1250,
    rawText: "Trip.com Order: TRP66291048\nKeisei Ueno -> Narita Airport T2/3\nTanggal: 4 Jan 2027 · QR / Barcode siap pindai."
  },
  klook: {
    provider: "Klook",
    kind: "ticket",
    title: "Kotoku-in & Hasedera / Enoden Pass Voucher",
    dates: "3 Jan 2027",
    code: "KLK55102938",
    day: 8,
    amountJpy: 750,
    rawText: "Klook Voucher: KLK55102938\nKamakura & Hase Day Trip Voucher\nTanggal: 3 Jan 2027 · Tunjukkan kode/QR di loket."
  }
};

function isGenericScreenshotName(name){
  const stem = String(name || "").replace(/\.[^.]+$/, "").trim();
  if (!stem) return true;
  if (/^\d+$/.test(stem)) return true;
  if (/^(screenshot|img|image|photo|pic|pxl|dsc|wa|capture|screen)[_-]?\d*/i.test(stem)) return true;
  return false;
}

function parseVoucherPayload(fileName, rawText, forcedKind){
  const safeFile = isGenericScreenshotName(fileName) ? "" : String(fileName || "");
  const combined = `${safeFile} ${rawText || ""}`.trim();
  const low = combined.toLowerCase();

  let provider = "Voucher / Web";
  if (low.includes("agoda")) provider = "Agoda";
  else if (low.includes("klook")) provider = "Klook";
  else if (low.includes("trip.com") || low.includes("trip_")) provider = "Trip.com";
  else if (low.includes("booking.com") || low.includes("booking ")) provider = "Booking.com";
  else if (low.includes("ze603") || low.includes("yp732") || low.includes("eastar") || low.includes("boarding") || low.includes("flight")) provider = "Maskapai / Tiket";
  else if (low.includes("suica") || low.includes("jr east") || low.includes("keisei") || low.includes("skyliner") || low.includes("shinkansen")) provider = "Kereta / IC Pass";

  let kind = forcedKind && forcedKind !== "auto" ? forcedKind : "auto";
  if (kind === "auto") {
    const hotelHints = ["hotel", "inn", "resort", "check-in", "checkin", "check out", "checkout", "malam", "night", "room", "kamar", "onsen", "biyu", "nell", "art hotel", "nine hours", "9h", "agoda", "booking"];
    const ticketHints = ["ticket", "tiket", "boarding", "pass", "qr", "barcode", "ze603", "yp732", "skyliner", "keisei", "suica", "klook", "shrine", "museum", "observatory", "ferry", "bus"];
    const hScore = hotelHints.filter(w => low.includes(w)).length;
    const tScore = ticketHints.filter(w => low.includes(w)).length;
    kind = hScore >= tScore && hScore > 0 ? "hotel" : (tScore > 0 ? "ticket" : "hotel");
  }

  const codeMatch = combined.match(/(?:ref|booking|order|pnr|id|no\.?|kode|barcode|qr)\s*[:#-]?\s*([A-Z0-9]{6,16})/i);
  const code = codeMatch ? codeMatch[1].toUpperCase() : "";

  const dateMatches = combined.match(/\b\d{1,2}\s*(?:jan|feb|mar|apr|mei|may|jun|jul|agu|aug|sep|okt|oct|nov|des|dec|january|december)(?:\s*20\d{2})?\b/gi) || [];
  const dates = dateMatches.length >= 2 ? `${dateMatches[0]} - ${dateMatches[1]}` : (dateMatches[0] || "");

  const dayMatch = low.match(/\b(?:day|hari|d)\s*0?([1-9]|10)\b/);
  let day = dayMatch ? parseInt(dayMatch[1], 10) : 1;
  if (!dayMatch && low.includes("27 des")) day = 1;
  else if (!dayMatch && low.includes("28 des")) day = 2;
  else if (!dayMatch && low.includes("29 des")) day = 3;
  else if (!dayMatch && low.includes("30 des")) day = 4;
  else if (!dayMatch && low.includes("31 des")) day = 5;
  else if (!dayMatch && (low.includes("1 jan") || low.includes("january 1"))) day = 6;
  else if (!dayMatch && (low.includes("2 jan") || low.includes("january 2"))) day = 7;
  else if (!dayMatch && (low.includes("3 jan") || low.includes("january 3"))) day = 8;
  else if (!dayMatch && (low.includes("4 jan") || low.includes("january 4"))) day = 9;
  else if (!dayMatch && (low.includes("5 jan") || low.includes("january 5"))) day = 10;

  let cleanTitle = (rawText || "").split(/\r?\n/).map(l => l.trim()).find(l => l.length > 3 && l.length < 70 && !/^(agoda|booking|confirmation|id|ref)/i.test(l)) || "";
  if (!cleanTitle && safeFile) {
    cleanTitle = safeFile.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  }
  if (!cleanTitle) {
    cleanTitle = "";
  }

  const summary = rawText
    ? rawText.replace(/\s+/g, " ").trim().slice(0, 180)
    : `Lampiran foto ${fileName || "voucher"}. Isi nama & nomor booking di bawah lalu klik Terapkan Otomatis.`;

  const allTokens = Array.from(new Set(
    (combined.match(/\b[A-Z0-9]{6,18}\b/gi) || [])
      .map(t => t.toUpperCase())
      .filter(t => /\d/.test(t) && !["HTTPS","HTTP","WWW","COM","JPG","JPEG","PNG","WEBP"].includes(t))
  )).slice(0, 8);

  const yenMatch = combined.match(/(?:¥|jpy)\s*([0-9][0-9.,]{1,7})/i);
  const amountJpy = yenMatch ? parseInt(yenMatch[1].replace(/[.,]/g, ""), 10) : 0;

  return {
    kind, provider, title: cleanTitle, dates, code, day, amountJpy,
    tokens: allTokens,
    summary, rawText: rawText || "", preview: "",
    fileName: fileName || ""
  };
}

function commitScanToState(scan, options = {}){
  if (!scan) return false;
  if (scan.kind === "hotel" && scan.code && (st.hotels || []).some(h => h.ref && h.ref === scan.code)) {
    toast("Hotel dengan kode booking itu sudah ada di daftar"); return false;
  }
  if (scan.kind !== "hotel" && scan.code && (st.tickets || []).some(t => t.code && t.code === scan.code)) {
    toast("Tiket dengan kode itu sudah ada di daftar"); return false;
  }
  if (scan.kind === "hotel") {
    if (!Array.isArray(st.hotels)) st.hotels = [];
    st.hotels.push({
      id: "h_" + Date.now(),
      name: scan.title,
      provider: scan.provider,
      dates: scan.dates || "Sesuai voucher",
      ref: scan.code,
      note: scan.summary,
      imgData: scan.preview || ""
    });
    toast(`Hotel ditambahkan dari ${scan.provider}`);
  } else {
    if (!Array.isArray(st.tickets)) st.tickets = [];
    const tk = {
      id: "tk_" + Date.now(),
      title: scan.title,
      provider: scan.provider,
      day: scan.day || 1,
      code: scan.code,
      note: scan.summary,
      imgData: scan.preview || ""
    };
    st.tickets.unshift(tk);
    const dObj = DAYS.find(x => x.d === tk.day);
    if (dObj) {
      const prev = st.notes[tk.day] || "";
      const tagLine = `[${tk.provider}] ${tk.title}${tk.code ? " (" + tk.code + ")" : ""}`;
      if (!prev.includes(tagLine)) {
        st.notes[tk.day] = prev ? `${prev} · ${tagLine}` : tagLine;
      }
    }
    toast(`Tiket masuk ke Hari ${String(tk.day).padStart(2,"0")} (${scan.provider})`);
  }
  if (options.addToTimeline) {
    const targetDay = parseInt(options.day || scan.day || 1, 10);
    if (!st.customSlots) st.customSlots = {};
    if (!Array.isArray(st.customSlots[targetDay])) st.customSlots[targetDay] = [];
    st.customSlots[targetDay].push({
      id: "cs_" + Date.now(),
      t: options.timeSlot || "Voucher / Barcode",
      n: `${scan.title}${scan.code ? " [" + scan.code + "]" : ""}`,
      b: scan.kind === "hotel" ? "gold" : "ok",
      bt: scan.provider || "Voucher",
      d: `${scan.dates ? scan.dates + " · " : ""}${scan.summary}`,
      m: `https://www.google.com/maps/search/${encodeURIComponent(scan.title)}`
    });
  }

  if (options.addExpense && parseInt(options.amountJpy || 0, 10) > 0) {
    const amtVal = parseInt(options.amountJpy, 10);
    const dIdx = Math.max(0, Math.min(9, (parseInt(options.day || scan.day || 1, 10) - 1)));
    if (!Array.isArray(st.exps)) st.exps = [];
    st.exps.unshift({
      id: String(Date.now()),
      dayIdx: dIdx,
      cat: scan.kind === "hotel" ? "Atraksi" : "Transport",
      amt: amtVal,
      note: `${scan.provider}: ${scan.title}`.slice(0, 42)
    });
  }

  save();
  return true;
}

let _voucherDraft = "";
let _hotelDraft = {};
let _exitFilter = "";
let _jsonDraft = "";
function renderSub(){
  const titleEl = document.getElementById("more-title");
  const bodyEl = document.getElementById("more-body");
  const s = st.sub;

  if (s === "exits") {
    titleEl.textContent = "10 Pintu Stasiun, Rute Asakusa, HP Second & Checklist Narita";
    const exitsList = [
      ["Hamamatsucho (JR)", "North Exit", "浜松町駅 北口", "Akses terdekat dari 9h Hamamatsucho ke Tokyo Tower & Kuil Zojo-ji.", "Hamamatsucho+Station+North+Exit"],
      ["Tokyo Station (JR)", "Marunouchi Central Exit", "東京駅 丸の内中央口", "Langsung menghadap Imperial Palace (Gerbang Utama Nijubashi · agenda 2 Jan).", "Tokyo+Station+Marunouchi+Central+Exit"],
      ["Akihabara (JR)", "Electric Town Exit", "秋葉原駅 電気街口", "Pusat toko gadget & HP second (Iosis, Janpara, Sofmap) di Chuo-dori.", "Akihabara+Station+Electric+Town+Exit"],
      ["Asakusa (Metro Ginza Line)", "Exit 1", "浅草駅 1番出口", "Pintu tercepat menuju Kaminarimon Gate & Senso-ji tanpa memutar jauh.", "Asakusa+Station+Exit+1"],
      ["Ueno (JR)", "Park Exit", "上野駅 公園口", "Langsung ke Taman Ueno, museum & jalan belanja Ameyoko.", "Ueno+Station+Park+Exit"],
      ["Shibuya (JR)", "Hachiko Exit", "渋谷駅 ハチ公口", "Keluar tepat di patung Hachiko & Shibuya Scramble Crossing.", "Shibuya+Station+Hachiko+Exit"],
      ["Shinjuku (JR)", "East Exit", "新宿駅 東口", "Arah Kabukicho, Omoide Yokocho & pusat belanja timur.", "Shinjuku+Station+East+Exit"],
      ["Harajuku (JR)", "Takeshita Exit", "原宿駅 竹下口", "Berhadapan langsung dengan Takeshita Street & jalur ke Meiji Jingu.", "Harajuku+Station+Takeshita+Exit"],
      ["Ikebukuro (JR)", "East Exit", "池袋駅 東口", "Akses utama Sunshine City & distrik perbelanjaan timur.", "Ikebukuro+Station+East+Exit"],
      ["Shimbashi (JR)", "Ginza Exit", "新橋駅 銀座口", "Arah Ginza & transit jalur JR Yokosuka menuju Kamakura.", "Shimbashi+Station+Ginza+Exit"],
      ["Gōtoku-ji / Miyanosaka", "Odakyu / Setagaya Line", "豪徳寺駅・宮の坂駅", "Akses ke Kuil Gōtoku-ji (Maneki-neko): ~10 mnt jalan dari Stasiun Gōtoku-ji (Odakyu Line) atau ~5 mnt dari Miyanosaka (Setagaya Line).", "Gotokuji+Temple+Setagaya+Tokyo"]
    ];
    const asakusaSteps = [
      ["asa_1", "1. Asakusa Station (Metro Ginza Line – Exit 1)", "Titik awal paling dekat dengan gerbang utama.", "Asakusa+Station+Tokyo"],
      ["asa_2", "2. Kaminarimon Gate (3 menit jalan)", "Gerbang lentera merah raksasa; foto sebentar lalu masuk ke lorong dalam.", "Kaminarimon+Gate+Asakusa"],
      ["asa_3", "3. Nakamise Street (3 menit jalan)", "Lorong belanja tradisional sepanjang ~250 m menuju aula utama kuil.", "Nakamise+Shopping+Street+Asakusa"],
      ["asa_4", "4. Senso-ji Temple (4 menit jalan)", "Kuil Buddha tertua di Tokyo; area utama kunjungan budaya.", "Senso-ji+Temple+Tokyo"],
      ["asa_5", "5. Asakusa Shrine (3 menit jalan)", "Kuil Shinto tenang di sisi kanan Senso-ji, jauh lebih sepi.", "Asakusa+Shrine+Tokyo"],
      ["asa_6", "6. Denboin Street (5 menit jalan)", "Jalan samping bergaya zaman Edo dengan papan toko kayu klasik.", "Denboin+Street+Asakusa"],
      ["asa_7", "7. Kappabashi Street (15 menit jalan)", "Sentra perlengkapan dapur, pisau chef Jepang, keramik & replika makanan.", "Kappabashi+Dougu+Street+Tokyo"],
      ["asa_8", "8. Sumida Park (15 menit jalan)", "Taman tepi Sungai Sumida untuk duduk santai berlatar Tokyo Skytree.", "Sumida+Park+Asakusa"]
    ];
    const arrivalChecks = [
      ["arr_vjw", "Screenshot QR Code Visit Japan Web (Imigrasi & Bea Cukai) tersimpan offline di galeri HP & kecerahan layar dinaikkan saat scan."],
      ["arr_esim", "Paket data eSIM / roaming Jepang sudah aktif sebelum pesawat mendarat di Narita (NRT T3)."],
      ["arr_ic", "Beli / isi saldo kartu IC (Welcome Suica / PASMO) ~¥3.000 di stasiun Narita T2/3 (tidak perlu pass wisata yang tidak terpakai)."],
      ["arr_atm", "Tarik tunai yen secukupnya di ATM 7-Eleven (Seven Bank) / FamilyMart bandara (hindari tukar uang besar di counter money changer)."],
      ["arr_bag", "One-bag travel siap — tidak perlu layanan kirim koper Yamato, langsung naik kereta ke Koga dan dijemput kawan di stasiun."],
      ["arr_duty", "Batas bebas bea aman: alkohol maks. 3 botol (acuan 760 ml/botol) & rokok maks. 200 batang (1 slop)."]
    ];
    const phoneChecks = [
      ["ph_shop", "Lokasi utama: Akihabara Electric Town Exit (Iosis, Janpara, Sofmap) atau GEO Mobile / BOOKOFF."],
      ["ph_sim", "Wajib tertulis SIMフリー (SIM-Free / Unlocked) agar kartu SIM Korea/Indonesia & eSIM bisa dipakai."],
      ["ph_net", "Cek simbol status jaringan (ネットワーク利用制限): pilih ○ (Maru = lunas aman), hindari △ (cicilan) & × (blokir)."],
      ["ph_tax", "Bawa paspor fisik asli berstempel Temporary Visitor untuk potongan Tax-Free 10% (belanja min. ¥5.000 sebelum pajak)."],
      ["ph_cam", "Tes layar, baterai, mikrofon/speaker & kamera (bunyi shutter kamera HP pasar Jepang memang permanen)."]
    ];

    bodyEl.innerHTML = `
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--hanko);margin-bottom:6px;">🚉 10 Pintu Keluar Stasiun Utama Tokyo</div>
      <input type="text" id="exit-filter-in" value="${esc(_exitFilter)}" placeholder="Cari stasiun atau tujuan (mis. Akihabara, Tokyo Tower, Imperial Palace)..." style="margin-bottom:8px;">
      <div id="exits-list-wrap" style="display:grid;gap:6px;margin-bottom:14px;">
        ${exitsList.map(([stName, door, jpDoor, desc, qMap]) => `
          <div class="exit-row-item" data-search="${(stName + ' ' + door + ' ' + desc).toLowerCase()}" style="padding:8px 10px;background:var(--washi);border:1px solid var(--rule);border-radius:9px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${stName}</strong>
              <span class="tag tag-ok">${door} (${jpDoor})</span>
            </div>
            <div style="font-size:11.5px;color:var(--sumi);margin:3px 0 6px;">${desc}</div>
            <div class="row">
              <button type="button" class="btn btn-sm" data-act="speak-jp" data-jp="${jpDoor}" data-lbl="${stName} ${door}" data-txt="${jpDoor}">Audio &amp; Salin JP</button>
              <button type="button" class="btn btn-sm btn-kincha" data-act="ext" data-t="${stName} - ${door}" data-u="https://www.google.com/maps/search/${qMap}">Peta</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--matcha);margin-bottom:6px;">🏮 Rute Jalan Kaki Asakusa (8 Titik · ~4 km · 3–4 Jam)</div>
      <div style="display:grid;gap:6px;margin-bottom:14px;">
        ${asakusaSteps.map(([id, title, desc, qMap]) => {
          const chk = !!st.done[id];
          return `
            <div class="slot ${chk?'done':''}" style="margin-bottom:0;padding:8px 10px;">
              <div class="slot-top">
                <input type="checkbox" ${chk?'checked':''} data-act="done-sub" data-id="${id}">
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong style="font-size:12.5px;">${title}</strong>
                    <button type="button" class="btn btn-sm" data-act="ext" data-t="${title}" data-u="https://www.google.com/maps/search/${qMap}">Peta</button>
                  </div>
                  <div style="font-size:11.5px;color:var(--sumi);margin-top:2px;">${desc}</div>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--kincha);margin-bottom:6px;">🛬 Checklist Mendarat di Narita (Anti-Ribet)</div>
      <div style="background:var(--washi);border:1px solid var(--rule);border-radius:10px;padding:8px 10px;margin-bottom:14px;">
        ${arrivalChecks.map(([id, txt]) => {
          const chk = !!st.done[id];
          return `
            <label style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px dashed var(--rule);cursor:pointer;${chk?'opacity:0.55;text-decoration:line-through;':''}">
              <input type="checkbox" ${chk?'checked':''} data-act="done-sub" data-id="${id}" style="margin-top:3px;accent-color:var(--matcha);">
              <span style="font-size:12px;">${txt}</span>
            </label>
          `;
        }).join("")}
      </div>

      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--hanko);margin-bottom:6px;">📱 Panduan &amp; Checklist Beli HP Second di Jepang</div>
      <div style="background:var(--washi);border:1px solid var(--rule);border-radius:10px;padding:8px 10px;">
        ${phoneChecks.map(([id, txt]) => {
          const chk = !!st.done[id];
          return `
            <label style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px dashed var(--rule);cursor:pointer;${chk?'opacity:0.55;text-decoration:line-through;':''}">
              <input type="checkbox" ${chk?'checked':''} data-act="done-sub" data-id="${id}" style="margin-top:3px;accent-color:var(--hanko);">
              <span style="font-size:12px;">${txt}</span>
            </label>
          `;
        }).join("")}
      </div>
    `;
  } else if (s === "kana") {
    titleEl.textContent = "Panduan Kana (Hiragana & Katakana) + Istilah";
    const kanaTiles = KANA_SAMPLE.map(([ch, ro])=>`
      <div class="kana-tile" data-act="speak-jp" data-jp="${ch}" data-lbl="${ch} (${ro})" data-txt="${ch}" title="Ketuk untuk dengar suara & salin">
        <div class="kana-ch">${ch}</div>
        <div class="kana-ro">${ro}</div>
      </div>
    `).join("");
    const termRows = JP_TERMS.map(([jp, ro, desc])=>`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed var(--rule);">
        <div style="cursor:pointer;flex:1;" data-act="speak-jp" data-jp="${jp.replace(/"/g,'&quot;')}" data-lbl="${ro.replace(/"/g,'&quot;')}">
          <strong style="font-size:14px;color:var(--kincha);">${jp}</strong> <span style="font-size:11.5px;font-weight:700;">(${ro})</span>
          <div style="font-size:11.5px;color:var(--sumi);">${desc}</div>
        </div>
        <div class="row">
          <button type="button" class="btn btn-sm btn-hanko" data-act="speak-jp" data-jp="${jp.replace(/"/g,'&quot;')}" data-lbl="${ro.replace(/"/g,'&quot;')}">Audio JP</button>
          <button type="button" class="btn btn-sm" data-act="copy-txt" data-txt="${jp.replace(/"/g,'&quot;')}">Salin</button>
        </div>
      </div>
    `).join("");
    bodyEl.innerHTML = `
      <p style="color:var(--sumi);margin-bottom:6px;">Ketuk huruf kana mana pun untuk menyalin ke clipboard:</p>
      <div class="kana-table">${kanaTiles}</div>
      <div style="margin-top:12px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--sumi);">Kosakata &amp; Label Penting</div>
      ${termRows}
    `;
  } else if (s === "alternatives") {
    titleEl.textContent = "Alternatif & Pengganti Rute Tokyo (Hal. 28)";
    bodyEl.innerHTML = `
      <p style="color:var(--sumi);margin-bottom:8px;">Pilih satu blok pengganti (tidak dijalankan bersamaan). Universal Studios Japan, teamLab Planets, dan Shibuya Sky tidak masuk agenda/anggaran.</p>
      <div style="line-height:1.6;">
        <div><strong>01 · Skytree + Asakusa river cruise:</strong> Ganti Akihabara (30 Des) atau Odaiba (31 Des).</div>
        <div><strong>02 · Shimokitazawa + Nakameguro:</strong> Ganti blok Shinjuku/Suehirotei (1 Jan); ingat ini musim dingin, bukan musim sakura.</div>
        <div><strong>03 · Koenji + Kagurazaka:</strong> Ganti Odaiba atau sebagian barat Tokyo.</div>
        <div><strong>04 · Roppongi Hills + Tokyo Midtown:</strong> Pengganti Ginza/Kabuki setelah istana (2 Jan).</div>
        <div><strong>05-06 · Shinjuku Gyoen (tutup 29 Des-3 Jan &amp; Sen 4 Jan) / Ueno Zoo.</strong></div>
        <div><strong>07 · Fujisan / Hakone / Nikko:</strong> Alternatif day trip pengganti Kamakura (3 Jan) dengan rute &amp; biaya baru.</div>
      </div>
    `;
  } else if (s === "logistics") {
    titleEl.textContent = "Hotel, Tiket & Otomatisasi Foto Voucher";
    const hotels = Array.isArray(st.hotels) ? st.hotels : [];
    const tickets = Array.isArray(st.tickets) ? st.tickets : [];
    const editObj = st.editingHotelId ? hotels.find(h => h.id === st.editingHotelId) : null;
    const scan = st.lastScan || null;

    const hotelCardsHtml = hotels.length === 0
      ? `<div class="addr-box" style="color:var(--sumi);">Belum ada daftar hotel tersimpan. Tambahkan hotel baru atau unggah foto voucher di bawah.</div>`
      : hotels.map((h, idx) => `
        <div class="slot" style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;flex-wrap:wrap;">
            <div>
              <span class="tag tag-gold">HOTEL #${idx + 1}</span>
              <strong style="font-size:13.5px;margin-left:4px;">${esc(h.name)}</strong>
              ${h.provider ? `<span class="tag tag-muted" style="margin-left:4px;">${esc(h.provider)}</span>` : ''}
              <div style="font-size:11.5px;color:var(--matcha);font-weight:700;">${esc(h.dates || "Tanggal fleksibel")}</div>
            </div>
            <div class="row">
              ${h.ref ? `<button type="button" class="btn btn-sm" data-act="copy-txt" data-txt="${esc(h.ref)}">Salin Ref (${esc(h.ref)})</button>` : ''}
              <button type="button" class="btn btn-sm" data-act="edit-hotel" data-hid="${h.id}">Edit</button>
              <button type="button" class="btn btn-sm btn-hanko" data-act="del-hotel" data-hid="${h.id}">Hapus</button>
            </div>
          </div>
          ${h.note ? `<div class="slot-ds" style="margin-top:5px;">${esc(h.note)}</div>` : ''}
          ${safeImg(h.imgData) ? `<img src="${safeImg(h.imgData)}" alt="Voucher ${esc(h.name)}" class="preview-thumb" style="max-height:120px;">` : ''}
        </div>
      `).join("");

    const ticketCardsHtml = tickets.length === 0
      ? `<div style="font-size:11.5px;color:var(--sumi);margin-bottom:8px;">Belum ada tiket/pass tersimpan. Unggah foto tiket atau barcode/QR dari Agoda, Trip.com, Klook, atau maskapai di bawah.</div>`
      : tickets.map((tk, i) => `
        <div class="slot" style="margin-bottom:7px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;flex-wrap:wrap;">
            <div>
              <span class="tag tag-ok">TIKET #${i + 1}</span>
              <strong style="font-size:13px;margin-left:4px;">${esc(tk.title)}</strong>
              ${tk.provider ? `<span class="tag tag-muted">${esc(tk.provider)}</span>` : ''}
              <div style="font-size:11px;color:var(--sumi);">Hari D${String(tk.day || 1).padStart(2,"0")} · Ref/Kode: <strong>${esc(tk.code || "-")}</strong></div>
            </div>
            <div class="row">
              ${tk.code ? `<button type="button" class="btn btn-sm" data-act="copy-txt" data-txt="${esc(tk.code)}">Salin Kode</button>` : ''}
              <button type="button" class="btn btn-sm btn-hanko" data-act="del-ticket" data-tid="${tk.id}">Hapus</button>
            </div>
          </div>
          ${tk.note ? `<div class="slot-ds" style="margin-top:4px;">${esc(tk.note)}</div>` : ''}
          ${safeImg(tk.imgData) ? `<img src="${safeImg(tk.imgData)}" alt="Tiket ${esc(tk.title)}" class="preview-thumb" style="max-height:115px;">` : ''}
        </div>
      `).join("");

    bodyEl.innerHTML = `
      <div class="upload-zone">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:12.5px;color:var(--kincha);">⚡ Auto-Isi Hotel, Tiket &amp; Jadwal dari 1x Upload Foto</strong>
          <span class="ocr-badge">Agoda · Trip.com · Klook · QR/Kode</span>
        </div>
        <div style="font-size:11.5px;color:var(--sumi);margin-bottom:7px;">
          Pilih foto voucher/barcode/tiket atau coba contoh cepat di bawah. Kode terdeteksi bisa diklik untuk dijadikan nomor referensi utama, lalu langsung masuk ke daftar &amp; jadwal hari terpilih.
        </div>
        <div class="row" style="margin-bottom:7px;">
          <button type="button" class="btn btn-sm" data-act="sample-voucher" data-s="agoda">Contoh Agoda</button>
          <button type="button" class="btn btn-sm" data-act="sample-voucher" data-s="trip">Contoh Trip.com</button>
          <button type="button" class="btn btn-sm" data-act="sample-voucher" data-s="klook">Contoh Klook</button>
        </div>
        <div style="display:grid;gap:6px;margin-bottom:7px;">
          <div class="row" style="justify-content:space-between;">
            <label for="voucher-file-in" class="btn btn-sm btn-kincha" style="cursor:pointer;">📷 Pilih Foto Voucher</label>
            <input type="file" id="voucher-file-in" accept="image/*" style="display:none;">
            <span style="font-size:11px;color:var(--sumi);flex:1;min-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${scan?.fileName ? `Terpilih: <strong>${esc(scan.fileName)}</strong>` : "Belum ada foto dipilih"}
            </span>
          </div>
          <select id="scan-kind" style="width:100%;">
            <option value="hotel" ${(scan?.kind||'hotel')==='hotel'?'selected':''}>Tujuan: Masuk ke Daftar Hotel</option>
            <option value="ticket" ${(scan?.kind||'')==='ticket'?'selected':''}>Tujuan: Masuk ke Daftar Tiket</option>
            <option value="auto" ${(scan?.kind||'')==='auto'?'selected':''}>Deteksi Otomatis dari Teks</option>
          </select>
        </div>
        <textarea id="voucher-raw-txt" placeholder="Tempel teks salinan voucher/barcode/e-ticket di sini agar nama, tanggal, & kode otomatis terisi..." style="min-height:54px;font-size:11.5px;margin-bottom:6px;">${esc(scan?.rawText || _voucherDraft || '')}</textarea>
        <div class="row" style="margin-bottom:7px;">
          <select id="scan-day" style="flex:1;min-width:135px;">
            ${DAYS.map(dx => `<option value="${dx.d}" ${(scan?.day||1)===dx.d?'selected':''}>Hari D${String(dx.d).padStart(2,"0")} (${dx.dt.slice(0,6)})</option>`).join("")}
          </select>
          <input type="number" id="scan-yen" value="${scan?.amountJpy || 0}" placeholder="Biaya ¥" style="width:110px;">
        </div>
        <div class="row" style="margin-bottom:7px;">
          <label style="font-size:11.5px;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" id="scan-to-timeline" checked style="accent-color:var(--matcha);"> + Jadwal Hari
          </label>
          <label style="font-size:11.5px;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" id="scan-to-exp" style="accent-color:var(--kincha);"> + Catat ¥
          </label>
        </div>
        <div class="row">
          <button type="button" class="btn btn-sm btn-kincha" data-act="reparse-voucher">Ekstrak Teks</button>
          <button type="button" class="btn btn-sm btn-matcha" data-act="apply-scan-now">Terapkan Otomatis</button>
        </div>
        ${safeImg(scan?.preview) ? `<img src="${safeImg(scan.preview)}" alt="Pratinjau Voucher" class="preview-thumb">` : ''}
        ${scan ? `
          <div class="addr-box" style="margin-top:7px;margin-bottom:0;">
            <div style="margin-bottom:5px;"><strong>Sumber:</strong> ${esc(scan.provider)} · <strong>Tipe:</strong> ${scan.kind === 'hotel' ? 'Hotel/Penginapan' : (scan.kind === 'ticket' ? 'Tiket/Voucher' : 'Deteksi otomatis')}</div>
            <div style="display:grid;gap:5px;margin-bottom:5px;">
              <input type="text" id="scan-edit-title" value="${esc(scan.title || '')}" placeholder="Isi Nama Hotel / Tiket (mis. 9h Hamamatsucho)">
              <div class="row">
                <input type="text" id="scan-edit-code" value="${esc(scan.code || '')}" placeholder="Kode Booking / Ref" style="flex:1;">
                <input type="text" id="scan-edit-dates" value="${esc(scan.dates || '')}" placeholder="Tanggal (mis. 1-4 Jan)" style="flex:1;">
              </div>
            </div>
            ${Array.isArray(scan.tokens) && scan.tokens.length ? `
              <div style="font-size:10.5px;color:var(--sumi);margin-top:4px;">Kandidat kode/barcode (klik untuk pakai):</div>
              <div class="token-chips">
                ${scan.tokens.map(tk => `<button type="button" class="tok-btn" data-act="pick-token" data-tok="${esc(tk)}">${esc(tk)}</button>`).join("")}
              </div>
            ` : ''}
            ${scan.summary ? `<div style="color:var(--sumi);margin-top:3px;">${esc(scan.summary)}</div>` : ''}
          </div>
        ` : ''}
      </div>

      <div style="margin-bottom:12px;">
        <div class="card-lbl" style="margin-bottom:7px;">Daftar Hotel &amp; Penginapan (${hotels.length})</div>
        ${hotelCardsHtml}
      </div>

      <div class="addr-box" style="background:var(--washi);border-style:solid;margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:800;color:var(--kincha);margin-bottom:6px;">
          ${editObj ? "Edit Data Hotel" : "+ Tambah / Edit Hotel Manual"}
        </div>
        <div style="display:grid;gap:6px;">
          <input type="text" id="h-name" value="${esc(editObj?.name ?? _hotelDraft.name ?? '')}" placeholder="Nama Hotel (mis. APA Hotel Ueno / Host Koga)">
          <div class="row">
            <input type="text" id="h-dates" value="${esc(editObj?.dates ?? _hotelDraft.dates ?? '')}" placeholder="Tanggal / Malam (mis. 30 Des - 2 Jan)" style="flex:1;">
            <input type="text" id="h-ref" value="${esc(editObj?.ref ?? _hotelDraft.ref ?? '')}" placeholder="No. Booking / Barcode" style="flex:1;">
          </div>
          <input type="text" id="h-note" value="${esc(editObj?.note ?? _hotelDraft.note ?? '')}" placeholder="Catatan check-in, shuttle, sarapan, atau onsen">
          <div class="row">
            <button type="button" class="btn btn-sm btn-matcha" data-act="save-hotel">${editObj ? "Simpan Perubahan" : "+ Tambah Hotel"}</button>
            ${editObj ? `<button type="button" class="btn btn-sm" data-act="cancel-edit-hotel">Batal Edit</button>` : ''}
          </div>
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <div class="card-lbl" style="margin-bottom:7px;">Daftar Tiket, Barcode &amp; Voucher (${tickets.length})</div>
        ${ticketCardsHtml}
      </div>

      <div style="display:grid;gap:6px;">
        <div class="row">
          <input type="text" id="r-flight" value="${esc(st.refs.flight || '')}" placeholder="Kode E-Ticket ZE603 & YP732" style="flex:1;">
          <button type="button" class="btn btn-sm" data-act="c-ref" data-k="flight">Salin</button>
        </div>
        <button type="button" class="btn btn-sm btn-matcha" data-act="save-refs">Simpan Kode Penerbangan</button>
      </div>
    `;
  } else if (s === "onebag") {
    titleEl.textContent = "One-Bag System & Berat Ransel (Hal. 34)";
    let g = 0;
    const rows = BAG_LIST.map(b=>{
      const c = !!st.bag[b.id];
      if (c) g += b.g;
      return `<label style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px dashed var(--rule);cursor:pointer;">
        <span><input type="checkbox" ${c?'checked':''} data-act="bag" data-id="${b.id}" style="margin-right:6px;accent-color:var(--matcha);"> ${b.n}</span>
        <span style="color:var(--sumi);">${b.g} g</span>
      </label>`;
    }).join("");
    const kg = (g/1000).toFixed(2);
    bodyEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;"><strong>Estimasi Kabin:</strong><strong>${kg} kg / 7.0 kg</strong></div>
      <div class="p-bg"><div class="p-bar ${g>7000?'over':''}" style="width:${Math.min(100,Math.round(g/7000*100))}%"></div></div>
      ${rows}
      <div style="margin-top:8px;font-size:11.5px;color:var(--sumi);">Malam 3 Jan: timbang ransel &amp; rapikan dokumen di 9h Hamamatsucho. Malam 4 Jan: konfirmasi shuttle T2 &amp; sarapan 07.00.</div>
    `;
  } else if (s === "planb") {
    titleEl.textContent = "Plan B Darurat IF 01 - IF 10 (Hal. 32-33)";
    bodyEl.innerHTML = PLAN_B_LIST.map(([k,v])=>`
      <div style="padding:6px 0;border-bottom:1px dashed var(--rule);">
        <strong style="color:var(--hanko);">${k}:</strong> ${v}
      </div>
    `).join("");
  } else if (s === "backup") {
    titleEl.textContent = "Backup & Pulihkan JSON";
    bodyEl.innerHTML = `
      <div class="row" style="margin-bottom:8px;">
        <button type="button" class="btn btn-sm btn-matcha" data-act="dl-json">Unduh .json</button>
        <button type="button" class="btn btn-sm" data-act="cp-json">Salin JSON</button>
      </div>
      <textarea id="j-box" placeholder="Tempel JSON untuk memulihkan..." style="min-height:68px;font-family:monospace;font-size:11px;">${esc(_jsonDraft)}</textarea>
      <button type="button" class="btn btn-sm btn-kincha" style="margin-top:6px;" data-act="imp-json">Pulihkan</button>
    `;
  } else {
    titleEl.textContent = "56 Sumber Resmi (Hal. 36-38)";
    bodyEl.innerHTML = SOURCES.map(x=>`
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 0;border-bottom:1px dashed var(--rule);">
        <span><strong>[${x[0]}]</strong> ${x[1]}</span>
        <button type="button" class="btn btn-sm" data-act="ext" data-t="${String(x[1]||'').replace(/"/g,'&quot;')}" data-u="${x[2]}">Buka →</button>
      </div>
    `).join("");
  }
  applyExitFilter();
}

function renderTheme(){
  document.body.classList.toggle("night", !st.light);
  const b = document.getElementById("theme-btn");
  if (b) b.textContent = st.light ? "Mode Malam · Sumi" : "Mode Siang · Washi";
  const mt = document.getElementById("meta-theme-color");
  if (mt) mt.setAttribute("content", st.light ? "#F3EFE6" : "#121210");
  try { if (window.AndroidBridge && window.AndroidBridge.setDarkMode) window.AndroidBridge.setDarkMode(!st.light); } catch(e){}
}

function syncHeaderHeight(){
  const hdr = document.querySelector("header");
  if (hdr) document.documentElement.style.setProperty("--hdr-h", hdr.offsetHeight + "px");
}
window.addEventListener("resize", syncHeaderHeight);
window.addEventListener("orientationchange", () => setTimeout(syncHeaderHeight, 60));
if (window.ResizeObserver) new ResizeObserver(syncHeaderHeight).observe(document.querySelector("header"));

function switchPage(p){
  /* v3.10: pindah tab/tombol tanpa efek shoji — pintu ryokan hanya
     terbuka sekali saat aplikasi dibuka (lihat listener load di bawah) */
  if (!document.getElementById(p)) p = "page-schedule";
  st.page = p;
  document.querySelectorAll("section.page").forEach(el=> el.classList.remove("active"));
  const target = document.getElementById(p);
  if (target) target.classList.add("active");
  document.querySelectorAll("nav.pill-dock button.dock-item").forEach(b=> b.classList.toggle("active", b.dataset.p === p));
  const moreBtn = document.getElementById("dock-more");
  if (moreBtn) moreBtn.classList.toggle("open", p === "page-more");
  if (p === "page-map") setTimeout(()=> goStationSlide(st.stIdx || 0, false), 40);
  if (p === "page-schedule") setTimeout(()=> goHeroSlide(st.heroIdx || 0, false), 40);
  window.scrollTo({ top:0, behavior:"smooth" });
}

function toggleSheet(force){
  const el = document.getElementById("sheet-bg");
  if (!el) return;
  const next = typeof force === "boolean" ? force : !el.classList.contains("open");
  el.classList.toggle("open", next);
}

let curFc = "pork";
function openSos(k){
  curFc = FCS[k] ? k : "pork";
  const c = FCS[curFc];
  document.getElementById("fc-jp").textContent = c.jp;
  document.getElementById("fc-ro").textContent = c.ro;
  document.getElementById("fc-id").innerHTML = `<strong>Arti:</strong> ${c.id}`;
  document.getElementById("sos-bg").classList.add("open");
}

document.body.addEventListener("click", e=>{
  if (e.target.id === "sheet-bg") { toggleSheet(false); return; }
  if (e.target.id === "sos-bg") {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (err) {}
    document.getElementById("sos-bg").classList.remove("open"); document.getElementById("emg-bg")?.classList.remove("open");
    return;
  }
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;

  if (act === "toggle-fullscreen") {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => toast("Gunakan menu browser / pasang ke layar utama untuk layar penuh"));
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else {
        toast("Buka lewat GitHub Pages (https://...) lalu pasang ke layar utama");
      }
    } catch (e) {
      toast("Mode layar penuh dikontrol oleh browser");
    }
  }
  else if (act === "install-pwa") {
    if (IS_ANDROID_APP) { toast("Ini sudah versi aplikasi Android"); }
    else if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
      });
    } else {
      toast("Buka di Chrome (https://...) lalu pilih Add to Home screen / Instal");
    }
  }
  else if (act === "tab") { toggleSheet(false); switchPage(b.dataset.p); }
  else if (act === "toggle-sheet") { toggleSheet(); }
  else if (act === "open-sheet") { toggleSheet(true); }
  else if (act === "close-sheet") { toggleSheet(false); }
  else if (act === "sub") { st.sub = b.dataset.s; save(); toggleSheet(false); renderSub(); switchPage("page-more"); }
  else if (act === "day") {
    st.day = parseInt(b.dataset.d || b.dataset.v, 10); save(); renderSchedule(); renderPhotoGift();
    if (st.page !== "page-schedule") switchPage("page-schedule");
    requestAnimationFrame(()=>{
      const detail = document.getElementById("day-detail");
      const bar = document.getElementById("day-chips-top");
      const off = bar ? bar.offsetHeight + 8 : 58;
      if (detail) window.scrollTo({ top: detail.getBoundingClientRect().top + window.scrollY - off, behavior: "smooth" });
    });
  }
  else if (act === "go-hero") { goHeroSlide(parseInt(b.dataset.i, 10)); }
  else if (act === "slide-hero") { goHeroSlide(st.heroIdx + parseInt(b.dataset.dir, 10)); }
  else if (act === "toggle-auto") { toggleAutoPlay(); }
  else if (act === "corr") { st.corr = b.dataset.c; st.stIdx = 0; window._mapZoom = 1; window._mapPan = {x:0,y:0}; save(); renderMap(); goStationSlide(0, false); }
  else if (act === "map-zoom") { const dir = parseInt(b.dataset.dir, 10); if (dir === 0) { window._mapZoom = 1; window._mapPan = {x:0,y:0}; } else { window._mapZoom = Math.min(2.4, Math.max(0.8, (window._mapZoom || 1) + dir * 0.25)); } const swL = document.getElementById("st-swipe")?.scrollLeft || 0; renderMap(); const swZ = document.getElementById("st-swipe"); if (swZ) swZ.scrollLeft = swL; }
  else if (act === "go-st") { goStationSlide(parseInt(b.dataset.i, 10)); }
  else if (act === "route-open") { openRouteApp(b.dataset.app); }
  else if (act === "toggle-simple") {
    const on = document.body.classList.toggle("simple-mode");
    try { localStorage.setItem("jwfg_simple", on ? "1" : "0"); } catch(e){}
    const sb = document.getElementById("simple-btn"); if (sb) sb.textContent = on ? "Mode Lengkap" : "Mode Simpel";
    toast(on ? "Mode Simpel aktif: hanya yang penting" : "Mode Lengkap aktif");
    window.scrollTo({ top:0, behavior:"smooth" });
  }
  else if (act === "quick") {
    const q = b.dataset.q;
    const goDetail = () => requestAnimationFrame(()=>{
      const detail = document.getElementById("day-detail");
      const bar = document.getElementById("day-chips-top");
      const off = bar ? bar.offsetHeight + 8 : 58;
      if (detail) window.scrollTo({ top: detail.getBoundingClientRect().top + window.scrollY - off, behavior:"smooth" });
    });
    if (q === "today") {
      const now = new Date(Date.now() + 9*3600*1000);
      const start = Date.UTC(2026,11,27);
      const idx = Math.floor((Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()) - start)/86400000);
      st.day = Math.min(10, Math.max(1, idx+1)); save(); renderSchedule(); renderPhotoGift(); goDetail();
    }
    else if (q === "schedule") goDetail();
    else if (q === "train") { switchPage("page-map"); setTimeout(()=>document.getElementById("train-card")?.scrollIntoView({behavior:"smooth",block:"start"}),120); }
    else if (q === "map") switchPage("page-map");
    else if (q === "food") switchPage("page-food");
    else if (q === "budget") switchPage("page-budget");
    else if (q === "prep") document.getElementById("prep-card")?.scrollIntoView({behavior:"smooth",block:"start"});
    else if (q === "emg") openEmergency();
  }
  else if (act === "route-swap") { initRoutePlanner(); const f=document.getElementById("route-from"), t=document.getElementById("route-to"); if (f && t) { const v=f.value; f.value=t.value; t.value=v; } }
  else if (act === "route-preset") { initRoutePlanner(); const pr=ROUTE_PRESETS[parseInt(b.dataset.i,10)]; if (pr) { document.getElementById("route-from").value=pr[0]; document.getElementById("route-to").value=pr[1]; document.getElementById("route-when").value=pr[2]; toast("Rute preset dimuat"); } }
  else if (act === "share-app") { shareTripApp(b.dataset.app); }
  else if (act === "open-emg") { openEmergency(); }
  else if (act === "close-emg") { document.getElementById("emg-bg")?.classList.remove("open"); }
  else if (act === "call-emg") { location.href = "tel:" + b.dataset.n; }
  else if (act === "last-train") { openLastTrain(b.dataset.to); }
  else if (act === "weather-refresh") { refreshWeather(); }
  else if (act === "compass-on") { enableCompass(); }
  else if (act === "stamp") { if (!st.stamps) st.stamps = {}; st.stamps[b.dataset.id] = !st.stamps[b.dataset.id]; save(); renderStamps(); }
  else if (act === "speak-txt") { speakJapanese(b.dataset.txt, "Frasa"); }
  else if (act === "furi-toggle") { st.furi = st.furi === false ? true : false; save(); applyFuri(); renderConflicts(); }
  else if (act === "open-sanga-id") { openImgModal("Peta Sambutan Kaisar — Bahasa Indonesia", SANGA_ID_IMG); }
  else if (act === "close-img") { document.getElementById("img-bg")?.classList.remove("open"); }
  else if (act === "view-receipt") { const e = st.exps.find(x=>String(x.id)===String(b.dataset.id)); if (e?.img) openImgModal("Foto struk", e.img); }
  else if (act === "slide-st") { goStationSlide(st.stIdx + parseInt(b.dataset.dir, 10)); }
  else if (act === "save-note") {
    const d = parseInt(b.dataset.d, 10);
    st.notes[d] = document.getElementById("d-note-in").value;
    save(); toast(`Catatan Hari ${d} disimpan`);
  }
  else if (act === "deduct-rt") {
    const r = ROUTES.find(x=>x.id===document.getElementById("rt-sel").value) || ROUTES[0];
    if (st.suica < r.yen) { toast(`Saldo Suica ¥${st.suica.toLocaleString("id-ID")} tidak cukup untuk ¥${r.yen.toLocaleString("id-ID")}; isi ulang dulu`); return; }
    st.suica -= r.yen;
    save(); renderBudget(); renderSchedule(); toast(`Suica -¥${r.yen.toLocaleString("id-ID")} · sisa ¥${st.suica.toLocaleString("id-ID")}`);
  }
  else if (act === "ext") { openExt(b.dataset.u, b.dataset.t); }
  else if (act === "copy-ext") { if (curExt) copyStr(curExt, "Link disalin!"); }
  else if (act === "close-ext") { document.getElementById("ext-strip").classList.remove("open"); }
  else if (act === "copy-txt") { copyStr(b.dataset.txt, "Teks disalin!"); }
  else if (act === "sos") { toggleSheet(false); openSos(b.dataset.k); }
  else if (act === "close-sos") {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (err) {}
    document.getElementById("sos-bg").classList.remove("open");
  }
  else if (act === "fc") { openSos(b.dataset.k); }
  else if (act === "speak-jp") {
    const jpTxt = b.dataset.jp || b.dataset.txt || "";
    const lbl = b.dataset.lbl || "";
    if (b.dataset.txt) copyStr(b.dataset.txt, "Teks Jepang disalin!");
    speakJapanese(jpTxt, lbl ? `${lbl} · Disalin` : "Disalin");
  }
  else if (act === "speak-fc") {
    const c = FCS[curFc];
    if (c) speakJapanese(c.jp, "Kartu Bahasa Jepang");
  }
  else if (act === "copy-fc") { copyStr(FCS[curFc].jp, "Teks Jepang disalin!"); }
  else if (act === "theme") { st.light = !st.light; save(); renderTheme(); }
  else if (act === "suica") {
    const d = parseInt(b.dataset.d, 10) || 0;
    if (d < 0 && st.suica < -d) { toast(`Saldo Suica ¥${st.suica.toLocaleString("id-ID")} tidak cukup; isi ulang dulu`); return; }
    if (d > 0 && st.suica + d > 20000) { toast("Saldo maksimum Welcome Suica ¥20.000"); return; }
    st.suica += d;
    save(); renderBudget(); renderSchedule(); toast(`Suica: ¥${st.suica.toLocaleString("id-ID")}`);
  }
  else if (act === "suica-rst") { st.suica = 3000; save(); renderBudget(); renderSchedule(); toast("Suica direset ke ¥3.000"); }
  else if (act === "fx") { st.fx = parseFloat(b.dataset.r); save(); renderBudget(); renderMap(); }
  else if (act === "add-exp") {
    const dayIdx = parseInt(document.getElementById("e-day").value, 10);
    const cat = document.getElementById("e-cat").value;
    const amt = parseInt(document.getElementById("e-amt").value, 10);
    const note = (document.getElementById("e-note").value.trim() || cat).slice(0, 200);
    if (isNaN(amt) || amt <= 0) { toast("Isi nominal ¥ yang valid dulu"); return; }
    if (amt > 10000000) { toast("Nominal terlalu besar; periksa lagi"); return; }
    st.exps.unshift({ id:String(Date.now()), dayIdx, cat, amt, note , img: window._receiptImg || "" });
    window._receiptImg = ""; const _rf=document.getElementById("e-receipt"); if(_rf) _rf.value="";
    document.getElementById("e-amt").value=""; document.getElementById("e-note").value="";
    save(); renderBudget(); toast(`¥${amt.toLocaleString("id-ID")} dicatat`);
  }
  else if (act === "del-e") {
    st.exps = st.exps.filter(x=>String(x.id)!==String(b.dataset.id));
    save(); renderBudget();
  }
  else if (act === "save-hotel") {
    const name = (document.getElementById("h-name")?.value || "").trim();
    const dates = (document.getElementById("h-dates")?.value || "").trim();
    const ref = (document.getElementById("h-ref")?.value || "").trim();
    const note = (document.getElementById("h-note")?.value || "").trim();
    if (!name) { toast("Isi nama hotel terlebih dahulu"); return; }
    if (!Array.isArray(st.hotels)) st.hotels = [];
    if (st.editingHotelId) {
      st.hotels = st.hotels.map(h => h.id === st.editingHotelId ? { ...h, name, dates, ref, note } : h);
      st.editingHotelId = null;
      toast("Data hotel diperbarui");
    } else {
      st.hotels.push({ id: "h_" + Date.now(), name, dates, ref, note });
      toast("Hotel baru ditambahkan");
    }
    _hotelDraft = {};
    save();
    renderSub();
  }
  else if (act === "edit-hotel") {
    st.editingHotelId = b.dataset.hid;
    _hotelDraft = {};
    save();
    renderSub();
  }
  else if (act === "cancel-edit-hotel") {
    st.editingHotelId = null;
    _hotelDraft = {};
    save();
    renderSub();
  }
  else if (act === "del-hotel") {
    const hid = b.dataset.hid;
    if (st.editingHotelId === hid) st.editingHotelId = null;
    st.hotels = (st.hotels || []).filter(h => h.id !== hid);
    save();
    renderSub();
    toast("Hotel dihapus");
  }
  else if (act === "save-st-note") {
    const c = CORRIDORS[st.corr] || CORRIDORS.ibaraki;
    const idx = Math.min(st.stIdx || 0, c.stations.length - 1);
    const sAct = c.stations[idx];
    const k = `${st.corr}_${sAct?.id || idx}`;
    if (!st.stNotes) st.stNotes = {};
    st.stNotes[k] = (document.getElementById("st-live-note")?.value || "").trim();
    save();
    renderMap();
    toast("Catatan stasiun disimpan");
  }
  else if (act === "save-refs") {
    st.refs = { ...st.refs, flight:(document.getElementById("r-flight")?.value||"").trim() };
    save(); toast("Catatan penerbangan tersimpan!");
  }
  else if (act === "c-ref") {
    const v = document.getElementById("r-"+b.dataset.k)?.value || "";
    if (v.trim()) copyStr(v.trim(), "Disalin!");
  }
  else if (act === "sample-voucher") {
    const smp = VOUCHER_SAMPLES[b.dataset.s];
    if (!smp) return;
    const fname = `${b.dataset.s}_voucher.png`;
    st.lastScan = { ...parseVoucherPayload(fname, smp.rawText, smp.kind), provider: smp.provider, title: smp.title, dates: smp.dates, code: smp.code, day: smp.day, amountJpy: smp.amountJpy || 0, fileName: fname, preview: "", committed: false };
    _voucherDraft = smp.rawText;
    save();
    renderSub();
    toast(`Contoh ${smp.provider} dimuat`);
  }
  else if (act === "pick-token") {
    if (!st.lastScan) return;
    st.lastScan.code = b.dataset.tok;
    save();
    renderSub();
    toast(`Kode ${b.dataset.tok} dipilih`);
  }
  else if (act === "reparse-voucher") {
    const rawTxt = document.getElementById("voucher-raw-txt")?.value || "";
    const forced = document.getElementById("scan-kind")?.value || "auto";
    const chosenDay = parseInt(document.getElementById("scan-day")?.value || "1", 10);
    const amtYen = parseInt(document.getElementById("scan-yen")?.value || "0", 10) || 0;
    const fname = st.lastScan?.fileName || "";
    const prev = st.lastScan?.preview || "";
    const editedTitle = (document.getElementById("scan-edit-title")?.value || "").trim();
    const editedCode = (document.getElementById("scan-edit-code")?.value || "").trim();
    const editedDates = (document.getElementById("scan-edit-dates")?.value || "").trim();
    const prevProvider = st.lastScan?.provider || "";
    st.lastScan = { ...parseVoucherPayload(fname, rawTxt, forced), day: chosenDay, amountJpy: amtYen, fileName: fname, preview: prev, committed: false };
    if (st.lastScan.provider === "Voucher / Web" && prevProvider) st.lastScan.provider = prevProvider;
    if (editedTitle) st.lastScan.title = editedTitle;
    if (editedCode) st.lastScan.code = editedCode;
    if (editedDates) st.lastScan.dates = editedDates;
    _voucherDraft = rawTxt;
    save();
    renderSub();
    toast("Hasil scan diperbarui");
  }
  else if (act === "apply-scan-now") {
    const rawTxt = document.getElementById("voucher-raw-txt")?.value || "";
    const forced = document.getElementById("scan-kind")?.value || "hotel";
    const chosenDay = parseInt(document.getElementById("scan-day")?.value || "1", 10);
    const amtYen = parseInt(document.getElementById("scan-yen")?.value || "0", 10) || 0;
    const toTl = !!document.getElementById("scan-to-timeline")?.checked;
    const toExp = !!document.getElementById("scan-to-exp")?.checked;
    const rawFname = st.lastScan?.fileName || "";
    const prev = st.lastScan?.preview || "";
    const editedTitle = (document.getElementById("scan-edit-title")?.value || "").trim();
    const editedCode = (document.getElementById("scan-edit-code")?.value || "").trim();
    const editedDates = (document.getElementById("scan-edit-dates")?.value || "").trim();
    if (!rawTxt && !rawFname && !prev && !editedTitle) { toast("Pilih foto atau isi detail voucher dulu"); return; }
    const fname = rawFname || "voucher_upload.png";
    const parsed = { ...parseVoucherPayload(fname, rawTxt, forced), day: chosenDay, amountJpy: amtYen, fileName: fname, preview: prev };
    if (parsed.provider === "Voucher / Web" && st.lastScan?.provider) parsed.provider = st.lastScan.provider;
    if (editedTitle) parsed.title = editedTitle;
    if (editedCode) parsed.code = editedCode;
    if (editedDates) parsed.dates = editedDates;
    if (!parsed.title) {
      parsed.title = parsed.kind === "hotel" ? `Akomodasi (${parsed.provider})` : `Tiket / Voucher (${parsed.provider})`;
    }
    if (st.lastScan && st.lastScan.committed) {
      toast("Hasil scan ini sudah diterapkan");
      return;
    }
    const committed = commitScanToState(parsed, { addToTimeline: toTl, addExpense: toExp, day: chosenDay, amountJpy: amtYen });
    if (!committed) return;
    st.lastScan = null;
    _voucherDraft = "";
    save();
    renderSub();
    renderSchedule();
    renderBudget();
  }
  else if (act === "del-ticket") {
    const tid = b.dataset.tid;
    st.tickets = (st.tickets || []).filter(t => t.id !== tid);
    save();
    renderSub();
    toast("Tiket dihapus");
  }
  else if (act === "dl-json") {
    toast(saveTextFile("Japan_Winter_2627_Backup.json", "application/json", JSON.stringify(st, null, 2))
      ? "Backup JSON diunduh" : "Gagal mengunduh backup");
  }
  else if (act === "cp-json") { copyStr(JSON.stringify(st), "JSON disalin!"); }
  else if (act === "imp-json") {
    let parsed;
    try { parsed = JSON.parse(document.getElementById("j-box").value); }
    catch(err){ toast("JSON tidak valid; data lama tidak berubah"); return; }
    if (!isPlainObj(parsed)) { toast("Isi backup bukan data aplikasi; data lama tidak berubah"); return; }
    st = normalizeState(parsed, st);
    _hotelDraft = {}; _voucherDraft = ""; _jsonDraft = "";
    save(); setupPwaManifestAndSw();
    renderAll(); toast("Data dipulihkan!");
  }
  else if (act === "ics") {
    const icsEsc = t => String(t).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n");
    const fmtDate = dt => dt.getUTCFullYear() + String(dt.getUTCMonth()+1).padStart(2,"0") + String(dt.getUTCDate()).padStart(2,"0");
    const stamp = new Date().toISOString().replace(/[-:]/g,"").split(".")[0] + "Z";
    const ev = DAYS.map(d=>{
      const parts = d.dt.split(" ");
      const start = new Date(Date.UTC(parts[1]==="Des" ? 2026 : 2027, parts[1]==="Des" ? 11 : 0, parseInt(parts[0],10)));
      const end = new Date(start.getTime() + 86400000); /* DTEND is exclusive for all-day events */
      return ["BEGIN:VEVENT",
        "UID:japan-winter-2627-day" + d.d + "@japan-winter-guide",
        "DTSTAMP:" + stamp,
        "SUMMARY:" + icsEsc("Japan D" + String(d.d).padStart(2,"0") + " - " + d.ti),
        "DESCRIPTION:" + icsEsc("Stay: " + d.stay + " | Fokus: " + d.focus),
        "DTSTART;VALUE=DATE:" + fmtDate(start),
        "DTEND;VALUE=DATE:" + fmtDate(end),
        "END:VEVENT"].join("\r\n");
    }).join("\r\n");
    const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Japan Winter 2627//ID",ev,"END:VCALENDAR"].join("\r\n");
    toast(saveTextFile("Japan_Winter_2627.ics", "text/calendar", ics)
      ? "Kalender .ics diunduh" : "Gagal mengunduh kalender");
  }
});

document.body.addEventListener("change", e=>{
  const el = e.target;
  if (el && el.id === "voucher-file-in" && el.files && el.files[0]) {
    const f = el.files[0];
    const rawTxt = document.getElementById("voucher-raw-txt")?.value || "";
    const forced = document.getElementById("scan-kind")?.value || "auto";
    const reader = new FileReader();
    reader.onerror = () => toast("Gagal membaca foto voucher");
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      const finish = preview => {
        const parsed = parseVoucherPayload(f.name, rawTxt, forced);
        parsed.fileName = f.name;
        parsed.preview = preview;
        parsed.committed = false;
        st.lastScan = parsed;
        _voucherDraft = rawTxt;
        save();
        renderSub();
        toast("Foto dimuat — klik Terapkan Otomatis");
      };
      const img = new Image();
      img.onerror = () => finish("");
      img.onload = () => {
        try {
          const maxDim = 1280;
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
          const cv = document.createElement("canvas");
          cv.width = Math.max(1, Math.round(img.naturalWidth * scale));
          cv.height = Math.max(1, Math.round(img.naturalHeight * scale));
          const ctx = cv.getContext("2d");
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          finish(cv.toDataURL("image/jpeg", 0.82));
        } catch(err){ finish(""); }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(f);
    el.value = "";
    return;
  }
  const act = el.dataset ? el.dataset.act : null;
  if (act === "done") { st.done[el.dataset.id] = el.checked; save(); renderSchedule(); }
  else if (act === "done-sub") { st.done[el.dataset.id] = el.checked; save(); renderSub(); }
  else if (act === "bag") { st.bag[el.dataset.id] = el.checked; save(); renderSub(); }
  else if (el.id === "scan-kind") {
    if (st.lastScan) {
      st.lastScan.kind = el.value;
      save();
      renderSub();
    }
  }
  else if (el.id === "rt-sel") { renderMap(); }
  else if (el.id === "food-area") { renderFood(); }
});

document.body.addEventListener("input", e=>{
  const id = e.target.id;
  if (id === "fx-in") renderBudget();
  else if (id === "d-note-in") { st.notes[st.day] = e.target.value; save(); }
  else if (id === "st-live-note") {
    const c = CORRIDORS[st.corr] || CORRIDORS.ibaraki;
    const idx = Math.min(st.stIdx || 0, c.stations.length - 1);
    const sAct = c.stations[idx];
    if (!st.stNotes) st.stNotes = {};
    st.stNotes[`${st.corr}_${sAct?.id || idx}`] = e.target.value;
    save();
  }
  else if (id === "voucher-raw-txt") {
    _voucherDraft = e.target.value;
    if (st.lastScan) { st.lastScan.rawText = e.target.value; save(); }
  }
  else if (id === "scan-edit-title" && st.lastScan) { st.lastScan.title = e.target.value; save(); }
  else if (id === "scan-edit-code" && st.lastScan) { st.lastScan.code = e.target.value; save(); }
  else if (id === "scan-edit-dates" && st.lastScan) { st.lastScan.dates = e.target.value; save(); }
  else if (id === "h-name") _hotelDraft.name = e.target.value;
  else if (id === "h-dates") _hotelDraft.dates = e.target.value;
  else if (id === "h-ref") _hotelDraft.ref = e.target.value;
  else if (id === "h-note") _hotelDraft.note = e.target.value;
  else if (id === "r-flight") { st.refs.flight = e.target.value; save(); }
  else if (id === "j-box") _jsonDraft = e.target.value;
  else if (id === "exit-filter-in") {
    _exitFilter = e.target.value;
    const q = e.target.value.toLowerCase().trim();
    document.querySelectorAll("#exits-list-wrap .exit-row-item").forEach(row => {
      row.style.display = !q || (row.dataset.search || "").includes(q) ? "" : "none";
    });
  }
});

/* Escape closes overlays; Android hardware back uses the same path. */
function closeTopOverlay(){
  const sos = document.getElementById("sos-bg");
  if (sos && sos.classList.contains("open")) {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch(err){}
    sos.classList.remove("open"); return true;
  }
  const sheet = document.getElementById("sheet-bg");
  if (sheet && sheet.classList.contains("open")) { toggleSheet(false); return true; }
  const ext = document.getElementById("ext-strip");
  if (ext && ext.classList.contains("open")) { ext.classList.remove("open"); return true; }
  if (st.page !== "page-schedule") { switchPage("page-schedule"); return true; }
  return false;
}
document.addEventListener("keydown", e=>{
  if (e.key === "Escape") closeTopOverlay();
});
window.__androidBack = closeTopOverlay;


function updateLocalClocks(){
  const el = document.getElementById("jst-clock");
  const msEl = document.getElementById("next-trip-milestone");
  if (!el) return;
  try {
    const now = new Date();
    const nowJp = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
    const hh = String(nowJp.getHours()).padStart(2, "0");
    const mm = String(nowJp.getMinutes()).padStart(2, "0");
    const ss = String(nowJp.getSeconds()).padStart(2, "0");
    el.textContent = `${hh}:${mm}:${ss}`;
    if (msEl) {
      const jpDay = Date.UTC(nowJp.getFullYear(), nowJp.getMonth(), nowJp.getDate());
      const depDay = Date.UTC(2026, 11, 27);
      const endDay = Date.UTC(2027, 0, 5);
      const diffDays = Math.round((depDay - jpDay) / 86400000);
      if (diffDays > 0) {
        msEl.textContent = `H-${diffDays} · Berangkat 27 Des 2026 (ZE603 15:20)`;
      } else if (jpDay <= endDay) {
        const tripDay = Math.round((jpDay - depDay) / 86400000) + 1;
        msEl.textContent = `Hari ke-${tripDay} dari 10 · ${DAYS[tripDay - 1]?.dt || ""} — ${DAYS[tripDay - 1]?.ti || ""}`;
      } else {
        msEl.textContent = `Perjalanan selesai 5 Jan 2027 · Otsukaresama!`;
      }
    }
  } catch (e) {
    el.textContent = "--:--:--";
  }
}
updateLocalClocks();
setInterval(updateLocalClocks, 1000);


const ZEN_SVG = {
  cal: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><circle cx="12" cy="15" r="1.5" fill="currentColor" stroke="none"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  rail: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 12h12M9 17l-2 4M15 17l2 4M9.5 8.5h.01M14.5 8.5h.01"/></svg>',
  bowl: '<svg viewBox="0 0 24 24"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 19h8M7 7l5-3 5 3"/></svg>',
  yen: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 8l3.5 4.5L15.5 8M12 12.5V17M8.5 13h7M8.5 15h7"/></svg>',
  kana: '<svg viewBox="0 0 24 24"><path d="M4 7h10M9 4c-.5 6-2.5 11-5 14M13 11h7M17 8v9c0 1.5-1 2.2-2.5 2"/></svg>',
  hotel: '<svg viewBox="0 0 24 24"><path d="M4 20V6l8-3 8 3v14"/><path d="M9 20v-5h6v5M9 10h.01M15 10h.01"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l1.5 12h-15L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 10-12h-7l1-8z"/></svg>',
  save: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2V5z"/><path d="M8 7h6"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4c0-.5 0-1 .1-1.5A8.5 8.5 0 1 0 21.5 14.4c-.5.1-1 .1-1.5.1z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  enso: '<svg viewBox="0 0 24 24"><path d="M18.5 6.5A8.5 8.5 0 1 0 20.4 13"/></svg>'
};
function zenIcon(name){
  return `<span class="zen-ico">${ZEN_SVG[name] || ZEN_SVG.enso}</span>`;
}


let deferredInstallPrompt = null;

const PNG_ICON_192 = "data:image/png;base64," + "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";
const PNG_ICON_512 = "data:image/png;base64," + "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";

function generateAppIconPng(size){
  return size >= 512 ? PNG_ICON_512 : PNG_ICON_192;
}
function _unused_canvas_icon(size){
  try {
    const cv = document.createElement("canvas");
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext("2d");
    if (!ctx) return "";
    ctx.fillStyle = "#F3EFE6";
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = "#1C1B18";
    ctx.lineWidth = Math.max(4, Math.round(size * 0.03));
    ctx.strokeRect(size * 0.07, size * 0.07, size * 0.86, size * 0.86);

    ctx.fillStyle = "#B6362B";
    const boxW = size * 0.44;
    const boxH = size * 0.44;
    const bx = (size - boxW) / 2;
    const by = size * 0.17;
    ctx.fillRect(bx, by, boxW, boxH);

    ctx.fillStyle = "#FAF7F0";
    ctx.font = `bold ${Math.round(size * 0.24)}px Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("冬", size / 2, by + boxH / 2 + 2);

    ctx.fillStyle = "#1C1B18";
    ctx.font = `bold ${Math.round(size * 0.13)}px sans-serif`;
    ctx.fillText("26 · 27", size / 2, size * 0.74);

    return cv.toDataURL("image/png");
  } catch (e) {
    return "";
  }
}

function setupPwaManifestAndSw(){
  const bar = document.getElementById("install-bar");
  const hint = document.getElementById("install-hint");
  if (IS_ANDROID_APP) { if (bar) bar.classList.remove("show"); return; }
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches
    || window.matchMedia("(display-mode: fullscreen)").matches || window.navigator.standalone;
  if (isStandalone) { if (bar) bar.classList.remove("show"); return; }
  if (location.protocol !== "http:" && location.protocol !== "https:") {
    if (bar) bar.classList.add("show");
    if (hint) hint.textContent = "Buka lewat tautan GitHub Pages (https://...) di Chrome agar tombol Instal langsung muncul, atau pasang versi APK.";
    return;
  }
  const probe = url => fetch(url, { cache: "no-store" }).then(r => r.ok).catch(() => false);
  Promise.all([probe("./manifest.json"), probe("./icon-192.png"), probe("./icon-512.png"), probe("./sw.js")])
    .then(([mOk, i1Ok, i5Ok, swOk]) => {
      if (mOk && !document.getElementById("pwa-manifest-link")) {
        const link = document.createElement("link");
        link.rel = "manifest"; link.id = "pwa-manifest-link"; link.href = "./manifest.json";
        document.head.appendChild(link);
      }
      if (i1Ok) {
        const ap = document.getElementById("apple-icon-link");
        if (ap) ap.href = "./icon-192.png";
      }
      if (swOk && "serviceWorker" in navigator
          && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
        navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(()=>{});
      }
      if (!bar) return;
      if (mOk && i1Ok && i5Ok && swOk) {
        bar.classList.add("show");
        if (hint) hint.innerHTML = "Status PWA: <strong>Siap diinstal</strong>. Buka menu Chrome (⋮) -> <strong>Instal aplikasi</strong>, atau ketuk tombol Instal App.";
      } else {
        bar.classList.add("show");
        if (hint) hint.textContent = "Versi web ini belum bisa diinstal (file PWA pendamping belum lengkap di server). Gunakan versi APK untuk aplikasi siap instal.";
      }
    });
}

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const bar = document.getElementById("install-bar");
  if (bar) bar.classList.add("show");
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  const bar = document.getElementById("install-bar");
  if (bar) bar.classList.remove("show");
  toast("Aplikasi terpasang ke layar utama");
});

function applyExitFilter(){
  const inp = document.getElementById("exit-filter-in");
  if (!inp) return;
  const q = (_exitFilter || "").toLowerCase().trim();
  document.querySelectorAll("#exits-list-wrap .exit-row-item").forEach(row => {
    row.style.display = !q || (row.dataset.search || "").includes(q) ? "" : "none";
  });
}
function renderAll(){
  setupPwaManifestAndSw();
  updateLocalClocks();
  renderTheme();
  const _today = tripDayToday();
  if (_today && !sessionStorage.getItem("jwfg_autoday")) {
    st.day = _today; sessionStorage.setItem("jwfg_autoday","1"); save();
  }
  renderHeroCarousel();
  renderSchedule();
  applyFuri();
  renderHariH();
  renderConflicts();
  renderPrep();
  renderPhotoGift();
  renderMap();
  initLastTrain();
  renderCachedWeather();
  renderPrayer();
  renderStamps();
  renderFood();
  renderBudget();
  renderSub();
  applyExitFilter();
  syncHeaderHeight();
  try { if (localStorage.getItem("jwfg_simple")==="1") { document.body.classList.add("simple-mode"); const sb=document.getElementById("simple-btn"); if(sb) sb.textContent="Mode Lengkap"; } } catch(e){}
  switchPage(st.page || "page-schedule");
}
document.getElementById("city-sel")?.addEventListener("change", ()=>{ renderCachedWeather(); renderPrayer(); });
setInterval(renderHariH, 60000);
document.addEventListener("change", e=>{
  const prepId = e.target?.dataset?.prep;
  if (prepId) { if (!st.prep) st.prep = {}; st.prep[prepId] = e.target.checked; save(); renderPrep(); }
  if (e.target?.id === "e-receipt" && e.target.files?.[0]) {
    const file = e.target.files[0];
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width*scale); cv.height = Math.round(img.height*scale);
      const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0,0,cv.width,cv.height);
      ctx.drawImage(img,0,0,cv.width,cv.height);
      window._receiptImg = cv.toDataURL("image/jpeg", 0.78);
      toast("Foto struk siap ditempel ke pengeluaran berikutnya");
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => toast("Foto struk gagal dibaca");
    img.src = URL.createObjectURL(file);
  }
});
renderAll();

/* ===== Tombol cepat kembali ke atas ===== */
(function initBackTop(){
  const btn = document.createElement("button");
  btn.id = "back-top";
  btn.type = "button";
  btn.textContent = "上";
  btn.title = "Kembali ke atas";
  btn.setAttribute("aria-label", "Kembali ke atas");
  document.body.appendChild(btn);
  const onScroll = () => btn.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  btn.addEventListener("click", () => {
    /* v3.15: kembali ke atas tenang saja */
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || document.body.classList.contains("battery-saver");
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();


/* ===== Paket Power: pencarian, sekarang, satu tangan, pengingat, ekspor, kompas, frasa, jurnal, hemat baterai, kunci Hari-H ===== */
(function(){
  const $=id=>document.getElementById(id);
  const parseT=t=>{const m=String(t||"").match(/(\d{1,2})[.:](\d{2})/);return m?+m[1]*60+ +m[2]:null;};
  const fmtMin=m=>String(Math.floor(m/60)).padStart(2,"0")+"."+String(m%60).padStart(2,"0");
  const jstNow=()=>new Date(Date.now()+9*3600*1000);
  const tripDay=()=>{const n=jstNow();const idx=Math.floor((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(2026,11,27))/86400000);return idx+1;};
  const nowMin=()=>{const n=jstNow();return n.getUTCHours()*60+n.getUTCMinutes();};
  const dayObj=d=>DAYS.find(x=>x.d===d)||DAYS[0];
  function nextSlot(){
    const td=tripDay(), nm=nowMin();
    if(td<1) return {day:1,slot:dayObj(1).slots[0],label:"Berangkat "+dayObj(1).dt};
    if(td>10) return {day:10,slot:null,label:"Perjalanan selesai"};
    const day=dayObj(td);
    const cur=day.slots.find(s=>{const a=parseT(s.t),b=parseT(String(s.t).split("-")[1]);return a!==null&&b!==null&&nm>=a&&nm<b;});
    const nxt=day.slots.find(s=>parseT(s.t)!==null&&parseT(s.t)>nm);
    return {day:td,cur,nxt,slot:nxt||cur,label:cur?"Sedang berjalan":(nxt?"Berikutnya":"Hari ini selesai")};
  }
  // --- UI injection ---
  const quick=$("quick-card");
  if(quick){
    const div=document.createElement("div");
    div.innerHTML=`
      <div style="display:flex;gap:7px;margin-top:9px;">
        <input type="search" id="global-search" placeholder="🔎 Cari: onsen, Zojoji, ¥800, sumpit…" style="flex:1;min-width:0;padding:9px;border:1.5px solid var(--ink);border-radius:3px;background:var(--paper);">
        <button type="button" class="btn btn-sm btn-hanko" id="now-btn">今 Sekarang</button>
      </div>
      <div id="search-results" style="margin-top:7px;"></div>
      <div id="now-card" style="margin-top:9px;"></div>
      <div class="quick-grid" style="margin-top:9px;">
        <button type="button" class="quick-btn" data-power="export"><span class="quick-jp">共有</span><span class="quick-id">Ekspor Hari Ini</span></button>
        <button type="button" class="quick-btn" data-power="compass"><span class="quick-jp">方位</span><span class="quick-id">Kompas Stasiun</span></button>
        <button type="button" class="quick-btn" data-power="phrase"><span class="quick-jp">言葉</span><span class="quick-id">Frasa Besar</span></button>
        <button type="button" class="quick-btn" data-power="journal"><span class="quick-jp">記録</span><span class="quick-id">Jurnal</span></button>
        <button type="button" class="quick-btn" data-power="battery"><span class="quick-jp">節電</span><span class="quick-id">Hemat Baterai</span></button>
        <button type="button" class="quick-btn" data-power="lock"><span class="quick-jp">当日</span><span class="quick-id">Kunci Hari-H</span></button>
        <button type="button" class="quick-btn" data-power="prevday"><span class="quick-jp">前日</span><span class="quick-id">Hari Sebelumnya</span></button>
        <button type="button" class="quick-btn" data-power="nextday"><span class="quick-jp">翌日</span><span class="quick-id">Hari Berikutnya</span></button>
      </div>
      <div id="power-panel" style="margin-top:9px;"></div>`;
    quick.appendChild(div);
  }
  const panel=()=>$("power-panel");
  function renderNow(){
    const el=$("now-card"); if(!el) return;
    const r=nextSlot(); const s=r.slot;
    if(!s){el.innerHTML=`<div class="note-box"><strong>今 ${esc(r.label)}</strong></div>`;return;}
    const start=parseT(s.t); const diff=start!==null?start-nowMin():null;
    el.innerHTML=`<div class="note-box" style="border-left-color:var(--shu,#C73E2E);">
      <strong>今 ${esc(r.label)} · D${String(r.day).padStart(2,"0")} ${esc(s.t)}</strong>
      ${diff!==null&&diff>0?`<span class="tag tag-red">${diff} menit lagi</span>`:""}
      <div style="font-weight:700;margin-top:3px;">${esc(s.n)}</div>
      <div style="font-size:12px;color:var(--sumi);">${esc(s.d||"")}</div>
      <div class="row" style="margin-top:7px;">
        <button type="button" class="btn btn-sm" data-act="ext" data-t="${esc(s.n)}" data-u="${esc(safeUrl(s.m))}">Peta</button>
        <button type="button" class="btn btn-sm btn-hanko" data-power="train">Kereta</button>
      </div></div>`;
  }
  renderNow(); setInterval(renderNow,60000);
  $("now-btn")?.addEventListener("click",()=>{const r=nextSlot();st.day=r.day;save();renderSchedule();renderNow();document.getElementById("now-card")?.scrollIntoView({behavior:"smooth",block:"center"});});
  // --- Search ---
  const index=[];
  DAYS.forEach(d=>d.slots.forEach(s=>index.push({kind:"Jadwal D"+d.d,title:s.n,sub:d.dt+" · "+s.t,text:(s.n+" "+s.d+" "+s.bt+" "+d.ti).toLowerCase(),day:d.d})));
  (typeof FOODS_FULL!=="undefined"?FOODS_FULL:[]).forEach(f=>index.push({kind:"Kuliner",title:f.n,sub:f.area+" · "+f.p,text:(f.n+" "+f.d+" "+f.tag).toLowerCase(),page:"page-food"}));
  $("global-search")?.addEventListener("input",e=>{
    const q=e.target.value.trim().toLowerCase(); const box=$("search-results");
    if(q.length<2){box.innerHTML="";return;}
    const hits=index.filter(x=>x.text.includes(q)||x.title.toLowerCase().includes(q)).slice(0,8);
    box.innerHTML=hits.length?hits.map((h,i)=>`<button type="button" class="btn btn-sm" style="display:block;width:100%;text-align:left;margin-bottom:5px;" data-hit="${index.indexOf(h)}"><strong>${esc(h.kind)}</strong> · ${esc(h.title)} <span style="color:var(--sumi);">${esc(h.sub)}</span></button>`).join(""):`<div style="font-size:12px;color:var(--sumi);">Tidak ditemukan. Coba kata lain.</div>`;
    box.querySelectorAll("[data-hit]").forEach(b=>b.addEventListener("click",()=>{
      const h=index[+b.dataset.hit];
      if(h.day){st.day=h.day;save();renderSchedule();document.getElementById("day-detail")?.scrollIntoView({behavior:"smooth"});}
      else if(h.page) switchPage(h.page);
    }));
  });
  // --- Journal ---
  const JKEY="jwfg_journal";
  const getJ=()=>{try{return JSON.parse(localStorage.getItem(JKEY)||"[]");}catch(e){return[];}};
  document.body.addEventListener("change",e=>{
    const el=e.target.closest('[data-act="done"]'); if(!el) return;
    const j=getJ(); const slot=DAYS.flatMap(d=>d.slots.map(s=>({...s,day:d.d}))).find(s=>s.id===el.dataset.id);
    j.push({at:new Date().toISOString(),id:el.dataset.id,name:slot?slot.n:el.dataset.id,day:slot?slot.day:st.day,done:el.checked});
    try{localStorage.setItem(JKEY,JSON.stringify(j.slice(-200)));}catch(err){}
  });
  // --- Reminder banner ---
  let reminded={};
  setInterval(()=>{
    const r=nextSlot(); if(!r.nxt) return;
    const diff=parseT(r.nxt.t)-nowMin();
    if(diff>0&&diff<=30&&!reminded[r.nxt.id]){reminded[r.nxt.id]=1;toast("⏰ "+diff+" menit lagi: "+r.nxt.n); if(navigator.vibrate)navigator.vibrate([120,60,120]);}
  },60000);
  // --- Power actions ---
  const STATIONS={ "古河 Koga":[36.19,139.71],"浅草 Asakusa":[35.71,139.80],"浜松町 Hamamatsucho":[35.66,139.76],"東京 Tokyo":[35.68,139.77],"上野 Ueno":[35.71,139.78],"成田空港 Narita":[35.77,140.39],"小田原 Odawara":[35.26,139.15],"日光 Nikko":[36.75,139.60] };
  function bearing(a,b,c,d){const r=x=>x*Math.PI/180;const y=Math.sin(r(d-b))*Math.cos(r(c));const x=Math.cos(r(a))*Math.sin(r(c))-Math.sin(r(a))*Math.cos(r(c))*Math.cos(r(d-b));return (Math.atan2(y,x)*180/Math.PI+360)%360;}
  function dist(a,b,c,d){const R=6371,r=x=>x*Math.PI/180;const h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
  const dirs=["Utara","Timur Laut","Timur","Tenggara","Selatan","Barat Daya","Barat","Barat Laut"];
  document.body.addEventListener("click",e=>{
    const b=e.target.closest("[data-power]"); if(!b) return;
    const act=b.dataset.power;
    if(act==="train"){switchPage("page-map");setTimeout(()=>document.getElementById("train-card")?.scrollIntoView({behavior:"smooth"}),120);}
    else if(act==="prevday"||act==="nextday"){st.day=Math.min(10,Math.max(1,st.day+(act==="nextday"?1:-1)));save();renderSchedule();document.getElementById("day-detail")?.scrollIntoView({behavior:"smooth"});}
    else if(act==="export"){
      const d=dayObj(st.day);
      const txt="JAPAN WINTER · D"+d.d+" "+d.dt+" "+d.w+"\n"+d.ti+"\nMenginap: "+d.stay+"\n\n"+d.slots.map(s=>s.t+"  "+s.n+"\n  "+s.d).join("\n\n");
      if(navigator.share){navigator.share({title:"Jadwal D"+d.d,text:txt}).catch(()=>{});}
      else if(typeof saveTextFile==="function"){saveTextFile("jadwal-hari-"+d.d+".txt","text/plain",txt);toast("Jadwal hari ini diekspor");}
    }
    else if(act==="compass"){
      panel().innerHTML=`<div class="note-box"><strong>方位 Kompas Stasiun</strong><div style="font-size:12px;color:var(--sumi);">Mengambil GPS…</div></div>`;
      if(!navigator.geolocation){panel().innerHTML=`<div class="note-box">GPS tidak tersedia di perangkat ini.</div>`;return;}
      navigator.geolocation.getCurrentPosition(pos=>{
        const la=pos.coords.latitude,lo=pos.coords.longitude;
        const rows=Object.entries(STATIONS).map(([n,[a,b]])=>({n,km:dist(la,lo,a,b),br:bearing(la,lo,a,b)})).sort((x,y)=>x.km-y.km);
        panel().innerHTML=`<div class="note-box"><strong>方位 Kompas Stasiun</strong>`+rows.map(r=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--rule);"><span>${esc(r.n)}</span><strong>${r.km.toFixed(1)} km · ${dirs[Math.round(r.br/45)%8]} ${Math.round(r.br)}°</strong></div>`).join("")+`<div style="font-size:11px;color:var(--sumi);margin-top:5px;">Jarak lurus dari GPS, bukan rute kereta.</div></div>`;
      },()=>{panel().innerHTML=`<div class="note-box">Izin lokasi ditolak. Aktifkan GPS untuk kompas stasiun.</div>`;},{timeout:8000});
    }
    else if(act==="phrase"){
      const phrases=[["豚肉は入っていますか？","Butaniku wa haitte imasu ka?","Apakah mengandung daging babi?"],["駅はどこですか？","Eki wa doko desu ka?","Stasiun di mana?"],["ありがとうございます","Arigatō gozaimasu","Terima kasih banyak"],["助けてください","Tasukete kudasai","Tolong bantu saya"],["いくらですか？","Ikura desu ka?","Berapa harganya?"],["トイレはどこですか？","Toire wa doko desu ka?","Toilet di mana?"]];
      panel().innerHTML=`<div class="note-box"><strong>言葉 Frasa Besar</strong><div style="font-size:11px;color:var(--sumi);">Ketuk frasa untuk memperbesar dan mendengar.</div>`+
        phrases.map(p=>`<button type="button" class="btn" style="display:block;width:100%;text-align:left;margin-top:6px;" data-phrase="${esc(p[0])}"><span style="font-size:20px;font-weight:800;">${esc(p[0])}</span><br><span style="font-size:12px;color:var(--sumi);">${esc(p[1])} · ${esc(p[2])}</span></button>`).join("")+`</div>`;
      panel().querySelectorAll("[data-phrase]").forEach(x=>x.addEventListener("click",()=>{
        panel().innerHTML=`<div class="note-box" style="text-align:center;padding:28px 12px;"><div style="font-size:42px;font-weight:800;line-height:1.3;">${esc(x.dataset.phrase)}</div></div>`;
        try{const u=new SpeechSynthesisUtterance(x.dataset.phrase);u.lang="ja-JP";speechSynthesis.speak(u);}catch(err){}
      }));
    }
    else if(act==="journal"){
      const j=getJ().slice(-20).reverse();
      panel().innerHTML=`<div class="note-box"><strong>記録 Jurnal Perjalanan</strong>`+(j.length?j.map(x=>`<div style="padding:4px 0;border-bottom:1px dashed var(--rule);font-size:12px;">${x.done?"✅":"↩️"} D${x.day} · ${esc(x.name)}<br><span style="color:var(--sumi);">${new Date(x.at).toLocaleString("id-ID")}</span></div>`).join(""):`<div style="font-size:12px;color:var(--sumi);">Belum ada catatan. Centang slot yang selesai, jurnal terisi otomatis.</div>`)+`</div>`;
    }
    else if(act==="battery"){
      const on=document.body.classList.toggle("battery-saver");
      try{localStorage.setItem("jwfg_battery",on?"1":"0");}catch(err){}
      toast(on?"節電 Mode hemat baterai aktif":"Mode hemat baterai mati");
    }
    else if(act==="lock"){
      const r=nextSlot(); const s=r.slot;
      const ov=document.createElement("div");
      ov.style.cssText="position:fixed;inset:0;z-index:200;background:#121210;color:#FAF7F0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;cursor:pointer;";
      ov.innerHTML=`<div style="font-size:15px;letter-spacing:.3em;">当日モード</div>
        <div style="font-size:64px;font-weight:800;margin:14px 0;">${s?esc(s.t):"—"}</div>
        <div style="font-size:26px;font-weight:700;line-height:1.4;">${s?esc(s.n):esc(r.label)}</div>
        <div style="font-size:15px;opacity:.75;margin-top:14px;">D${String(r.day).padStart(2,"0")} · ${esc(r.label)} · ketuk untuk keluar</div>`;
      ov.addEventListener("click",()=>ov.remove());
      document.body.appendChild(ov);
      if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
    }
  });
  try{if(localStorage.getItem("jwfg_battery")==="1")document.body.classList.add("battery-saver");}catch(e){}
})();


/* ===== Header Sambutan Istana Kaisar (一般参賀) ===== */
(function(){
  const quick=document.getElementById("quick-card");
  if(!quick) return;
  const div=document.createElement("div");
  div.innerHTML=`
    <div class="note-box" style="margin-top:10px;border-left-color:var(--shu,#C73E2E);background:linear-gradient(180deg,rgba(199,62,46,.06),transparent);">
      <div style="text-align:center;padding:6px 0 2px;">
        <div style="font-size:11px;letter-spacing:.35em;color:var(--sumi);">令和九年一月二日</div>
        <div style="font-family:var(--serif);font-size:30px;font-weight:800;line-height:1.25;margin:4px 0;">皇居 新年一般参賀</div>
        <div style="font-size:13px;font-weight:700;">Sambutan Tahun Baru Istana Kaisar</div>
        <div style="font-size:12px;color:var(--sumi);margin-top:4px;">
          Sabtu 2 Januari 2027 · Masuk Gerbang Utama Nijubashi 09.30–14.10<br>
          Penampilan Kaisar &amp; Permaisuri 10.10 · 11.00 · 11.50 · 13.30 · 14.20<br>
          Pilihanmu: <strong>penampilan pertama 10.10</strong>, antre dari 08.00 dari Hamamatsucho
        </div>
      </div>
      <div class="row" style="justify-content:center;margin-top:9px;">
        <button type="button" class="btn btn-sm btn-hanko" data-act="open-sanga-id">🗺️ Peta Bahasa Indonesia</button>
        <button type="button" class="btn btn-sm" data-act="ext" data-t="Peta Resmi Kunaicho" data-u="https://www.kunaicho.go.jp/wp-content/uploads/2026/11/sanga-map9.pdf">案内図 Peta Resmi (PDF)</button>
        <button type="button" class="btn btn-sm" id="palace-day7">Lihat Jadwal Hari 7</button>
      </div>
      <div style="font-size:11px;color:var(--sumi);text-align:center;margin-top:7px;">
        Tanpa tiket/reservasi · pemeriksaan tas · tas besar titip loker stasiun · East Gardens tutup
      </div>
    </div>`;
  quick.appendChild(div);
  document.getElementById("palace-day7")?.addEventListener("click",()=>{
    st.day=7; save(); renderSchedule();
    document.getElementById("day-detail")?.scrollIntoView({behavior:"smooth"});
  });
})();

/* ===== Langit hidup: cuaca asli + jam, ikon SVG, geser kartu ===== */
(function(){
  const sky=document.createElement("div"); sky.id="sky";
  sky.innerHTML='<div class="orb" id="sky-orb"></div><canvas id="sky-cv"></canvas>';
  document.body.prepend(sky);
  const cv=document.getElementById("sky-cv"),ctx=cv.getContext("2d");
  let mode="clear",parts=[];
  function size(){cv.width=innerWidth;cv.height=innerHeight;}
  size(); addEventListener("resize",size);
  function seed(){parts=[];const n=mode==="snow"?130:mode==="rain"?170:mode==="cloud"?26:70;
    for(let i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2.4+.7,s:Math.random()*1.6+.5,o:Math.random()*.7+.25});}
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(const p of parts){
      if(mode==="rain"){ctx.strokeStyle=`rgba(190,215,240,${p.o})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-3,p.y+16);ctx.stroke();p.y+=9*p.s;p.x-=1.2;}
      else if(mode==="snow"){ctx.fillStyle=`rgba(255,255,255,${p.o+.2})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r+1,0,7);ctx.fill();p.y+=p.s;p.x+=Math.sin(p.y/40)*.6;}
      else if(mode==="cloud"){ctx.fillStyle=`rgba(255,255,255,${p.o*.35})`;ctx.beginPath();ctx.ellipse(p.x,p.y,70*p.r,20*p.r,0,0,7);ctx.fill();p.x+=p.s*.25;}
      else{const night=document.body.dataset.sky==="night";ctx.fillStyle=night?`rgba(255,246,200,${p.o})`:`rgba(255,255,255,${p.o*.5})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r*.8,0,7);ctx.fill();p.y-=p.s*.12;}
      if(p.y>cv.height+20){p.y=-20;p.x=Math.random()*cv.width;}
      if(p.y<-20)p.y=cv.height+10;
      if(p.x>cv.width+90)p.x=-90;
    }
    requestAnimationFrame(draw);
  }
  function apply(code){
    const h=new Date().getHours();
    const phase=h>=5&&h<8?"dawn":h>=8&&h<16?"day":h>=16&&h<19?"dusk":"night";
    document.body.dataset.sky=phase;
    mode=[71,73,75,77,85,86].includes(code)?"snow":[51,53,55,61,63,65,80,81,82,95,96,99].includes(code)?"rain":[2,3,45,48].includes(code)?"cloud":"clear";
    const bg={dawn:"linear-gradient(180deg,#f6c9a8,#f9e8d8 55%,#fdf6ec)",day:"linear-gradient(180deg,#a8d4f0,#dff1fb 55%,#fdf8ee)",dusk:"linear-gradient(180deg,#e8907c,#f6c39a 55%,#fdf0e2)",night:"linear-gradient(180deg,#16233d,#2b3d5c 55%,#3d4a63)"};
    sky.style.background=mode==="rain"?"linear-gradient(180deg,#5d6f82,#93a5b5 60%,#c3ccd2)":mode==="snow"?"linear-gradient(180deg,#b9c9d9,#e6eef5 60%,#fbfcfe)":bg[phase];
    const orb=document.getElementById("sky-orb");
    const t=Math.min(1,Math.max(0,(h-6)/12));
    orb.style.left=(8+t*76)+"%"; orb.style.top=(phase==="night"?9:26-Math.sin(t*Math.PI)*16)+"%";
    orb.style.background=phase==="night"?"radial-gradient(circle at 38% 38%,#fdf6d8,#e8ddae)":"radial-gradient(circle at 40% 40%,#fff3b0,#f7b731)";
    orb.style.boxShadow=phase==="night"?"0 0 40px 10px rgba(250,240,190,.45)":"0 0 60px 22px rgba(247,183,49,.5)";
    orb.style.opacity=mode==="rain"||mode==="cloud"?.25:1;
    seed();
  }
  apply(0); draw();
  fetch("https://api.open-meteo.com/v1/forecast?latitude=35.68&longitude=139.69&current=weather_code")
    .then(r=>r.json()).then(d=>apply(d.current?.weather_code??0)).catch(()=>{});
  setInterval(()=>apply(mode==="snow"?71:mode==="rain"?61:mode==="cloud"?3:0),600000);

  /* Ikon SVG mengganti emoji/kanji besar tombol cepat */
  const ICONS={
    "Hari Ini":'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    "Jadwal":'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    "Kereta":'<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
    "Peta":'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    "Kuliner":'<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
    "Dana":'<circle cx="12" cy="12" r="9"/><path d="M8 7l4 5 4-5M12 12v6M9 15h6"/>',
    "Checklist":'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 12l2 2 4-4"/>',
    "Darurat":'<path d="M12 3l9 16H3zM12 10v4M12 17v.5"/>',
    "Ekspor Hari Ini":'<path d="M12 15V4M7 8l5-5 5 5M5 15v5h14v-5"/>',
    "Kompas Stasiun":'<circle cx="12" cy="12" r="9"/><path d="M15 9l-2 5-4 1 2-5z"/>',
    "Frasa Besar":'<path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/>',
    "Jurnal":'<path d="M6 3h13v18H6zM9 8h7M9 12h7"/>'
  };
  document.querySelectorAll("#quick-card .quick-btn").forEach(b=>{
    const label=b.textContent.trim().replace(/\s+/g," ");
    const key=Object.keys(ICONS).find(k=>label.includes(k));
    if(!key)return;
    b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[key]}</svg><span>${key}</span>`;
  });
  const hint=document.createElement("div"); hint.className="swipe-hint";
  hint.textContent="— geser kanan kiri —";
  document.querySelector("#quick-card .quick-grid")?.after(hint);
})();


/* Tombol melayang kanan bawah hanya #back-top (v3.5): tombol layar-penuh lama dihapus karena bertumpuk dengannya. Fullscreen tetap ada di tombol header. */








(function(){
  const heads=[document.getElementById("jp-masthead")||document.querySelector("h1,h2")].filter(Boolean);
  if(!heads.length)return;
  let card=heads[0];
  if(!document.getElementById("jp-masthead"))for(let i=0;i<6&&card.parentElement;i++){card=card.parentElement;if(card.getBoundingClientRect().height>220)break;}
  if(getComputedStyle(card).position==="static")card.style.position="relative";
  const old=document.getElementById("hero-weather");if(old)old.remove();
  const box=document.createElement("div");box.id="hero-weather";box.innerHTML='<canvas id="hero-cv"></canvas>';
  card.prepend(box);
  [...card.children].forEach(c=>{if(c!==box){c.style.position="relative";c.style.zIndex="1";}});
  const cv=document.getElementById("hero-cv"),x=cv.getContext("2d");
  let mode="clear",t=0;
  const m=new Date().getMonth()+1;
  const musim=m>=3&&m<=5?"semi":m>=6&&m<=8?"panas":m>=9&&m<=11?"gugur":"dingin";
  const drops=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),s:Math.random()*4+4}));
  const fall=Array.from({length:22},()=>({x:Math.random(),y:Math.random(),s:Math.random()*.0016+.0008,a:Math.random()*6}));
  function size(){cv.width=card.clientWidth;cv.height=card.clientHeight;}size();addEventListener("resize",size);
  function flower(px,py,r,col){x.fillStyle=col;for(let i=0;i<5;i++){const a=i/5*6.28;x.beginPath();x.arc(px+Math.cos(a)*r*.6,py+Math.sin(a)*r*.6,r*.55,0,7);x.fill();}x.fillStyle="#fff3c4";x.beginPath();x.arc(px,py,r*.3,0,7);x.fill();}
  function cloud(cx,cy,s,alpha){x.fillStyle="rgba(255,255,255,"+alpha+")";x.beginPath();
    x.ellipse(cx,cy,54*s,21*s,0,0,7);x.ellipse(cx+36*s,cy+6*s,40*s,17*s,0,0,7);
    x.ellipse(cx-38*s,cy+7*s,38*s,16*s,0,0,7);x.ellipse(cx+8*s,cy-13*s,36*s,18*s,0,0,7);x.fill();}
  function draw(){t++;const W=cv.width,H=cv.height;if(!W||!H){requestAnimationFrame(draw);return;}
    const hr=new Date().getHours(),night=hr<6||hr>=19,dusk=hr>=16&&hr<19;
    const skies=mode==="rain"?["#4a6076","#93a9bc"]:mode==="snow"?["#7e97ad","#dbe7f0"]:mode==="cloud"?["#7e97ad","#cfdde8"]:night?["#0d1830","#2a3d66"]:dusk?["#7a6bb5","#f2a65a"]:["#2f9be8","#a8ddf7"];
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,skies[0]);g.addColorStop(1,skies[1]);
    x.fillStyle=g;x.fillRect(0,0,W,H);
    const sx=W*.86,sy=H*.18;
    const glow=x.createRadialGradient(sx,sy,4,sx,sy,H*.34);
    glow.addColorStop(0,night?"rgba(253,246,216,.8)":"rgba(255,225,130,.95)");glow.addColorStop(1,"rgba(255,225,130,0)");
    x.fillStyle=glow;x.beginPath();x.arc(sx,sy,H*.34,0,7);x.fill();
    x.fillStyle=night?"#fdf6d8":"#ffd94d";x.beginPath();x.arc(sx,sy,H*.09,0,7);x.fill();
    if(night){x.fillStyle=skies[0];x.beginPath();x.arc(sx+H*.035,sy-H*.025,H*.075,0,7);x.fill();
      for(let i=0;i<60;i++){x.fillStyle="rgba(255,255,255,"+(.3+.7*Math.abs(Math.sin(t/26+i)))+")";x.fillRect((i*97)%W,(i*53)%(H*.6),2,2);}}
    cloud(((t*.5)%(W+240))-120,H*.2,Math.max(.5,W/640),.95);
    cloud(((t*.34+W*.55)%(W+240))-120,H*.36,Math.max(.4,W/820),.82);
    if(mode==="cloud"||mode==="rain")cloud(((t*.42+W*.3)%(W+240))-120,H*.48,Math.max(.45,W/720),.75);
    if(mode==="rain"){x.strokeStyle="rgba(220,238,255,.85)";x.lineWidth=2.2;x.lineCap="round";
      for(const d of drops){const dx=d.x*W,dy=d.y*H;x.beginPath();x.moveTo(dx,dy);x.lineTo(dx-3,dy+15);x.stroke();d.y+=d.s*.004;if(d.y>1.04){d.y=-.04;d.x=Math.random();}}}
    if(mode==="snow"){x.fillStyle="rgba(255,255,255,.92)";
      for(const d of drops){x.beginPath();x.arc(d.x*W,d.y*H,2.6,0,7);x.fill();d.y+=d.s*.0016;d.x+=Math.sin(d.y*30)*.0006;if(d.y>1.04){d.y=-.04;d.x=Math.random();}}}
    requestAnimationFrame(draw);
  }
  draw();
  function apply(code){mode=[71,73,75,77,85,86].includes(code)?"snow":[51,53,55,61,63,65,80,81,82,95,96,99].includes(code)?"rain":[2,3,45,48].includes(code)?"cloud":"clear";}
  function cuaca(lat,lon){fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current=weather_code").then(r=>r.json()).then(d=>apply((d.current&&d.current.weather_code)||0)).catch(()=>{});}
  if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>cuaca(p.coords.latitude.toFixed(3),p.coords.longitude.toFixed(3)),()=>cuaca(36.94,127.69),{timeout:6000,maximumAge:600000});
  else cuaca(36.94,127.69);
})();

/* ===== v3.7: pengingat itinerary native 30 menit sebelum slot =====
   Di dalam APK, daftar slot mendatang dikirim ke AndroidBridge agar alarm
   + notifikasi berbunyi walau aplikasi tertutup. Di browser biasa blok ini
   diam saja; toast pengingat dalam aplikasi tetap jalan seperti sebelumnya.
   Jam slot memakai zona waktu HP (Korea/Jepang sama-sama UTC+9). */
(function(){
  try{
    if(!(window.AndroidBridge && window.AndroidBridge.scheduleReminders)) return;
    const MONTHS={Jan:0,Feb:1,Mar:2,Apr:3,Mei:4,Jun:5,Jul:6,Agu:7,Sep:8,Okt:9,Nov:10,Des:11};
    const now=Date.now(), out=[];
    (typeof DAYS!=="undefined"?DAYS:[]).forEach(day=>{
      const m=String(day.dt||"").match(/(\d+)\s+([A-Za-z]+)\s+(\d{4})/);
      if(!m || !(m[2] in MONTHS)) return;
      (day.slots||[]).forEach(slot=>{
        const t=String(slot.t||"").match(/(\d{1,2})\.(\d{2})/);
        if(!t) return;
        const start=new Date(+m[3],MONTHS[m[2]],+m[1],+t[1],+t[2],0,0).getTime();
        const at=start-30*60000;
        if(at>now) out.push({id:String(slot.id||slot.n),at:at,
          title:"⏰ 30 menit lagi: "+slot.n,
          body:"Hari "+day.d+" · "+day.dt+" · mulai "+String(slot.t).split("-")[0]});
      });
    });
    window.AndroidBridge.scheduleReminders(JSON.stringify(out));
  }catch(e){}
})();

/* v3.10: pintu shoji/ryokan terbuka hanya saat aplikasi dibuka, tidak di tombol/pindah tab */
window.addEventListener("load",()=>{
  const g=document.getElementById("shoji-gate");
  if(!g) return;
  if(document.body.classList.contains("battery-saver")||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)){g.style.display="none";return;}
  setTimeout(()=>g.classList.add("open"),180);
  setTimeout(()=>{g.style.display="none";},1250);
});

/* ===== Jadwal interaktif bus pedesaan 51 Higashiyamata <-> Stasiun Koga =====
   JR Bus Kanto rute 51, revisi 3 Okt 2026, tarif ¥570, Suica/PASMO bisa.
   Format: [berangkat, tiba]. */
const BUS51 = {
  toKoga: {
    weekday: [["05:17","05:50"],["05:57","06:30"],["06:32","07:10"],["07:17","07:55"],["07:42","08:25"],["08:42","09:15"],["09:32","10:05"],["11:32","12:05"],["13:02","13:35"],["14:22","14:55"],["15:17","15:50"],["17:07","17:45"],["18:42","19:20"]],
    holiday: [["05:57","06:30"],["06:32","07:05"],["07:17","07:50"],["07:57","08:30"],["09:12","09:45"],["09:52","10:25"],["11:32","12:05"],["12:52","13:25"],["14:27","15:00"],["16:22","16:55"],["17:17","17:50"],["18:42","19:15"]]
  },
  toHigashi: {
    weekday: [["05:55","06:19"],["06:35","07:03"],["07:30","08:00"],["08:30","08:58"],["10:00","10:28"],["11:20","11:48"],["12:40","13:08"],["14:00","14:28"],["16:20","16:48"],["17:30","18:00"],["18:30","19:00"],["19:20","19:50"],["20:20","20:48"]],
    holiday: [["06:35","07:03"],["08:00","08:28"],["09:05","09:33"],["10:20","10:48"],["11:10","11:38"],["12:30","12:58"],["15:15","15:43"],["16:30","16:58"],["17:30","17:58"],["18:30","18:58"],["19:20","19:48"],["20:50","21:18"]]
  }
};
function renderBus51(){
  const dirEl=document.getElementById("bus51-dir"), dayEl=document.getElementById("bus51-day");
  const list=document.getElementById("bus51-list"), next=document.getElementById("bus51-next");
  if(!dirEl||!dayEl||!list) return;
  const rows=(BUS51[dirEl.value]||{})[dayEl.value]||[];
  const now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Tokyo"}));
  const mins=now.getHours()*60+now.getMinutes();
  let nextIdx=rows.findIndex(r=>{const p=r[0].split(":");return (+p[0])*60+(+p[1])>=mins;});
  list.innerHTML=rows.map((r,i)=>{
    const hot=i===nextIdx, past=nextIdx===-1||i<nextIdx;
    return `<span style="padding:6px 9px;border-radius:999px;font-size:12px;font-weight:${hot?900:700};border:1.5px solid ${hot?"var(--hanko)":"var(--line,#ccc)"};background:${hot?"var(--hanko)":"transparent"};color:${hot?"#fff":"inherit"};opacity:${past&&!hot?0.45:1};">${r[0]} → ${r[1]}${hot?" · berikutnya":""}</span>`;
  }).join("");
  if(next) next.textContent = nextIdx>=0
    ? "Bus berikutnya hari ini (JST): "+rows[nextIdx][0]+" → tiba "+rows[nextIdx][1]+" · ¥570"
    : "Bus hari ini sudah habis untuk arah/jenis hari ini. Terakhir: "+(rows.length?rows[rows.length-1][0]:"-")+".";
}
(function(){
  const dirEl=document.getElementById("bus51-dir"), dayEl=document.getElementById("bus51-day");
  if(!dirEl||!dayEl) return;
  const jst=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Tokyo"}));
  dayEl.value=(jst.getDay()===0||jst.getDay()===6)?"holiday":"weekday";
  dirEl.addEventListener("change",renderBus51);
  dayEl.addEventListener("change",renderBus51);
  renderBus51();
  setInterval(renderBus51,60000);
})();

/* ===== Buku Stempel Perjalanan (storytelling emaki + eki stamp/goshuin) =====
   Tiap hari selesai = satu stempel; 10 stempel membuka satu gambar gabungan.
   Kemajuan disimpan terpisah agar tidak mengganggu data aplikasi lain. */
const STAMP_BOOK = [
  ["Hari 1 · Daeso → Koga","Bab pembuka: menyeberang langit musim dingin, tiba di rumah kawan di Koga dan dijemput di stasiun.","到着","#c73e2e"],
  ["Hari 2 · Sungai Tone & Sekiyado","Hari tenang di tepi sungai, masak sambal bersama kawan, lalu berendam air panas.","古河","#33526b"],
  ["Hari 3 · Nikko Toshogu","Naik ke pegunungan: gerbang emas Yomeimon di antara cedar raksasa dan Jembatan Shinkyo.","日光","#b8860b"],
  ["Hari 4 · Pasar & Asakusa","Pagi di pasar ikan Toyosu/Tsukiji, siang berjalan di lorong tua Asakusa, sore Akihabara.","浅草","#2e6f8e"],
  ["Hari 5 · Lonceng Tahun Baru","Pindah ke Tokyo dan bertemu kawan — tujuan utamamu. Malamnya lonceng Zojo-ji menutup tahun.","除夜","#b6362b"],
  ["Hari 6 · Tahun Baru di Tokyo","Hari pertama tahun baru: kuil kucing Gotoku-ji dan doa awal tahun.","元日","#d96c85"],
  ["Hari 7 · Istana & Ginza","新年一般参賀 (Shinnen Ippan Sanga) di Istana Kekaisaran — tujuan keduamu setelah bertemu kawan. Stempel emas khusus bab ini.","皇居","#b8860b"],
  ["Hari 8 · Kamakura","Kota samurai tua: Buddha besar, kuil di bukit, dan angin laut.","鎌倉","#4a90b8"],
  ["Hari 9 · Hakone Onsen","Uap onsen di pegunungan, Fuji mengintip dari kejauhan.","箱根","#5b8c5a"],
  ["Hari 10 · Narita → Pulang","Bab penutup: ransel penuh cerita, stempel terakhir melengkapi gambar.","完結","#8c2f26"]
];
const SB_KEY="jwfg_stamp_book_v1";
function sbLoad(){ try{ const v=JSON.parse(localStorage.getItem(SB_KEY)||"[]"); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
function sbSave(v){ try{ localStorage.setItem(SB_KEY,JSON.stringify(v)); }catch(e){} }
function renderStampBook(){
  const wrap=document.getElementById("sb-stamps"); if(!wrap) return;
  const done=sbLoad();
  const story=document.getElementById("sb-story"), count=document.getElementById("sb-count"), btn=document.getElementById("sb-complete");
  const n=done.length, last=n?Math.max.apply(null,done):0;
  if(count) count.textContent=n+" / 10 stempel";
  if(story) story.innerHTML = n===0
    ? "<strong>Prolog.</strong> Buku ini masih kosong. Selesaikan Hari 1 untuk stempel pertamamu — tiap stempel membuka satu potong gambar besar di atas."
    : n<10 ? "<strong>"+STAMP_BOOK[last-1][0]+"</strong><br>"+STAMP_BOOK[last-1][1]
    : "<strong>完結 · Tamat.</strong><br>Sepuluh stempel menyatu: matahari terbit, Fuji bersalju, torii, sakura, lampion, dan salju — satu gambar utuh perjalananmu. Unduh sebagai kenang-kenangan.";
  wrap.innerHTML=STAMP_BOOK.map((d,i)=>{
    const got=done.includes(i+1);
    return `<button type="button" data-sb-day="${i+1}" title="${d[0]}" aria-label="Stempel ${d[0]}" style="width:52px;height:52px;border-radius:50%;cursor:pointer;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;border:2.5px ${got?"solid "+d[3]:"dashed #b9ac93"};color:${got?d[3]:"#a2937a"};transform:rotate(${got?((i%3)-1)*6:0}deg);"><span style="font-size:14px;line-height:1;">${got?d[2]:"？"}</span><span style="font-size:8.5px;line-height:1.2;">Hari ${i+1}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-sb-piece]").forEach(el=>{
    el.setAttribute("opacity", done.includes(+el.getAttribute("data-sb-piece")) ? "1" : "0.12");
  });
  if(btn){ btn.disabled=n>=10; btn.textContent=n<10?"Selesaikan hari berikutnya · Stempel!":"Buku selesai 🎉"; }
  wrap.querySelectorAll("[data-sb-day]").forEach(b=>b.addEventListener("click",()=>{
    const day=+b.getAttribute("data-sb-day"); let v=sbLoad();
    v=v.includes(day)?v.filter(x=>x!==day):v.concat(day).sort((a,b2)=>a-b2);
    sbSave(v); renderStampBook();
    if(typeof toast==="function") toast(v.includes(day)?"Stempel Hari "+day+" terkumpul!":"Stempel Hari "+day+" dibatalkan");
  }));
}
(function(){
  const btn=document.getElementById("sb-complete"), reset=document.getElementById("sb-reset"), dl=document.getElementById("sb-download");
  if(!btn) return;
  btn.addEventListener("click",()=>{
    let v=sbLoad(); const next=[1,2,3,4,5,6,7,8,9,10].find(d=>!v.includes(d));
    if(next){ v.push(next); v.sort((a,b)=>a-b); sbSave(v); renderStampBook();
      if(typeof toast==="function") toast("Stempel Hari "+next+" terkumpul!"); }
  });
  if(reset) reset.addEventListener("click",()=>{ sbSave([]); renderStampBook(); });
  if(dl) dl.addEventListener("click",()=>{
    const svg=document.getElementById("sb-svg"); if(!svg) return;
    const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download="buku-stempel-japan-winter.svg"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
  renderStampBook();
})();

/* ===== Konsep buku penuh: sampul, daftar bab, navigasi bab ===== */
const BOOK_CHAPTERS=[
  ["第一日 · 27 DES","Daeso → Koga"],["第二日 · 28 DES","Sungai Tone & Sekiyado"],
  ["第三日 · 29 DES","Nikko Toshogu"],["第四日 · 30 DES","Pasar & Asakusa"],
  ["第五日 · 31 DES","Bertemu Kawan & Lonceng Tahun Baru"],["第六日 · 1 JAN","Tahun Baru di Tokyo"],
  ["第七日 · 2 JAN","新年一般参賀 · Shinnen Ippan Sanga"],["第八日 · 3 JAN","Kamakura / Hakone"],
  ["第九日 · 4 JAN","Tokyo → Narita"],["第十日 · 5 JAN","Pulang"]
];
function renderBookChapter(){
  const k=document.getElementById("bc-kicker"); if(!k) return;
  const day=(typeof st!=="undefined"&&st.day)?st.day:1;
  const ch=BOOK_CHAPTERS[day-1], sb=STAMP_BOOK[day-1], done=sbLoad(), got=done.includes(day);
  k.textContent=ch[0];
  document.getElementById("bc-title").textContent=ch[1];
  document.getElementById("bc-story").textContent=sb[1];
  const stamp=document.getElementById("bc-stamp");
  stamp.textContent=got?sb[2]:"？";
  stamp.style.border="2.5px "+(got?"solid "+sb[3]:"dashed #b9ac93");
  stamp.style.color=got?sb[3]:"#a2937a";
  document.getElementById("bc-done").textContent=got?"Stempel terkumpul ✓":"Hari selesai · Cap stempel";
  document.getElementById("bc-prog").textContent="Bab "+day+" dari 10 · "+done.length+" stempel terkumpul";
}
function bookGo(day){
  day=Math.min(10,Math.max(1,day));
  if(typeof st!=="undefined"){ st.day=day; if(typeof save==="function") save(); }
  if(typeof renderSchedule==="function") renderSchedule();
  renderBookChapter(); renderStampBook();
  document.getElementById("book-chapter")?.scrollIntoView({behavior:"smooth",block:"start"});
}
(function(){
  const open=document.getElementById("book-open"); if(!open) return;
  open.addEventListener("click",()=>bookGo((typeof st!=="undefined"&&st.day)?st.day:1));
  const tocBtn=document.getElementById("book-toc"), toc=document.getElementById("book-toc-list");
  tocBtn?.addEventListener("click",()=>{
    const show=toc.style.display==="none";
    toc.style.display=show?"block":"none";
    if(show) toc.innerHTML=BOOK_CHAPTERS.map((c,i)=>
      `<button type="button" data-book-day="${i+1}" style="display:flex;justify-content:space-between;width:100%;text-align:left;padding:10px 12px;margin-bottom:6px;border:1px solid #d8c9a3;border-radius:10px;background:rgba(255,255,255,.55);cursor:pointer;color:#2b2620;"><span><strong>${c[0]}</strong> · ${c[1]}</span><span>${sbLoad().includes(i+1)?STAMP_BOOK[i][2]:"？"}</span></button>`).join("");
    toc.querySelectorAll("[data-book-day]").forEach(b=>b.addEventListener("click",()=>bookGo(+b.getAttribute("data-book-day"))));
  });
  document.getElementById("bc-prev")?.addEventListener("click",()=>bookGo(((typeof st!=="undefined"&&st.day)?st.day:1)-1));
  document.getElementById("bc-next")?.addEventListener("click",()=>bookGo(((typeof st!=="undefined"&&st.day)?st.day:1)+1));
  document.getElementById("bc-done")?.addEventListener("click",()=>{
    const day=(typeof st!=="undefined"&&st.day)?st.day:1; let v=sbLoad();
    v=v.includes(day)?v.filter(x=>x!==day):v.concat(day).sort((a,b)=>a-b);
    sbSave(v); renderBookChapter(); renderStampBook();
    if(typeof toast==="function") toast(v.includes(day)?"Stempel Bab "+day+" terkumpul!":"Stempel Bab "+day+" dibatalkan");
  });
  renderBookChapter();
  setInterval(renderBookChapter,1500);
})();

/* ===== Animasi interaktif cerita tiap bab (emaki/zen, ketuk adegan) ===== */
const BOOK_SCENES=[
 {cap:["Ketuk adegannya — pesawat menyeberang langit musim dingin.","Mendarat di Narita, kereta menuju Koga.","Di stasiun, kawan menunggu. Benang mulai dirajut lagi."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><circle cx="448" cy="42" r="22" fill="#c73e2e" opacity=".85"/><g class="sc-drift" fill="#d8d0bf"><ellipse cx="110" cy="48" rx="52" ry="12"/><ellipse cx="330" cy="34" rx="42" ry="10"/></g><g class="sc-float"><path d="M120 108 L400 78 L430 92 L160 126 L132 142 L150 118 Z" fill="#3a3630"/><path d="M250 96 L292 62 L308 64 L292 92 Z" fill="#6f675c"/></g><path d="M40 164 Q140 148 240 164 T440 164 T560 164" fill="none" stroke="#8a8172" stroke-width="2"/><text x="36" y="52" font-size="15" letter-spacing="6" fill="#9a9184">到着</text></svg>`},
 {cap:["Ketuk sungainya — Sungai Tone mengalir pelan.","Sekiyado di seberang, hari yang tenang.","Sore berendam, malam masak bersama kawan."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><path d="M330 128 L392 62 L454 128 Z" fill="#33526b" opacity=".8"/><rect x="384" y="44" width="16" height="22" fill="#3a3630"/><g class="sc-wave" fill="none" stroke="#2e6f8e" stroke-width="3" stroke-linecap="round"><path d="M-20 146 Q40 132 100 146 T220 146 T340 146 T460 146 T580 146"/><path d="M-20 168 Q40 154 100 168 T220 168 T340 168 T460 168 T580 168" opacity=".55"/></g><g class="sc-float"><circle cx="96" cy="76" r="20" fill="#c73e2e" opacity=".85"/></g><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">古河</text></svg>`},
 {cap:["Ketuk gerbangnya — Yomeimon berkilau di antara cedar.","Jembatan Shinkyo merah di atas sungai gunung.","Salju tipis, udara pegunungan yang jernih."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><g fill="#33526b" opacity=".75"><path d="M52 160 L84 52 L116 160 Z"/><path d="M404 160 L436 52 L468 160 Z"/></g><g class="sc-glow"><rect x="196" y="62" width="128" height="98" fill="#b8860b" opacity=".9"/><path d="M182 66 L260 30 L338 66 Z" fill="#8c2f26"/><rect x="242" y="104" width="36" height="56" fill="#3a3630"/></g><g fill="#fff"><circle class="sc-snow" cx="150" cy="34" r="4"/><circle class="sc-snow" cx="260" cy="22" r="3" style="animation-delay:1.2s"/><circle class="sc-snow" cx="370" cy="38" r="4" style="animation-delay:2s"/></g><path d="M40 172 Q260 150 480 172" fill="none" stroke="#b6362b" stroke-width="5"/><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">日光</text></svg>`},
 {cap:["Ketuk lampionnya — Kaminarimon menyala.","Pagi pasar ikan, siang lorong tua Asakusa.","Sore Akihabara, lalu pulang ke Koga."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><rect x="150" y="34" width="220" height="14" rx="6" fill="#3a3630"/><g class="sc-swing"><rect x="256" y="48" width="8" height="18" fill="#3a3630"/><ellipse cx="260" cy="104" rx="46" ry="40" fill="#b6362b"/><text x="260" y="114" text-anchor="middle" font-size="26" fill="#faf8f2" font-weight="700">雷門</text></g><g class="sc-glow" fill="#f4a259"><circle cx="110" cy="120" r="10"/><circle cx="410" cy="120" r="10"/></g><path d="M40 168 H480" stroke="#8a8172" stroke-width="2"/><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">浅草</text></svg>`},
 {cap:["Ketuk loncengnya — Joya no Kane berbunyi.","Malam terakhir tahun ini, bertemu kawan.","108 bunyi lonceng, tahun baru dimulai bersih."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><circle cx="448" cy="40" r="18" fill="#e8dfc8"/><rect x="180" y="26" width="160" height="12" rx="5" fill="#3a3630"/><g class="sc-swing"><rect x="256" y="38" width="8" height="16" fill="#3a3630"/><path d="M216 128 Q216 62 260 54 Q304 62 304 128 L316 146 H204 Z" fill="#6f675c"/><rect x="204" y="146" width="112" height="10" fill="#3a3630"/></g><g class="sc-glow" fill="#f4a259"><circle cx="110" cy="140" r="7"/><circle cx="410" cy="140" r="7"/></g><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">除夜</text></svg>`},
 {cap:["Ketuk kucingnya — maneki-neko melambai.","Hari pertama tahun baru, doa yang tenang.","Gotoku-ji dan barisan kucing keberuntungan."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><g class="sc-float"><ellipse cx="260" cy="122" rx="52" ry="44" fill="#faf8f2" stroke="#d8d0bf" stroke-width="2"/><circle cx="260" cy="72" r="34" fill="#faf8f2" stroke="#d8d0bf" stroke-width="2"/><path d="M234 52 L228 30 L250 42 Z M286 52 L292 30 L270 42 Z" fill="#faf8f2" stroke="#d8d0bf" stroke-width="2"/><circle cx="248" cy="70" r="4" fill="#3a3630"/><circle cx="272" cy="70" r="4" fill="#3a3630"/><ellipse cx="260" cy="82" rx="6" ry="4" fill="#e88ca0"/><g class="sc-swing"><ellipse cx="312" cy="76" rx="14" ry="24" fill="#faf8f2" stroke="#d8d0bf" stroke-width="2"/></g><circle cx="260" cy="122" r="13" fill="#b8860b"/></g><g fill="#e88ca0" opacity=".8"><circle cx="120" cy="60" r="12"/><circle cx="146" cy="46" r="9"/><circle cx="400" cy="56" r="11"/></g><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">元日</text></svg>`},
 {cap:["Ketuk balkonnya — bendera kecil berkibar.","新年一般参賀, Kaisar menyapa dari balkon Chowa-den.","Tujuan kedua tercapai, dengan tenang dan hormat."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><path d="M120 168 L190 92 L330 92 L400 168 Z" fill="#33526b" opacity=".85"/><rect x="176" y="70" width="168" height="26" fill="#3a3630"/><path d="M164 72 L260 40 L356 72 Z" fill="#6f675c"/><g class="sc-wave"><rect x="228" y="104" width="64" height="38" fill="#faf8f2"/><circle cx="260" cy="123" r="11" fill="#c73e2e"/></g><g class="sc-glow" fill="#b8860b"><circle cx="120" cy="60" r="5"/><circle cx="400" cy="60" r="5"/><circle cx="260" cy="26" r="5"/></g><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">皇居</text></svg>`},
 {cap:["Ketuk gelombangnya — angin laut Kamakura.","Buddha besar duduk tenang sejak berabad lalu.","Kuil di bukit, laut di kejauhan."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><g class="sc-float"><circle cx="260" cy="66" r="26" fill="#5b8c5a"/><path d="M196 160 Q210 96 260 92 Q310 96 324 160 Z" fill="#5b8c5a" opacity=".9"/></g><g class="sc-wave" fill="none" stroke="#2e6f8e" stroke-width="3" stroke-linecap="round"><path d="M-20 168 Q40 154 100 168 T220 168 T340 168 T460 168 T580 168"/></g><circle cx="440" cy="44" r="20" fill="#c73e2e" opacity=".85"/><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">鎌倉</text></svg>`},
 {cap:["Ketuk uapnya — onsen Hakone mengepul.","Fuji mengintip dari kejauhan, bersalju.","Berendam, badan hangat, hati pelan."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><path d="M110 150 L260 44 L410 150 Z" fill="#33526b" opacity=".85"/><path d="M218 78 L260 44 L302 78 L282 92 L260 80 L238 92 Z" fill="#fff"/><g fill="none" stroke="#a79c8a" stroke-width="4" stroke-linecap="round"><path class="sc-steam" d="M190 166 q-8-14 0-26"/><path class="sc-steam" d="M260 168 q-8-14 0-26" style="animation-delay:1s"/><path class="sc-steam" d="M330 166 q-8-14 0-26" style="animation-delay:2s"/></g><ellipse cx="260" cy="172" rx="170" ry="12" fill="#2e6f8e" opacity=".55"/><text x="36" y="44" font-size="15" letter-spacing="6" fill="#9a9184">箱根</text></svg>`},
 {cap:["Ketuk adegannya — bab penutup dimulai.","Ransel penuh cerita, stempel terakhir menanti.","Benang yang terputus, kini terajut lagi."],
  svg:`<svg viewBox="0 0 520 190" style="width:100%;height:auto;display:block"><circle cx="260" cy="92" r="52" fill="none" stroke="#3a3630" stroke-width="5" stroke-linecap="round" stroke-dasharray="300 40" opacity=".85" class="sc-float"/><circle cx="260" cy="92" r="9" fill="#b6362b"/><g class="sc-drift" fill="#d8d0bf"><ellipse cx="110" cy="52" rx="46" ry="11"/><ellipse cx="410" cy="140" rx="52" ry="12"/></g><text x="260" y="172" text-anchor="middle" font-size="15" letter-spacing="8" fill="#9a9184">完結</text></svg>`}
];
let bcSceneTap=0, bcSceneDay=0;
function renderBookScene(){
  const box=document.getElementById("bc-scene"); if(!box) return;
  const day=(typeof st!=="undefined"&&st.day)?st.day:1;
  if(day!==bcSceneDay){ bcSceneDay=day; bcSceneTap=0; }
  const sc=BOOK_SCENES[day-1];
  box.innerHTML=sc.svg;
  const cap=document.getElementById("bc-scene-cap");
  if(cap) cap.textContent=sc.cap[Math.min(bcSceneTap,sc.cap.length-1)];
}
(function(){
  const box=document.getElementById("bc-scene"); if(!box) return;
  const tap=()=>{ bcSceneTap++; renderBookScene(); box.classList.remove("sc-tapped"); void box.offsetWidth; box.classList.add("sc-tapped"); };
  box.addEventListener("click",tap);
  box.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); tap(); } });
  renderBookScene();
  setInterval(renderBookScene,1500);
})();

/* ===== Siluet jalur subway & shinkansen interaktif (warna resmi jalur) ===== */
const RAIL_LINES=[
 {id:"yamanote",name:"JR Yamanote Line",jp:"山手線",color:"#80c241",info:"Lingkaran hijau JR mengelilingi pusat Tokyo: Ueno, Akihabara, Tokyo, Hamamatsucho, Shinagawa, Shibuya, Shinjuku, Ikebukuro.",d:"M289 99 L280 122 L267 148 L245 187 L207 227 L129 183 L127 134 L149 76 L220 62 Z",stations:[[289,99,"Ueno"],[280,122,"Akihabara"],[267,148,"Tokyo"],[245,187,"Hamamatsucho"],[207,227,"Shinagawa"],[129,183,"Shibuya"],[127,134,"Shinjuku"],[149,76,"Ikebukuro"]]},
 {id:"chuo",name:"JR Chuo Line",jp:"中央線",color:"#f15a22",info:"Garis oranye membelah lingkaran Yamanote dari Tokyo ke Shinjuku lalu ke barat.",d:"M40 134 L127 134 L200 140 L267 148 L340 146",stations:[[127,134,"Shinjuku"],[267,148,"Tokyo"]]},
 {id:"ginza",name:"Tokyo Metro Ginza Line",jp:"銀座線",color:"#f39700",info:"Jalur subway tertua Jepang (1927), oranye: Shibuya – Ginza – Ueno – Asakusa. Berguna untuk Bab Asakusa.",d:"M129 183 L190 172 L262 162 L282 144 L289 99 L333 102",stations:[[129,183,"Shibuya"],[262,162,"Ginza"],[289,99,"Ueno"],[333,102,"Asakusa"]]},
 {id:"marunouchi",name:"Tokyo Metro Marunouchi Line",jp:"丸ノ内線",color:"#e60012",info:"Jalur merah melengkung: Ikebukuro – Tokyo – Ginza – Shinjuku.",d:"M149 76 L220 96 L267 148 L262 162 L200 158 L127 134",stations:[[149,76,"Ikebukuro"],[267,148,"Tokyo"],[262,162,"Ginza"],[127,134,"Shinjuku"]]},
 {id:"asakusa",name:"Toei Asakusa Line",jp:"浅草線",color:"#e85298",info:"Jalur rose Toei: Asakusa – Nihombashi – Sengakuji – Nishi-magome, tersambung ke arah bandara.",d:"M333 102 L282 144 L245 187 L209 212",stations:[[333,102,"Asakusa"],[282,144,"Nihombashi"],[209,212,"Sengakuji"]]},
 {id:"oedo",name:"Toei Oedo Line",jp:"大江戸線",color:"#b6007a",info:"Lingkaran magenta Toei, berguna ke Daimon/Zojo-ji dan Ryogoku.",d:"M127 134 L149 76 L240 70 L322 126 L245 187 L170 190 Z",stations:[[127,134,"Shinjuku"],[322,126,"Ryogoku"],[235,185,"Daimon"]]},
 {id:"tohoku",name:"Tohoku Shinkansen",jp:"東北新幹線",color:"#2e7d6b",info:"Shinkansen ke utara dari Tokyo/Ueno lewat Omiya dan Utsunomiya — arah Nikko dan Koga-mu.",d:"M267 148 L289 99 L250 40 L300 12",stations:[[267,148,"Tokyo"],[289,99,"Ueno"],[300,12,"→ Omiya · Utsunomiya"]]},
 {id:"utsunomiya",name:"JR Utsunomiya Line",jp:"宇都宮線",color:"#f68b1e",info:"Jalur utama perjalananmu: Ueno – Omiya – Koga – Oyama – Utsunomiya, lanjut Nikko Line.",d:"M289 99 L240 44 L190 14",stations:[[289,99,"Ueno"],[190,14,"→ Koga · Oyama"]]},
 {id:"keisei",name:"Keisei Main Line",jp:"京成本線",color:"#1b4f9c",info:"Keisei-Ueno ke Narita Airport — jalur tiba dan pulangmu.",d:"M283 102 L380 92 L500 84",stations:[[283,102,"Keisei-Ueno"],[470,86,"→ Narita Airport"]]}
];
let railActive="yamanote";
function renderRailBg(){
  const box=document.getElementById("rail-bg"); if(!box) return;
  const paths=RAIL_LINES.map(l=>{
    const on=l.id===railActive;
    const dots=l.stations.map(s=>`<circle cx="${s[0]}" cy="${s[1]}" r="${on?5:3.5}" fill="#faf8f2" stroke="${l.color}" stroke-width="2.5"/>${on?`<text x="${s[0]+8}" y="${s[1]-7}" font-size="11" fill="#3a3630">${s[2]}</text>`:""}`).join("");
    return `<path id="rail-${l.id}" d="${l.d}" fill="none" stroke="${l.color}" stroke-width="${on?6:3}" stroke-linecap="round" opacity="${on?0.95:0.28}" style="cursor:pointer" data-rail="${l.id}"><title>${l.name}</title></path>${dots}${on?`<circle r="6" fill="${l.color}" stroke="#fff" stroke-width="2"><animateMotion dur="7s" repeatCount="indefinite" path="${l.d}"/></circle>`:""}`;
  }).join("");
  box.innerHTML=`<svg viewBox="0 0 520 230" style="width:100%;height:auto;display:block;background:radial-gradient(circle at 50% 45%,#fffdf6,#f3ecdb)">${paths}<text x="26" y="222" font-size="11" letter-spacing="4" fill="#a79c8a">TOKYO · KANTO</text></svg>`;
  box.querySelectorAll("[data-rail]").forEach(p=>p.addEventListener("click",()=>{railActive=p.getAttribute("data-rail");renderRailBg();}));
  const l=RAIL_LINES.find(x=>x.id===railActive);
  const info=document.getElementById("rail-info");
  if(info&&l) info.innerHTML=`<strong style="color:${l.color}">${l.jp} · ${l.name}</strong><br>${l.info}`;
  const chips=document.getElementById("rail-chips");
  if(chips) chips.innerHTML=RAIL_LINES.map(x=>`<button type="button" data-rail-chip="${x.id}" style="border:1.5px solid ${x.color};color:${x.id===railActive?"#fff":x.color};background:${x.id===railActive?x.color:"transparent"};border-radius:999px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer;">${x.jp}</button>`).join("");
  chips?.querySelectorAll("[data-rail-chip]").forEach(b=>b.addEventListener("click",()=>{railActive=b.getAttribute("data-rail-chip");renderRailBg();}));
}
renderRailBg();

