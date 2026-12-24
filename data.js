/* Isi situs: kata, cerita, gambar mewarnai, dan lagu. */
// huruf: [nama gambar, tulisan, suku kata]
const HURUF = {
  A: ['ayam', 'Ayam', 'a-yam'], B: ['bola', 'Bola', 'bo-la'], C: ['cicak', 'Cicak', 'ci-cak'], D: ['daun', 'Daun', 'da-un'],
  E: ['ember', 'Ember', 'em-ber'], F: ['flamingo', 'Flamingo', 'fla-mi-ngo'], G: ['gajah', 'Gajah', 'ga-jah'], H: ['harimau', 'Harimau', 'ha-ri-mau'],
  I: ['ikan', 'Ikan', 'i-kan'], J: ['jeruk', 'Jeruk', 'je-ruk'], K: ['kucing', 'Kucing', 'ku-cing'], L: ['lebah', 'Lebah', 'le-bah'],
  M: ['matahari', 'Matahari', 'ma-ta-ha-ri'], N: ['nanas', 'Nanas', 'na-nas'], O: ['ombak', 'Ombak', 'om-bak'], P: ['payung', 'Payung', 'pa-yung'],
  Q: ['quokka', 'Quokka', 'quok-ka'], R: ['rumah', 'Rumah', 'ru-mah'], S: ['semangka', 'Semangka', 'se-mang-ka'], T: ['topi', 'Topi', 'to-pi'],
  U: ['ular', 'Ular', 'u-lar'], V: ['vas', 'Vas', 'vas'], W: ['wortel', 'Wortel', 'wor-tel'], X: ['xilofon', 'Xilofon', 'xi-lo-fon'],
  Y: ['yoyo', 'Yoyo', 'yo-yo'], Z: ['zebra', 'Zebra', 'zeb-ra']
};
const BILANGAN = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas', 'tiga belas', 'empat belas', 'lima belas', 'enam belas', 'tujuh belas', 'delapan belas', 'sembilan belas', 'dua puluh'];
// benda yang dihitung: [nama gambar, kata penggolong]
const HITUNG = [['ayam', 'ekor'], ['ikan', 'ekor'], ['jeruk', 'buah'], ['bola', 'buah'], ['lebah', 'ekor'], ['nanas', 'buah'], ['kucing', 'ekor'], ['wortel', 'buah'], ['gajah', 'ekor'], ['topi', 'buah']];

const PALET = [['merah', '#e5383b'], ['jingga', '#ff8a1f'], ['kuning', '#ffd23f'], ['hijau muda', '#8fd14f'], ['hijau', '#2f9e5b'], ['biru muda', '#7fd6f5'], ['biru', '#1479c9'], ['ungu', '#8a4fc4'], ['merah muda', '#ff8fb1'], ['cokelat', '#a0693a'], ['abu-abu', '#9aa3b5'], ['putih', '#ffffff']];

/* Gambar mewarnai, kanvas 400 x 300. Tiap elemen class="r" adalah satu bagian.
   Jangan mengubah urutannya: warna simpanan anak merujuk pada nomor urut bagian. */
const t = d => `<path d="${d}" fill="none" stroke="#1d2433" stroke-width="3" stroke-linecap="round" pointer-events="none"/>`;
const titik = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d2433" pointer-events="none"/>`;
const MEWARNAI = [
  ['Kupu-kupu', `<rect class="r" width="400" height="300"/><path class="r" d="M194 140C170 40 70 10 40 60c-22 40 20 104 150 96z"/><path class="r" d="M206 140C230 40 330 10 360 60c22 40-20 104-150 96z"/><path class="r" d="M192 158C110 150 70 190 92 238c22 40 90 24 102-60z"/><path class="r" d="M208 158c82-8 122 32 100 80-22 40-90 24-102-60z"/><circle class="r" cx="96" cy="82" r="27"/><circle class="r" cx="304" cy="82" r="27"/><path class="r" d="M150 126c-14-20-8-40 6-44 14 10 20 30 16 48z"/><path class="r" d="M250 126c14-20 8-40-6-44-14 10-20 30-16 48z"/><circle class="r" cx="134" cy="210" r="20"/><circle class="r" cx="266" cy="210" r="20"/><path class="r" d="M188 118h24c8 40 6 100-12 134-18-34-20-94-12-134z"/><circle class="r" cx="200" cy="102" r="20"/>${t('M192 84C186 60 176 50 160 48M208 84c6-24 16-34 32-36M190 152h20M188 180h24M192 208h16M193 108c4 5 10 5 14 0')}${titik(193, 99, 3)}${titik(207, 99, 3)}`],
  ['Laut', `<rect class="r" width="400" height="300"/><path class="r" d="M0 262c60-26 120 6 190-8s140-24 210 2v44H0z"/><path class="r" d="M116 130L44 74c-6 34 2 48 14 60-14 12-22 28-14 62z"/><path class="r" d="M150 88c20-46 74-44 92-20l-12 34zM156 176c10 34 54 34 70 14l-14-28z"/><path class="r" d="M96 132c40-74 150-80 196 0-46 78-156 74-196 0z"/><path class="r" d="M158 84c-22 30-22 66 0 96 10 5 22 8 32 9-22-36-22-78 0-114-12 1-22 4-32 9z"/><path class="r" d="M212 136c18 0 18 26 0 30 6-10 6-20 0-30z"/><path class="r" d="M352 270c-34-30 10-60-14-96 34 14 24 40 30 56 2-20 14-30 24-34-10 40 4 50-14 76z"/><path class="r" d="M30 270c-14-26 12-40 0-66 26 16 16 36 22 66z"/><path class="r" d="M120 246l8 14 17 2-12 12 3 17-16-8-15 8 3-17-13-12 18-2z"/><circle class="r" cx="318" cy="84" r="12"/><circle class="r" cx="340" cy="50" r="17"/><circle class="r" cx="312" cy="24" r="9"/>${titik(256, 118, 7)}${t('M286 146c-8 7-16 7-24 3')}`],
  ['Kampung', `<rect class="r" width="400" height="300"/><circle class="r" cx="66" cy="58" r="32"/><path class="r" d="M0 190L90 96l70 74 66-90 174 118v20H0z"/><path class="r" d="M0 206c120-22 280-22 400 0v94H0z"/><path class="r" d="M130 160h150v88H130z"/><path class="r" d="M106 166L148 100h114l42 66z"/><path class="r" d="M188 186h36v62h-36z"/><path class="r" d="M144 186h30v30h-30z"/><path class="r" d="M238 186h30v30h-30z"/><path class="r" d="M170 300c0-22 18-30 18-52h36c0 24 24 32 28 52z"/><path class="r" d="M332 250c6-30 6-58-2-88h14c10 28 12 58 10 88z"/><path class="r" d="M336 164c-14-26-40-26-54-4 18-8 38-6 54 4zM336 164c14-28 44-26 56 0-20-8-38-8-56 0zM336 164c-22 0-36 14-38 38 12-16 24-28 38-38zM336 164c22 2 36 16 36 40-10-18-22-32-36-40z"/><path class="r" d="M20 262c-12-10-4-26 10-22 2-16 26-16 28 0 14-4 22 12 10 22z"/><path class="r" d="M270 54c-22 0-22-24-2-24 2-20 30-22 36-6 16-6 28 6 24 16 16 0 16 14 2 14z"/>${t('M159 186v30M144 201h30M253 186v30M238 201h30')}${titik(215, 218, 3)}`],
  ['Perahu', `<rect class="r" width="400" height="300"/><circle class="r" cx="330" cy="62" r="34"/><path class="r" d="M194 34v150H84z"/><path class="r" d="M210 54l92 130h-92z"/><path class="r" d="M194 34h14v166h-14z"/><path class="r" d="M208 34l44 12-44 14z"/><path class="r" d="M62 196h276c-10 40-32 62-60 62H120c-30 0-50-22-58-62z"/><path class="r" d="M66 212h268l-8 20H74z"/><circle class="r" cx="140" cy="245" r="9"/><circle class="r" cx="200" cy="245" r="9"/><circle class="r" cx="260" cy="245" r="9"/><path class="r" d="M0 250c34-18 50 12 84 0s50-14 84 0 50 14 84 0 50-14 84 0 40 8 64 0v50H0z"/><path class="r" d="M24 74c-18 0-18-22 0-22 2-18 28-20 32-4 16-6 24 8 20 14 14 0 14 12 2 12z"/>${t('M280 110c8-10 16-8 18 0 4-8 12-10 18 0M250 88c6-8 12-6 14 0 3-6 9-8 14 0M20 280c20-8 34 6 54 0M160 282c20-8 34 6 54 0M300 280c20-8 34 6 54 0')}`],
  ['Kura-kura', `<rect class="r" width="400" height="300"/><path class="r" d="M0 226c110-20 290-20 400 0v74H0z"/><path class="r" d="M96 190L52 214l50 4z"/><path class="r" d="M112 200h44l-4 50h-38zM242 200h44l-2 50h-38z"/><path class="r" d="M286 196c20-10 22-40 30-58 14-28 62-18 58 16-4 34-40 52-88 64z"/><path class="r" d="M84 204C84 110 134 66 194 66s112 46 112 138z"/><path class="r" d="M194 92l34 24v40l-34 24-34-24v-40z"/><path class="r" d="M160 116l-28-18c-20 18-32 42-36 72l64-14z"/><path class="r" d="M228 116l28-18c22 18 34 42 38 72l-66-14z"/><path class="r" d="M78 194h234c10 0 10 20 0 20H78c-10 0-10-20 0-20z"/><circle class="r" cx="60" cy="52" r="28"/><path class="r" d="M352 252c-4-20 4-34 20-44 8 18 6 32-6 46zM346 254c-14-6-24-18-24-32 16 4 24 14 28 30z"/>${titik(350, 144, 5)}${t('M340 166c10 4 20 2 26-4')}`],
  ['Bunga', `<rect class="r" width="400" height="300"/><path class="r" d="M194 150h12v120h-12z"/><path class="r" d="M196 250c-20-50-60-54-92-46 14 40 50 58 92 46zM204 230c20-46 60-50 92-42-14 40-50 56-92 42z"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse class="r" cx="200" cy="54" rx="28" ry="38" transform="rotate(${a} 200 112)"/>`).join('')}<circle class="r" cx="200" cy="112" r="30"/><path class="r" d="M0 262c130-20 270-20 400 0v38H0z"/><circle class="r" cx="52" cy="52" r="30"/><path class="r" d="M330 96c-26-34 10-54 22-14zM352 82c14-38 48-14 18 14z"/><ellipse class="r" cx="346" cy="104" rx="32" ry="20"/><path class="r" d="M334 86c-6 12-6 24 0 36h14c-6-12-6-26 0-38z"/>${titik(366, 100, 4)}${titik(190, 106, 4)}${titik(210, 106, 4)}${t('M188 120c6 9 18 9 24 0M376 90c4-8 8-10 14-10')}`]
];

/* Cerita. latar: siang, hujan, sore, malam. isi: [gambar, x, y, ukuran, arah] pada kanvas 400 x 240 */
const CERITA = [
  { judul: 'Layang-Layang Kiko', ket: 'Tentang meminta tolong', hlm: [
    ['siang', [['matahari', 14, 10, 62], ['kucing', 130, 120, 95], ['layang', 250, 22, 88]], 'Kiko si kucing punya layang-layang baru. Warnanya merah, kuning, dan biru.'],
    ['siang', [['awan', 30, 10, 80], ['kelapa', 225, 20, 190], ['layang', 270, 6, 70], ['kucing', 70, 125, 90]], 'Wus! Angin bertiup kencang. Layang-layang Kiko tersangkut di pohon kelapa.'],
    ['siang', [['kelapa', 250, 20, 190], ['layang', 295, 6, 70], ['kucing', 200, 100, 80], ['awan', 40, 20, 80]], 'Kiko melompat sekali. Kiko melompat dua kali. Tetap tidak sampai.'],
    ['siang', [['gajah', 30, 90, 135], ['kucing', 205, 130, 82], ['awan', 280, 14, 80]], '“Gajah, maukah kamu menolongku?” tanya Kiko. “Tentu mau!” jawab Gajah.'],
    ['siang', [['kelapa', 235, 20, 190], ['gajah', 90, 80, 150], ['kucing', 118, 54, 66], ['layang', 200, 20, 60]], 'Kiko naik ke punggung Gajah. Hap! Layang-layangnya dapat.'],
    ['sore', [['layang', 285, 10, 85], ['gajah', 40, 100, 130], ['kucing', 185, 125, 88]], '“Terima kasih, Gajah!” kata Kiko. Lalu mereka bermain bergantian sampai sore.']
  ], tanya: 'Pernahkah kamu meminta tolong kepada teman? Apa yang kamu katakan sesudahnya?' },
  { judul: 'Lebah dan Hujan', ket: 'Tentang rasa takut', hlm: [
    ['siang', [['bunga', 40, 110, 105], ['bunga', 270, 120, 95], ['lebah', 150, 60, 92]], 'Lala si lebah suka mengunjungi bunga. Setiap pagi ia terbang ke taman.'],
    ['hujan', [['mendung', 30, 4, 110], ['mendung', 240, 0, 120], ['lebah', 150, 100, 85]], 'Tiba-tiba langit gelap. Tik, tik, tik. Hujan turun, dan Lala takut.'],
    ['hujan', [['mendung', 250, 0, 120], ['rumah', 14, 90, 135], ['ayam', 230, 120, 95, -1], ['lebah', 160, 80, 60]], '“Aku takut suara hujan,” kata Lala pelan. Ayam mendengarkan dengan sabar.'],
    ['hujan', [['mendung', 10, 0, 110], ['payung', 145, 40, 160], ['ayam', 150, 128, 88], ['lebah', 235, 115, 58]], 'Ayam membuka payung. “Takut itu tidak apa-apa. Ayo kita dengarkan bersama.”'],
    ['hujan', [['payung', 90, 40, 160], ['ayam', 92, 128, 88], ['lebah', 178, 115, 58], ['bunga', 300, 125, 90]], 'Tik, tik, tik. Ternyata bunyinya seperti lagu. Bunga-bunga pun ikut minum.'],
    ['siang', [['matahari', 160, 6, 80], ['bunga', 20, 120, 95], ['bunga', 300, 115, 100], ['ayam', 215, 135, 80, -1], ['lebah', 120, 100, 75]], 'Hujan reda. Lala tersenyum. “Besok, kalau hujan lagi, aku tahu harus bagaimana.”']
  ], tanya: 'Apa yang membuatmu takut? Siapa yang bisa menemanimu saat kamu takut?' },
  { judul: 'Semangka Raksasa', ket: 'Tentang berbagi', hlm: [
    ['siang', [['semangka', 110, 70, 175], ['ular', 20, 125, 90]], 'Ular menemukan semangka di kebun. Semangka itu besar sekali!'],
    ['siang', [['semangka', 180, 80, 165], ['ular', 60, 110, 105]], '“Ini semua untukku,” kata Ular. Ia makan, makan, dan makan.'],
    ['siang', [['ular', 60, 85, 135], ['semangka', 215, 95, 140]], 'Aduh! Perut Ular jadi sakit. Semangkanya masih banyak sekali.'],
    ['siang', [['harimau', 20, 105, 100], ['quokka', 140, 115, 100], ['zebra', 265, 105, 105]], 'Harimau, Quokka, dan Zebra lewat. Mereka haus sesudah berjalan jauh.'],
    ['siang', [['ular', 6, 84, 90], ['harimau', 104, 84, 86], ['quokka', 202, 82, 90], ['zebra', 300, 78, 94], ['semangka', 24, 172, 56], ['semangka', 119, 172, 56], ['semangka', 219, 172, 56], ['semangka', 319, 172, 56]], '“Mari makan bersama,” ajak Ular. Semua mendapat satu potong.'],
    ['malam', [['bintang', 70, 14, 34], ['bintang', 280, 26, 28], ['ular', 10, 125, 90], ['harimau', 105, 120, 85], ['quokka', 200, 120, 90], ['zebra', 295, 115, 92]], 'Semangka habis, dan semua senang. “Lebih enak kalau dimakan bersama,” kata Ular.']
  ], tanya: 'Apa yang pernah kamu bagi dengan teman atau saudaramu?' }
];

// Lagu: angka = nada (1 = do, 8 = do tinggi), "-" = nada ditahan
const NADA = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
const FREK = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
const LAGU = [
  ['Twinkle, Twinkle', '115566 5-443322 1-554433 2-554433 2-115566 5-443322 1-'],
  ['Bapak Jakob', '12311231 345-345-'],
  ['Ode Kegembiraan', '3345543211233-22- 3345543211232-11-']
];

/* Lagu belajar. Lirik asli situs ini, melodi rakyat dan klasik milik umum.
   baris: [nada, lirik]. Nada 1-8 seperti di atas, "-" = ditahan satu ketuk. Suku kata dipisah "-", satu suku kata per nada. */
const NYANYI = [
  { judul: 'Huruf Vokal', nada: 'Row, Row, Row Your Boat', tempo: 210, gbr: ['ayam', 'ikan', 'ular', 'ember', 'ombak'], baris: [
    ['1--1--1-23--', 'A I U E O'], ['3-23-45-----', 'hu-ruf vo-kal-ku'], ['888555333111', 'A a-yam, I i-kan, U u-lar, E em-ber,'], ['5-43-21-----', 'O om-bak bi-ru']] },
  { judul: 'Hitung Jari', nada: 'Ode Kegembiraan, Beethoven', tempo: 260, gbr: ['jeruk', 'bola', 'nanas'], baris: [
    ['3-3-4-5-5-4-3-2-', 'Sa-tu, du-a, ti-ga, em-pat,'], ['1-1-2-3-3--22---', 'li-ma, e-nam, dan tu-juh,'], ['3-3-4-5-5-4-3-2-', 'de-la-pan, la-lu sem-bi-lan,'], ['1-1-2-3-2--11---', 'se-pu-luh ja-ri ta-ngan!']] },
  { judul: 'Warna-Warni', nada: 'Mary Had a Little Lamb', tempo: 480, gbr: ['semangka', 'nanas', 'daun', 'ombak'], baris: [
    ['3212333-', 'Me-rah war-na se-mang-ka,'], ['222-355-', 'ku-ning na-nas ma-nis,'], ['32123333', 'hi-jau da-un, bi-ru la-ut,'], ['22321---', 'in-dah war-na-nya!']] },
  { judul: 'Tujuh Hari', nada: 'Twinkle, Twinkle, Little Star', tempo: 480, gbr: ['matahari', 'bintang'], baris: [
    ['1155665-', 'Se-nin, Se-la-sa, Ra-bu,'], ['4433221-', 'Ka-mis, Ju-mat, dan Sab-tu.'], ['5544332-', 'Ming-gu ha-ri ke-tu-juh,'], ['5544332-', 'ki-ta li-bur ber-sa-ma.'], ['1155665-', 'Tu-juh ha-ri se-ming-gu,'], ['4433221-', 'a-yo nya-nyi ber-sa-ma!']] },
  { judul: 'Tubuhku', nada: 'London Bridge', tempo: 250, gbr: ['kucing', 'bunga', 'wortel'], baris: [
    ['5--65-4-3-4-5---', 'Du-a ma-ta me-li-hat,'], ['2-3-4---3-4-5---', 'te-li-nga men-de-ngar,'], ['5--65-4-3-4-5---', 'hi-dung men-ci-um bu-nga,'], ['2---5---3-1-----', 'mu-lut ma-kan!']] },
  { judul: 'Cuci Tangan', nada: 'Bapak Jakob', tempo: 270, gbr: ['ember', 'bintang'], baris: [
    ['1-2-3-1-', 'Cu-ci ta-ngan,'], ['1-2-3-1-', 'cu-ci ta-ngan,'], ['3-4-5---', 'ber-sa-bun,'], ['3-4-5---', 'ber-sa-bun.'], ['56543-1-', 'Go-sok se-la ja-ri,'], ['56543-1-', 'bi-las sam-pai ber-sih,'], ['1-5-1---', 'ke-ring-kan,'], ['1-5-1---', 'ke-ring-kan!']] }
];
