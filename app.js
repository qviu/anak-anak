{
const $ = i => document.getElementById(i), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const acak = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const acakBil = (a, b) => a + (Math.random() * (b - a + 1) | 0);
const besar = s => s[0].toUpperCase() + s.slice(1);
const baca = (k, d) => { try { return JSON.parse(localStorage.getItem('aa-' + k)) ?? d; } catch { return d; } };
const simpan = (k, v) => { try { localStorage.setItem('aa-' + k, JSON.stringify(v)); } catch {} };
const tekan = (els, on) => els.forEach(e => e.setAttribute('aria-pressed', e === on));
let jeda = []; // penunda milik halaman yang sedang terbuka, dibatalkan saat pindah
const nanti = (f, ms) => jeda.push(setTimeout(f, ms));

/* ---------- suara ---------- */
let bersuara = baca('suara', true), ac, suaraId;
const synth = window.speechSynthesis;
const cariSuara = () => {
  const v = synth ? synth.getVoices() : [], cocok = r => v.find(x => r.test(x.lang));
  suaraId = cocok(/^(id|in)([-_]|$)/i) || cocok(/^ms([-_]|$)/i);
  $('o-suara').textContent = suaraId ? 'Perangkat ini memakai suara ' + suaraId.name + '.' : 'Perangkat ini belum punya suara bahasa Indonesia, jadi teks tidak dibacakan. Anda bisa menambahkannya di pengaturan teks-ke-ucapan perangkat.';
};
cariSuara(); synth?.addEventListener?.('voiceschanged', cariSuara);
const diam = () => synth?.cancel();
const ucap = s => {
  if (!bersuara || !suaraId) return;
  diam(); const u = new SpeechSynthesisUtterance(s); u.voice = suaraId; u.lang = suaraId.lang; u.rate = .85; u.pitch = 1.1; synth.speak(u);
};
const denting = (f, t0 = 0, vol = .25, lama = .35, jenis = 'sine') => {
  if (!bersuara) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), w = ac.currentTime + t0;
    o.type = jenis; o.frequency.value = f; g.gain.setValueAtTime(.0001, w); g.gain.exponentialRampToValueAtTime(vol, w + .008); g.gain.exponentialRampToValueAtTime(.0001, w + lama);
    o.connect(g).connect(ac.destination); o.start(w); o.stop(w + lama + .02);
  } catch {}
};
const angklung = i => { for (let k = 0; k < 7; k++) { denting(FREK[i], k * .075, .2 * (1 - k * .1), .22, 'triangle'); denting(FREK[i] * 2, k * .075 + .02, .1 * (1 - k * .1), .16); } };
const senang = () => [523, 659, 784].forEach((f, i) => denting(f, i * .09, .16));
const keliru = () => denting(196, 0, .12, .25);
let tp;
const puji = (s = acak(['Hebat!', 'Pintar!', 'Bagus!', 'Horeee!', 'Mantap!'])[0]) => {
  senang(); $('puji').textContent = s; $('puji').classList.add('ada'); clearTimeout(tp);
  tp = setTimeout(() => { $('puji').classList.remove('ada'); tp = setTimeout(() => $('puji').textContent = '', 300); }, 1100);
};
const tampilSuara = () => { $('suara').setAttribute('aria-pressed', bersuara); $('suara').lastElementChild.textContent = bersuara ? 'Suara nyala' : 'Suara mati'; };
$('suara').onclick = () => { bersuara = !bersuara; simpan('suara', bersuara); tampilSuara(); bersuara ? denting(660) : diam(); };
tampilSuara();

/* ---------- beranda ---------- */
const hewan = (n, x, y, s, b) => tempel(n, x, y, s, b, `class="hewan" data-n="${n}" role="button" tabindex="0" aria-label="${besar(n)}"`);
$('kampung').innerHTML = `<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" role="group" aria-label="Pemandangan kampung">
<g class="siang">${tempel('matahari', 330, 30, 130)}</g>
<g class="gelap"><circle cx="395" cy="95" r="46" fill="#ffe9a8"/><circle cx="414" cy="84" r="38" fill="#262f72"/>${[[90, 60, 26], [210, 150, 16], [520, 40, 18], [640, 130, 22], [860, 60, 18], [1010, 130, 26], [1130, 40, 18]].map(s => tempel('bintang', ...s)).join('')}</g>
<g opacity="var(--awan)" style="opacity:var(--awan)">${tempel('awan', 20, 40, 170)}${tempel('awan', 930, 10, 210)}${tempel('awan', 560, 70, 120)}</g>
<path d="M0 300L190 130l120 110 150-160 200 190 150-130 190 160 200-150v370H0z" fill="var(--b1)"/><path d="M460 80l-52 55 34 6 22-16 24 20 40-4z" fill="#fff" opacity=".8"/>
<path d="M0 320c200-90 420-70 620-20s400 20 580-50v270H0z" fill="var(--b2)"/>
<g fill="none" stroke="var(--b3)" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M30 345c120-46 260-54 380-32M20 372c140-46 300-52 440-26M700 330c150 20 320 0 480-54M720 356c160 18 320 0 470-50"/></g>
${tempel('rumah', 215, 205, 190)}${tempel('kelapa', 90, 120, 270)}${tempel('kelapa', 930, 110, 290)}
<path d="M0 400c260-60 460-20 660-6s380-6 540-40v166H0z" fill="var(--b3)"/>
<path d="M520 394c60 20-60 40 10 66 60 22 40 40 20 60h230c10-30-90-40-110-66-20-30 20-40-20-58z" fill="var(--air)"/><path d="M600 420c40 10 0 24 40 36M640 480c30 6 50 14 60 26" stroke="var(--air2)" stroke-width="7" fill="none" stroke-linecap="round"/>
<g class="hewan" data-n="layang" role="button" tabindex="0" aria-label="Layang-layang"><path d="M757 170C760 260 800 300 838 330" stroke="#1d2433" stroke-width="2" fill="none"/>${tempel('layang', 700, 50, 120)}</g>
${hewan('gajah', 395, 250, 190)}${hewan('kucing', 800, 290, 130)}${hewan('ayam', 300, 370, 105)}${hewan('harimau', 935, 350, 125)}${hewan('ikan', 590, 428, 74)}${hewan('lebah', 555, 195, 66)}${hewan('ular', 90, 360, 125)}${hewan('zebra', 1075, 330, 140)}
<path d="M0 500c300-26 440 6 560 2 100-4 140 20 220 14 140-10 280-24 420-10v14H0z" fill="var(--b4)"/>${tempel('bunga', 215, 440, 74)}${tempel('bunga', 495, 440, 66)}${tempel('bunga', 845, 440, 70)}${tempel('bunga', 1040, 445, 66)}
</svg>`;
const bunyi = { gajah: 'Halo, aku Gajah! Belalaiku panjang.', kucing: 'Meong! Aku Kucing.', ayam: 'Kukuruyuk! Aku Ayam.', harimau: 'Aum! Aku Harimau.', ikan: 'Blup, blup! Aku Ikan.', lebah: 'Bzzz! Aku Lebah.', ular: 'Sss! Aku Ular.', zebra: 'Halo, aku Zebra! Badanku belang.', layang: 'Wus! Layang-layang terbang tinggi.' };
const sapaHewan = e => {
  const h = e.target.closest('.hewan'); if (!h) return;
  h.classList.remove('lompat'); void h.getBoundingClientRect(); h.classList.add('lompat'); denting(acakBil(400, 760)); ucap(bunyi[h.dataset.n]);
  $('puji').textContent = bunyi[h.dataset.n].split(/(?<=!)/)[0]; $('puji').classList.add('ada'); clearTimeout(tp); tp = setTimeout(() => $('puji').classList.remove('ada'), 1300);
};
$('kampung').onclick = sapaHewan;
$('kampung').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sapaHewan(e); } };
const kotak = (x, y, w, h, c, s, r = 0) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="8" fill="#fffdf6"/><text x="${x + w / 2}" y="${y + h * .72}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="${h * .62}" fill="#1d2433">${s}</text></g>`;
const tabung = (x, y, h) => `<rect x="${x}" y="${y}" width="22" height="${h}" rx="6" fill="#e9b75f"/><rect x="${x + 14}" y="${y}" width="8" height="${h}" rx="4" fill="#c98f34"/>`;
$('pintu').innerHTML = [
  ['huruf', 'Huruf', 'Kenali dan tulis A sampai Z', '--merah', '#fff', kotak(20, 78, 82, 82, '#ffc53d', 'A', -8) + kotak(110, 92, 74, 74, '#7fd6f5', 'b', 6) + tempel('ayam', 192, 44, 124)],
  ['angka', 'Angka', 'Hitung, tambah, dan kurang', '--kuning', '#1d2433', tempel('jeruk', 20, 84, 78) + tempel('jeruk', 84, 96, 66) + tempel('jeruk', 62, 34, 66) + kotak(192, 52, 104, 104, '#e5383b', '3', 6)],
  ['warna', 'Mewarnai', 'Enam gambar siap diwarnai', '--biru', '#fff', `<g transform="translate(150 30) rotate(-5) scale(.42)"><rect x="-8" y="-8" width="416" height="316" rx="10" fill="#fff"/><g fill="#fff" stroke="#1d2433" stroke-width="4">${MEWARNAI[0][1]}</g></g><g transform="rotate(24 60 110)"><path d="M44 50l16-34 16 34z" fill="#ffe3a8"/><path d="M54 29l6-13 6 13z" fill="#e5383b"/><path d="M44 50h32v130H44z" fill="#e5383b"/><path d="M66 50h10v130H66z" fill="#a81f2a"/></g><g transform="rotate(4 110 110)"><path d="M94 64l16-34 16 34z" fill="#ffe3a8"/><path d="M104 43l6-13 6 13z" fill="#ffc53d"/><path d="M94 64h32v130H94z" fill="#ffc53d"/><path d="M116 64h10v130h-10z" fill="#e08e00"/></g>`],
  ['cerita', 'Cerita', 'Baca tiga cerita bergambar', '--hijau', '#fff', `<path d="M40 60c50-18 90-12 122 10 32-22 72-28 122-10v110c-50-14-90-10-122 12-32-22-72-26-122-12z" fill="#fffdf6"/><path d="M162 70c32-22 72-28 122-10v110c-50-14-90-10-122 12z" fill="#e9e2cc"/>` + tempel('kucing', 62, 62, 84) + tempel('layang', 186, 36, 96)],
  ['musik', 'Angklung', 'Mainkan lagu dengan bambu', '--pink', '#1d2433', `<path d="M30 34h264v10H30z" fill="#7a4a21"/>` + [0, 1, 2, 3].map(i => tabung(48 + i * 62, 40, 118 - i * 14) + tabung(76 + i * 62, 40, 78 - i * 9)).join('') + `<path d="M36 168h252v10H36z" fill="#7a4a21"/>`],
  ['main', 'Bermain', 'Kartu kembar dan tebak gambar', '--jingga', '#1d2433', `<g transform="rotate(-8 80 110)"><rect x="34" y="44" width="92" height="112" rx="14" fill="#e5383b"/><text x="80" y="124" text-anchor="middle" font-family="Grandstander" font-weight="900" font-size="66" fill="#fff">?</text></g><g transform="rotate(5 210 104)"><rect x="150" y="36" width="116" height="130" rx="14" fill="#fffdf6"/>${tempel('harimau', 160, 52, 96)}</g>`]
,
  ['lagu', 'Lagu', 'Enam lagu belajar dengan liriknya', '--ungu', '#fff', tempel('kucing', 20, 64, 116) + tempel('ayam', 118, 76, 104, -1) + tempel('lebah', 214, 92, 80) + `<g fill="#ffc53d"><path d="M150 22l46-10v44a12 9 0 1 1-7-8V28l-32 7v29a12 9 0 1 1-7-8z"/><path d="M256 30h7c0 12 18 12 14 30-3-9-8-10-14-10v24a12 9 0 1 1-7-8z"/><path d="M60 14h6c0 11 16 11 12 27-3-8-7-9-12-9v20a11 8 0 1 1-6-7z"/></g>`]
].map(([h, n, k, w, c, g]) => `<a href="#${h}" class="${h === 'lagu' ? 'lebar' : ''}" style="--w:var(${w});--t:${c}"><span>${n}<small>${k}</small></span><svg viewBox="0 0 320 184" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${g}</svg></a>`).join('');

/* ---------- huruf ---------- */
const AZ = Object.keys(HURUF); let huruf = 'A', kecil = false, menulis = false;
const kv = $('h-kanvas'), kx = kv.getContext('2d'); let ujung;
$('abjad').innerHTML = AZ.map(h => `<button data-h="${h}" aria-label="Huruf ${h}">${h}</button>`).join('');
const pandu = () => {
  kx.clearRect(0, 0, 640, 560); kx.font = '700 440px Andika,sans-serif'; kx.textAlign = 'center'; kx.textBaseline = 'alphabetic';
  const s = kecil ? huruf.toLowerCase() : huruf, y = kecil ? 390 : 440;
  kx.fillStyle = '#ffe1a0'; kx.fillText(s, 320, y); kx.setLineDash([10, 12]); kx.lineWidth = 3; kx.strokeStyle = '#d98f00'; kx.strokeText(s, 320, y); kx.setLineDash([]);
};
const tampilHuruf = (h, bicara) => {
  huruf = h; const [g, kata, suku] = HURUF[h];
  $('h-besar').textContent = h + h.toLowerCase(); $('h-gambar').innerHTML = gambar(g); $('h-gambar').setAttribute('aria-label', 'Dengarkan kata ' + kata);
  $('h-kata').innerHTML = `<span>${kata[0]}</span>${kata.slice(1)}${suku.includes('-') ? `<small>${suku.replaceAll('-', ' · ')}</small>` : '<small>satu suku kata</small>'}`;
  tekan($$('button', $('abjad')), $$('button', $('abjad'))[AZ.indexOf(h)]);
  if (menulis) pandu(); if (bicara) { denting(440 + AZ.indexOf(h) * 14, 0, .1); ucap(`${h}. ${kata}.`); }
};
$('abjad').onclick = e => e.target.dataset.h && tampilHuruf(e.target.dataset.h, true);
const geser = d => tampilHuruf(AZ[(AZ.indexOf(huruf) + d + 26) % 26], true);
$('h-prev').onclick = () => geser(-1); $('h-next').onclick = () => geser(1);
$('h-dengar').onclick = $('h-gambar').onclick = () => tampilHuruf(huruf, true);
$('h-tulis').onclick = () => {
  menulis = !menulis; $$('.lihat')[0].hidden = menulis; $$('.tulis')[0].hidden = $('h-kecil').hidden = $('h-hapus').hidden = !menulis;
  $('h-dengar').hidden = menulis; $('h-tulis').textContent = menulis ? 'Lihat gambarnya' : 'Tulis hurufnya';
  if (menulis) (document.fonts ? document.fonts.load('700 440px Andika') : Promise.resolve()).then(pandu, pandu);
};
$('h-kecil').onclick = () => { kecil = !kecil; $('h-kecil').textContent = kecil ? 'Huruf besar' : 'Huruf kecil'; pandu(); };
$('h-hapus').onclick = pandu;
const pos = e => { const r = kv.getBoundingClientRect(); return [(e.clientX - r.left) * 640 / r.width, (e.clientY - r.top) * 560 / r.height]; };
const gores = e => { if (!ujung) return; const p = pos(e); kx.strokeStyle = '#d92b3a'; kx.lineWidth = 34; kx.lineCap = kx.lineJoin = 'round'; kx.beginPath(); kx.moveTo(...ujung); kx.lineTo(...p); kx.stroke(); ujung = p; };
kv.onpointerdown = e => { ujung = pos(e); try { kv.setPointerCapture(e.pointerId); } catch {} gores(e); }; kv.onpointermove = gores; kv.onpointerup = kv.onpointercancel = () => ujung = null;

/* ---------- angka ---------- */
let angka = 3, benda = HITUNG[0], aMode = 'hitung';
const deret = (n, g, hilang = 0) => `<div class="benda ${n > 8 ? 'b10' : ''}">${Array.from({ length: n }, (_, i) => `<span ${i >= n - hilang ? 'class="hilang"' : ''}>${gambar(g)}</span>`).join('')}</div>`;
const tampilAngka = (n, bicara) => {
  angka = n; benda = HITUNG[(n - 1) % HITUNG.length]; let k = 0; const [g, gol] = benda;
  $('a-papan').innerHTML = `<div class="papan-hitung"><div class="besar">${n}<small>${BILANGAN[n]}</small></div><div><p class="tanya" id="a-hit">Sentuh dan hitung ${g}nya</p><div class="benda ${n > 8 ? 'b10' : ''}">${`<button class="polos" aria-label="${g}">${gambar(g)}</button>`.repeat(n)}</div></div></div>`;
  tekan($$('button', $('a-angka')), $$('button', $('a-angka'))[n - 1]);
  $$('.benda button').forEach(b => b.onclick = () => {
    if (b.lastElementChild.tagName === 'B') return;
    b.insertAdjacentHTML('beforeend', `<b>${++k}</b>`); denting(380 + k * 28); ucap(BILANGAN[k]);
    if (k === n) { $('a-hit').textContent = `Ada ${BILANGAN[n]} ${gol} ${g}!`; nanti(() => puji(), 350); }
  });
  if (bicara) ucap(BILANGAN[n]);
};
$('a-angka').innerHTML = BILANGAN.slice(1).map((b, i) => `<button aria-label="${b}">${i + 1}</button>`).join('');
$('a-angka').onclick = e => { const n = +e.target.textContent; if (e.target.tagName === 'BUTTON') tampilAngka(n, true); };
/* pilihan jawaban bersama untuk semua kuis */
const pasangJawab = (wadah, opsi, benar, isi, kelas, sesudah) => {
  let selesai = false; wadah.innerHTML = opsi.map(o => `<button data-o="${o}" class="${kelas}" aria-label="${o}">${isi(o)}</button>`).join('');
  $$('button', wadah).forEach(b => b.onclick = () => {
    if (selesai || b.classList.contains('salah')) return;
    if (b.dataset.o === String(benar)) { selesai = true; b.classList.add('benar'); puji(); sesudah(); } else { b.classList.add('salah'); b.disabled = true; keliru(); ucap('Coba lagi'); }
  });
};
const soalAngka = () => {
  const [g, gol] = acak(HITUNG)[0]; let jwb, atas, tanya;
  if (aMode === 'berapa') { jwb = acakBil(1, 10); atas = deret(jwb, g); tanya = `Ada berapa ${gol} ${g}?`; }
  else if (aMode === 'tambah') { const a = acakBil(1, 5), b = acakBil(1, 5); jwb = a + b; atas = deret(a, g) + '<b>+</b>' + deret(b, g); tanya = `${a} + ${b} = ?`; }
  else { const a = acakBil(3, 10), b = acakBil(1, a - 1); jwb = a - b; atas = deret(a, g, b); tanya = `${a} − ${b} = ?`; }
  const ops = new Set([jwb]); while (ops.size < 3) { const x = jwb + acakBil(-3, 3); if (x > 0) ops.add(x); }
  $('a-papan').innerHTML = `<p class="tanya">${tanya}</p><div class="soal">${atas}</div><div class="jawab"></div>`;
  pasangJawab($$('.jawab', $('a-papan'))[0], [...ops].sort((a, b) => a - b), jwb, o => o, '', () => { ucap(BILANGAN[jwb]); if (aMode !== 'berapa') $$('.tanya', $('a-papan'))[0].textContent = tanya.replace('?', jwb); nanti(soalAngka, 1700); });
  ucap(aMode === 'berapa' ? tanya : tanya.replace('+', 'tambah').replace('−', 'kurang').replace('= ?', 'sama dengan berapa?'));
};
const bukaAngka = () => { $('a-angka').hidden = aMode !== 'hitung'; aMode === 'hitung' ? tampilAngka(angka) : soalAngka(); };
$('a-mode').onclick = e => { if (!e.target.dataset.m) return; bersih(); aMode = e.target.dataset.m; tekan($$('button', $('a-mode')), e.target); bukaAngka(); };

/* ---------- mewarnai ---------- */
let hal = 0, warna = PALET[0], riwayat = [];
const isiWarna = baca('warna', {}); // { nomor gambar: { nomor bagian: warna } }
$('palet').innerHTML = PALET.map(([n, c], i) => `<button aria-label="Warna ${n}" title="${n}" style="background:${c}" aria-pressed="${!i}"></button>`).join('');
$$('button', $('palet')).forEach((b, i) => b.onclick = () => { warna = PALET[i]; tekan($$('button', $('palet')), b); denting(420 + i * 30); ucap(warna[0]); });
$('w-halaman').innerHTML = MEWARNAI.map(([n, g]) => `<button aria-label="${n}"><svg viewBox="0 0 400 300" aria-hidden="true">${g}</svg>${n}</button>`).join('');
const catWarna = () => { const s = isiWarna[hal] || {}; $$('.r', $('w-gambar')).forEach((r, i) => r.setAttribute('fill', s[i] || '#ffffff')); $('w-batal').disabled = !riwayat.length; simpan('warna', isiWarna); };
const bukaGambar = i => {
  hal = i; riwayat = []; $('w-gambar').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="group" aria-label="Gambar ${MEWARNAI[i][0]}">${MEWARNAI[i][1]}</svg>`;
  tekan($$('button', $('w-halaman')), $$('button', $('w-halaman'))[i]); catWarna();
  $$('.r', $('w-gambar')).forEach((r, k) => {
    r.setAttribute('tabindex', 0); r.setAttribute('role', 'button'); r.setAttribute('aria-label', 'Bagian ' + (k + 1));
    const cat = () => { const s = isiWarna[hal] ||= {}; riwayat.push([k, s[k]]); s[k] = warna[1]; denting(520 + k * 22, 0, .12, .15); catWarna(); };
    r.onclick = cat; r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cat(); } };
  });
};
$$('button', $('w-halaman')).forEach((b, i) => b.onclick = () => bukaGambar(i));
$('w-batal').onclick = () => { const x = riwayat.pop(); if (!x) return; if (Array.isArray(x[0])) isiWarna[hal] = x[1]; else if (x[1]) isiWarna[hal][x[0]] = x[1]; else delete isiWarna[hal][x[0]]; catWarna(); };
$('w-ulang').onclick = () => { if (!Object.keys(isiWarna[hal] || {}).length) return; riwayat.push([['semua'], isiWarna[hal]]); isiWarna[hal] = {}; catWarna(); };
if (window.self !== window.top) $$('.luar').forEach(b => b.hidden = true); // unduh dan cetak diblokir di dalam bingkai
$('w-cetak').onclick = () => print();
$('w-simpan').onclick = () => {
  const s = $('w-gambar').firstElementChild.cloneNode(true); s.setAttribute('width', 1600); s.setAttribute('height', 1200);
  $$('.r', s).forEach(r => { r.setAttribute('stroke', '#1d2433'); r.setAttribute('stroke-width', 3); });
  const im = new Image(); im.onload = () => {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1200; c.getContext('2d').drawImage(im, 0, 0);
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = MEWARNAI[hal][0].toLowerCase() + '.png'; a.click(); puji('Tersimpan!');
  };
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
};

/* ---------- cerita ---------- */
const LATAR = { siang: ['#8ed8f2', '#6cc07f', '#3aa655'], hujan: ['#a9b9cf', '#6fa58b', '#4a8a68'], sore: ['#ffc27a', '#d98a4e', '#5d9a4c'], malam: ['#28337c', '#33668a', '#245c4d'] };
const adegan = ([l, isi]) => `<svg viewBox="0 0 400 240" aria-hidden="true"><rect width="400" height="240" fill="${LATAR[l][0]}"/><path d="M0 150c80-40 150-20 210 0s130 10 190-26v116H0z" fill="${LATAR[l][1]}"/><path d="M0 194c120-20 260-14 400 0v46H0z" fill="${LATAR[l][2]}"/>${l === 'hujan' ? `<path d="${Array.from({ length: 34 }, (_, i) => `M${(i * 67) % 400} ${(i * 41) % 210}l-5 15`).join('')}" stroke="#e4f3fb" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>` : ''}${isi.map(x => tempel(...x)).join('')}</svg>`;
$('c-rak').innerHTML = CERITA.map(c => `<button>${adegan(c.hlm[c.judul.startsWith('Semangka') ? 0 : 4])}<b>${c.judul}</b><span>${c.ket}, ${c.hlm.length} halaman</span></button>`).join('');
const rak = () => { $('c-rak').hidden = false; $('c-buku').hidden = true; $('c-ket').textContent = 'Pilih satu cerita, lalu baca bersama.'; };
const halaman = (c, i) => {
  const akhir = i === c.hlm.length, h = c.hlm[Math.min(i, c.hlm.length - 1)], teks = akhir ? c.tanya : h[2];
  $('c-rak').hidden = true; $('c-buku').hidden = false; $('c-ket').textContent = c.judul;
  $('c-buku').innerHTML = `${adegan(h)}<div class="teks"><p aria-live="polite">${teks}</p><div class="baris"><button class="tbl" id="c-prev">${i ? 'Kembali' : 'Semua cerita'}</button><button class="tbl" id="c-baca">Bacakan</button><span>${akhir ? 'Ayo mengobrol' : `Halaman ${i + 1} dari ${c.hlm.length}`}</span><button class="tbl" id="c-next">${akhir ? 'Selesai' : 'Lanjut'}</button></div></div>`;
  $('c-prev').onclick = () => { diam(); i ? (halaman(c, i - 1), $('c-prev').focus()) : rak(); }; $('c-baca').onclick = () => ucap(teks);
  $('c-next').onclick = () => { diam(); if (akhir) { rak(); puji('Tamat!'); } else { halaman(c, i + 1); $('c-next').focus({ preventScroll: true }); denting(600, 0, .08, .15); } };
};
$$('button', $('c-rak')).forEach((b, i) => b.onclick = () => { halaman(CERITA[i], 0); scrollTo(0, 0); });

/* ---------- angklung ---------- */
let lagu = -1, langkah = 0, not = [];
$('angklung').innerHTML = NADA.map((n, i) => { const h = 250 - i * 15; return `<button aria-label="Nada ${n}${i === 7 ? ' tinggi' : ''}"><svg viewBox="0 0 100 ${h + 34}" aria-hidden="true"><path d="M12 0v${h + 20}M88 0v${h + 20}M50 0v${h + 10}" stroke="#7a4a21" stroke-width="5"/>${[[18, h], [56, h * .62]].map(([x, t]) => `<path d="M${x} 24q0-10 8-14l18-6v${t}q0 8-8 8h-10q-8 0-8-8z" fill="#e9b75f"/><path d="M${x + 17} 7l9-3v${t}q0 8-8 8h-5q4-3 4-8z" fill="#c98f34"/><path d="M${x} ${t * .5}h26M${x} ${t * .8}h26" stroke="#a87020" stroke-width="3"/>`).join('')}<path d="M4 ${h + 18}h92" stroke="#7a4a21" stroke-width="13" stroke-linecap="round"/><path d="M12 ${h + 18}h76" stroke="#a9744a" stroke-width="4" stroke-linecap="round"/></svg>${n}</button>`; }).join('');
const bilah = $$('button', $('angklung'));
const goyang = i => { bilah[i].classList.remove('bunyi'); void bilah[i].offsetWidth; bilah[i].classList.add('bunyi'); angklung(i); };
const petunjuk = () => { bilah.forEach((b, i) => b.classList.toggle('ayo', lagu >= 0 && not[langkah] === i)); $('m-ket').textContent = lagu < 0 ? 'Sentuh angklung untuk membunyikannya.' : `Ikuti angklung yang menyala. Nada ${langkah + 1} dari ${not.length}.`; };
bilah.forEach((b, i) => b.onpointerdown = () => mainkan(i));
bilah.forEach((b, i) => b.onclick = e => { if (!e.detail) mainkan(i); }); // papan ketik dan pembaca layar
const mainkan = i => { goyang(i); if (lagu >= 0 && not[langkah] === i) { if (++langkah === not.length) { langkah = 0; nanti(() => puji(), 500); } petunjuk(); } };
$('m-lagu').innerHTML = ['Main bebas', ...LAGU.map(l => l[0])].map((l, i) => `<button aria-pressed="${!i}">${l}</button>`).join('');
$$('button', $('m-lagu')).forEach((b, i) => b.onclick = () => { bersih(); lagu = i - 1; langkah = 0; not = lagu < 0 ? [] : [...LAGU[lagu][1]].filter(c => /\d/.test(c)).map(c => c - 1); tekan($$('button', $('m-lagu')), b); $('m-dengar').hidden = lagu < 0; petunjuk(); });
$('m-dengar').onclick = () => { bersih(); let w = 0; for (const c of LAGU[lagu][1]) { if (c === ' ') continue; if (c !== '-') nanti(() => goyang(c - 1), w); w += 480; } };

/* ---------- lagu ---------- */
let nyanyi = 0, pelan = false, memutar = false;
const padam = () => $$('.nyala,.kini', $('l-lirik')).forEach(e => e.classList.remove('nyala', 'kini'));
const berhenti = () => { memutar = false; $('l-putar').textContent = 'Putar lagu'; padam(); };
const putar = (dari, sampai) => { // memutar baris dari..sampai
  bersih(); padam(); memutar = true; $('l-putar').textContent = 'Berhenti';
  const l = NYANYI[nyanyi], ketuk = l.tempo * (pelan ? 1.5 : 1), brs = $$('button', $('l-lirik')); let w = 150;
  for (let b = dari; b <= sampai; b++) {
    const suku = $$('span', brs[b]); let k = 0;
    for (const m of l.baris[b][0].matchAll(/(\d)(-*)/g)) {
      const s = suku[k++], lama = (1 + m[2].length) * ketuk, f = FREK[m[1] - 1];
      nanti(() => {
        padam(); s.classList.add('nyala'); brs[b].classList.add('kini');
        denting(f, 0, .24, Math.max(.35, lama / 1000), 'triangle'); denting(f * 2, 0, .05, .3);
      }, w); w += lama;
    }
  }
  nanti(() => { berhenti(); if (dari !== sampai) puji(); }, w + 100);
};
const bukaLagu = i => {
  bersih(); nyanyi = i; const l = NYANYI[i]; tekan($$('button', $('l-daftar')), $$('button', $('l-daftar'))[i]);
  $('l-judul').textContent = l.judul; $('l-gambar').innerHTML = l.gbr.map(g => gambar(g)).join('');
  $('l-lirik').innerHTML = l.baris.map(b => `<button aria-label="${b[1].replaceAll('-', '')}">${b[1].split(' ').map(k => k.split('-').map(s => `<span>${s}</span>`).join('')).join(' ')}</button>`).join('');
  $$('button', $('l-lirik')).forEach((b, k) => b.onclick = () => putar(k, k));
  $('l-nada').textContent = `Sentuh satu baris untuk mengulang baris itu. Lirik: anak-anak.com. Melodi: ${l.nada}.`; berhenti();
};
$('l-daftar').innerHTML = NYANYI.map(l => `<button>${l.judul}</button>`).join('');
$$('button', $('l-daftar')).forEach((b, i) => b.onclick = () => bukaLagu(i));
$('l-putar').onclick = () => { if (memutar) { bersih(); berhenti(); } else putar(0, NYANYI[nyanyi].baris.length - 1); };
$('l-pelan').onclick = () => { pelan = !pelan; $('l-pelan').setAttribute('aria-pressed', pelan); if (memutar) { bersih(); berhenti(); } };

/* ---------- permainan ---------- */
const SEMUA = Object.values(HURUF).map(h => h[0]), HEWAN = ['ayam', 'cicak', 'flamingo', 'gajah', 'harimau', 'ikan', 'kucing', 'lebah', 'ular', 'zebra', 'nanas', 'payung', 'topi', 'wortel', 'rumah', 'daun'];
let gMode = 'kembar', pasang = 6;
const kembar = () => {
  const kartu = acak(acak(SEMUA).slice(0, pasang).flatMap(x => [x, x])); let buka = [], sisa = pasang;
  $('g-papan').innerHTML = `<p class="tanya">Cari dua gambar yang sama</p><div class="pilih">${[3, 6, 8].map(p => `<button data-p="${p}" aria-pressed="${p === pasang}">${p} pasang</button>`).join('')}</div><div class="kembar" style="--k:${pasang === 3 ? 3 : 4}">${kartu.map((k, i) => `<button aria-label="Kartu ${i + 1}, tertutup">${gambar(k)}</button>`).join('')}</div>`;
  $$('[data-p]', $('g-papan')).forEach(b => b.onclick = () => { bersih(); pasang = +b.dataset.p; kembar(); });
  const ks = $$('.kembar button');
  ks.forEach((b, i) => b.onclick = () => {
    if (b.classList.contains('buka') || buka.length === 2) return;
    b.classList.add('buka'); b.setAttribute('aria-label', kartu[i]); buka.push(i); denting(560, 0, .12, .15); ucap(kartu[i]);
    if (buka.length < 2) return; const [x, y] = buka;
    if (kartu[x] === kartu[y]) { ks[x].classList.add('cocok'); ks[y].classList.add('cocok'); buka = []; if (--sisa) senang(); else { puji('Ketemu semua!'); nanti(kembar, 2600); } }
    else nanti(() => { [x, y].forEach(k => { ks[k].classList.remove('buka'); ks[k].setAttribute('aria-label', `Kartu ${k + 1}, tertutup`); }); buka = []; }, 1100);
  });
};
const bayang = () => {
  const ops = acak(HEWAN).slice(0, 3), b = acak(ops)[0];
  $('g-papan').innerHTML = `<p class="tanya">Bayangan apakah ini?</p><div class="bayang">${gambar(b)}</div><div class="jawab"></div>`;
  pasangJawab($$('.jawab', $('g-papan'))[0], ops, b, gambar, 'gbr', () => { $$('.bayang')[0].classList.add('jelas'); ucap(b); nanti(bayang, 1900); }); ucap('Bayangan apakah ini?');
};
const depan = () => {
  const h = acak(AZ.filter(x => !'QXV'.includes(x)))[0], [g, kata] = HURUF[h], ops = acak([h, ...acak(AZ.filter(x => x !== h)).slice(0, 2)]);
  $('g-papan').innerHTML = `<p class="tanya"><span id="g-k">_${kata.slice(1)}</span></p><div class="bayang jelas">${gambar(g, kata)}</div><div class="jawab"></div>`;
  pasangJawab($$('.jawab', $('g-papan'))[0], ops, h, o => o, '', () => { $('g-k').textContent = kata; ucap(`${h}. ${kata}`); nanti(depan, 1900); }); ucap(`Huruf depan ${kata} apa?`);
};
const bukaMain = () => ({ kembar, bayang, depan })[gMode]();
$('g-mode').onclick = e => { if (!e.target.dataset.m) return; bersih(); gMode = e.target.dataset.m; tekan($$('button', $('g-mode')), e.target); bukaMain(); };

/* ---------- orang tua ---------- */
$('o-hapus').onclick = () => { try { ['aa-warna', 'aa-suara'].forEach(k => localStorage.removeItem(k)); } catch {} Object.keys(isiWarna).forEach(k => delete isiWarna[k]); $('o-status').textContent = 'Data sudah dihapus dari perangkat ini.'; };

/* ---------- pindah halaman ---------- */
const bersih = () => { $('puji').classList.remove('ada'); jeda.forEach(clearTimeout); jeda = []; diam(); };
const DI = { merah: '#fff', kuning: '#1d2433', biru: '#fff', hijau: '#fff', pink: '#1d2433', jingga: '#1d2433', malam: '#fff', ungu: '#fff' };
const BUKA = { huruf: () => tampilHuruf(huruf), angka: bukaAngka, warna: () => bukaGambar(hal), cerita: rak, main: bukaMain, musik: petunjuk, lagu: () => bukaLagu(nyanyi) };
let pertama = true;
const rute = () => {
  let v = location.hash.slice(1); if (!$('v-' + v)) { if (v && !pertama) return; v = 'beranda'; }
  bersih(); $$('.view').forEach(s => s.hidden = s.id !== 'v-' + v);
  const s = $('v-' + v), w = s.dataset.w; document.body.dataset.v = v; document.title = s.dataset.judul + (w ? ' | Anak-anak.com' : '');
  document.body.style.setProperty('--dasar', w ? `var(--${w})` : 'var(--langit1)'); document.body.style.setProperty('--di', w ? DI[w] : ''); if (!w) document.body.style.removeProperty('--di');
  $$('nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  BUKA[v]?.(); if (!pertama) { scrollTo(0, 0); $$('h1', s)[0].focus({ preventScroll: true }); } pertama = false;
};
addEventListener('hashchange', rute); rute();
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.body.dataset.v !== 'huruf') return;
  const k = e.key.toUpperCase(); if (HURUF[k]) tampilHuruf(k, true); else if (e.key === 'ArrowRight') geser(1); else if (e.key === 'ArrowLeft') geser(-1);
});
}
