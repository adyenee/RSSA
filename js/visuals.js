
/* Helper: Konversi SVG string menjadi <img> Data URI agar selalu tampil di semua browser & tab */
function svgToDataURI(svgStr) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr.trim());
}

function svgToImgHTML(svgStr, altText = "Ilustrasi SAK", cls = "sak-img-cover") {
  return `<img src="${svgToDataURI(svgStr)}" alt="${altText}" class="${cls}" loading="lazy">`;
}


/* Ikon Pita Kuning Emas Resmi Identitas SAK Malang */
function getSAKRibbonSVG() {
  return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo Pita SAK">
    <path d="M32 10C22.5 10 16 16.8 16 25.5C16 33 21.8 39.2 28.5 44.5L20 55L28.5 52.5L32 57L35.5 48.5" fill="#FFC700"/>
    <path d="M32 10C41.5 10 48 16.8 48 25.5C48 33 42.2 39.2 35.5 44.5L46 53.5L36.5 51.5L32 57" fill="#FFD426"/>
    <path d="M32 10C22.5 10 16 16.8 16 25.5C16 34 24 40.5 34.5 47.5L47 54L41.5 45.5L46 41.5C38.5 37 26.5 31 26.5 24.5C26.5 20.8 29 18.2 32 18.2C35 18.2 37.5 20.8 37.5 24.5C37.5 28.2 34 32.5 29.5 36.5L18.5 52.5L26 49.5L27.5 56L36 42.5C43 36.8 48 31.8 48 25.5C48 16.8 41.5 10 32 10Z" fill="#FFC700" stroke="#1E1F21" stroke-width="2" stroke-linejoin="round"/>
  </svg>`;
}

/* ============================================================
   KOLEKSI ILUSTRASI SVG PASTEL ORGANIK (HIJAU SAGE & SOFT PINK)
   Membuat tampilan visual hangat, ringan dibaca, & tidak full teks
   ============================================================ */

const SAK_AVATARS = {
  bunny: {
    label: "Kelinci Ceria",
    bg: "linear-gradient(135deg, #FCE5EC, #F8D1DC)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="22" rx="7" ry="18" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <ellipse cx="30" cy="23" rx="3.5" ry="12" fill="#F8D1DC"/>
      <ellipse cx="50" cy="22" rx="7" ry="18" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <ellipse cx="50" cy="23" rx="3.5" ry="12" fill="#F8D1DC"/>
      <circle cx="40" cy="48" r="22" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <circle cx="32" cy="46" r="2.8" fill="#214E3B"/>
      <circle cx="48" cy="46" r="2.8" fill="#214E3B"/>
      <ellipse cx="26" cy="52" rx="4" ry="2.5" fill="#F8D1DC"/>
      <ellipse cx="54" cy="52" rx="4" ry="2.5" fill="#F8D1DC"/>
      <path d="M36 53C37.5 55.5 42.5 55.5 44 53" stroke="#A64B63" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="40" cy="50" r="2" fill="#DE7C95"/>
    </svg>`
  },
  bear: {
    label: "Beruang Hangat",
    bg: "linear-gradient(135deg, #DCEEE4, #E9F5EE)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="28" r="9" fill="#E8C9B0" stroke="#3A7D60" stroke-width="2.5"/>
      <circle cx="22" cy="28" r="4.5" fill="#FCE5EC"/>
      <circle cx="58" cy="28" r="9" fill="#E8C9B0" stroke="#3A7D60" stroke-width="2.5"/>
      <circle cx="58" cy="28" r="4.5" fill="#FCE5EC"/>
      <circle cx="40" cy="46" r="23" fill="#F2DBC7" stroke="#3A7D60" stroke-width="2.5"/>
      <ellipse cx="40" cy="52" rx="10" ry="7.5" fill="#FFFFFF"/>
      <circle cx="31" cy="42" r="2.8" fill="#214E3B"/>
      <circle cx="49" cy="42" r="2.8" fill="#214E3B"/>
      <ellipse cx="40" cy="49" rx="3.2" ry="2.2" fill="#3A7D60"/>
      <path d="M36 54C38 56 42 56 44 54" stroke="#214E3B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  cat: {
    label: "Kucing Manis",
    bg: "linear-gradient(135deg, #FEF3C7, #FCE5EC)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 40L20 18L36 28Z" fill="#FFF7EB" stroke="#DE7C95" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M58 40L60 18L44 28Z" fill="#FFF7EB" stroke="#DE7C95" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="40" cy="47" r="22" fill="#FFF7EB" stroke="#DE7C95" stroke-width="2.5"/>
      <circle cx="32" cy="45" r="2.8" fill="#214E3B"/>
      <circle cx="48" cy="45" r="2.8" fill="#214E3B"/>
      <ellipse cx="26" cy="51" rx="3.8" ry="2.2" fill="#F8D1DC"/>
      <ellipse cx="54" cy="51" rx="3.8" ry="2.2" fill="#F8D1DC"/>
      <path d="M35 52C37 54.5 39 54.5 40 52.5C41 54.5 43 54.5 45 52" stroke="#A64B63" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M16 48H24M17 53H24M56 48H64M56 53H63" stroke="#DE7C95" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  },
  sprout: {
    label: "Tunas Harapan",
    bg: "linear-gradient(135deg, #D8F3DC, #B7E4C7)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="48" r="21" fill="#FFFFFF" stroke="#3A7D60" stroke-width="2.5"/>
      <path d="M40 27V16" stroke="#3A7D60" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M40 22C32 14 23 18 26 25C29 30 37 27 40 22Z" fill="#74C69D" stroke="#3A7D60" stroke-width="2"/>
      <path d="M40 20C48 12 57 16 54 23C51 28 43 25 40 20Z" fill="#B7E4C7" stroke="#3A7D60" stroke-width="2"/>
      <circle cx="32" cy="47" r="2.8" fill="#214E3B"/>
      <circle cx="48" cy="47" r="2.8" fill="#214E3B"/>
      <ellipse cx="26" cy="52" rx="3.8" ry="2.2" fill="#FCE5EC"/>
      <ellipse cx="54" cy="52" rx="3.8" ry="2.2" fill="#FCE5EC"/>
      <path d="M35 54C37.5 57 42.5 57 45 54" stroke="#3A7D60" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  flower: {
    label: "Bunga Sakura",
    bg: "linear-gradient(135deg, #FCE5EC, #EDE9FE)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="21" r="11" fill="#F8D1DC"/>
      <circle cx="58" cy="34" r="11" fill="#FCE5EC"/>
      <circle cx="51" cy="55" r="11" fill="#F8D1DC"/>
      <circle cx="29" cy="55" r="11" fill="#FCE5EC"/>
      <circle cx="22" cy="34" r="11" fill="#F8D1DC"/>
      <circle cx="40" cy="40" r="16" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <circle cx="34" cy="39" r="2.5" fill="#214E3B"/>
      <circle cx="46" cy="39" r="2.5" fill="#214E3B"/>
      <path d="M36 45C38 47.5 42 47.5 44 45" stroke="#A64B63" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`
  },
  star: {
    label: "Bintang Ceria",
    bg: "linear-gradient(135deg, #FEF3C7, #DCEEE4)",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 12L47.5 28.5L65.5 30.5L52 42.5L55.8 60L40 51L24.2 60L28 42.5L14.5 30.5L32.5 28.5L40 12Z" fill="#FFF3C4" stroke="#3A7D60" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="34" cy="40" r="2.6" fill="#214E3B"/>
      <circle cx="46" cy="40" r="2.6" fill="#214E3B"/>
      <path d="M36 46C38 48.2 42 48.2 44 46" stroke="#A64B63" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  }
};

function getAvatarHTML(avatarKey, size = 56) {
  const av = SAK_AVATARS[avatarKey] || SAK_AVATARS.bunny;
  return `<div class="avatar-circle" style="width:${size}px;height:${size}px;background:${av.bg};">${av.svg}</div>`;
}

/* Ilustrasi Hero Beranda (Hangat, Organik, Sage & Soft Pink) */
function getHeroIllustrationSVG() {
  return `<svg viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg" class="hero-svg">
    <defs>
      <linearGradient id="hBg" x1="0" y1="0" x2="320" y2="230" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E4F5EC"/>
        <stop offset="1" stop-color="#FCE7EE"/>
      </linearGradient>
    </defs>
    <rect x="10" y="10" width="300" height="210" rx="34" fill="url(#hBg)" stroke="#FFFFFF" stroke-width="3"/>
    <!-- Awan & Matahari Lembut -->
    <circle cx="255" cy="56" r="22" fill="#FEF3C7"/>
    <circle cx="255" cy="56" r="14" fill="#FDE68A"/>
    <path d="M44 68C44 60 51 54 59 54C62 46 70 42 79 44C87 45 92 52 93 59C100 60 105 65 105 71C105 77 100 82 93 82H54C48 82 44 76 44 68Z" fill="#FFFFFF" opacity="0.9"/>
    <!-- Bukit Hijau Sage -->
    <path d="M12 175C75 135 150 148 215 168C255 180 285 170 308 158V218H12V175Z" fill="#B7E4C7" opacity="0.7"/>
    <path d="M12 192C95 162 195 174 308 188V218H12V192Z" fill="#74C69D" opacity="0.55"/>
    <!-- Figur Orang Tua & Anak Bergandengan -->
    <circle cx="132" cy="108" r="18" fill="#F5D3C1"/>
    <path d="M114 106C114 94 123 86 134 86C145 86 151 95 150 106C145 99 125 97 114 106Z" fill="#214E3B"/>
    <path d="M112 176C112 146 120 130 132 130C144 130 152 146 152 176H112Z" fill="#3A7D60"/>
    <!-- Anak Ceria -->
    <circle cx="182" cy="126" r="14" fill="#F7DAC8"/>
    <path d="M168 124C169 114 176 109 184 109C191 109 196 116 196 124C190 119 175 119 168 124Z" fill="#A64B63"/>
    <path d="M168 176C168 153 174 142 182 142C190 142 196 153 196 176H168Z" fill="#DE7C95"/>
    <!-- Tangan Bergandengan + Hati Melayang -->
    <path d="M148 148C156 152 162 152 170 150" stroke="#F5D3C1" stroke-width="5" stroke-linecap="round"/>
    <path d="M158 120C158 115 164 113 167 117C170 113 176 115 176 120C176 126 167 132 167 132C167 132 158 126 158 120Z" fill="#DE7C95"/>
    <!-- Lencana Pita Kuning SAK di Sudut -->
    <rect x="24" y="18" width="54" height="24" rx="12" fill="#1E1F21" stroke="#FFC700" stroke-width="1.8"/>
    <text x="51" y="34" text-anchor="middle" fill="#FFD426" font-family="Quicksand, sans-serif" font-size="11" font-weight="800">SAK 🎗️</text>
    <!-- Bintang & Bunga Kecil -->
    <circle cx="222" cy="112" r="5" fill="#FFFFFF"/>
    <circle cx="88" cy="126" r="4" fill="#DE7C95" opacity="0.6"/>
    <circle cx="235" cy="155" r="6" fill="#FCE5EC"/>
    <circle cx="235" cy="155" r="2.5" fill="#DE7C95"/>
    <circle cx="72" cy="166" r="6" fill="#FFFFFF"/>
    <circle cx="72" cy="166" r="2.5" fill="#3A7D60"/>
  </svg>`;
}

/* Cover Ilustrasi Pastel untuk Artikel, Aktivitas & Album (Mengganti Tampilan Full Teks) */
function getCoverIllustrationSVG(theme = "selfcare") {
  const scenes = {
    selfcare: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#FCE5EC"/><stop offset="1" stop-color="#DCEEE4"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g1)"/>
      
      <circle cx="210" cy="28" r="28" fill="#FFFFFF" opacity="0.5"/>
      <rect x="92" y="52" width="56" height="36" rx="14" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <path d="M148 60H156C161 60 164 64 164 69C164 74 161 78 156 78H148" stroke="#DE7C95" stroke-width="2.5"/>
      <path d="M108 42C108 36 114 36 114 30M124 42C124 36 130 36 130 30" stroke="#3A7D60" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M56 76C56 62 72 56 80 68C68 78 58 80 56 76Z" fill="#74C69D"/>
      <circle cx="195" cy="74" r="9" fill="#F8D1DC"/>
    </svg>`,
    sunshine: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g2" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#FEF3C7"/><stop offset="1" stop-color="#DCEEE4"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g2)"/>
      
      <circle cx="130" cy="58" r="24" fill="#FDE68A" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M78 74C78 65 86 58 95 59C98 51 108 48 116 53C124 53 130 60 130 68C136 69 140 74 140 80H86C81 80 78 77 78 74Z" fill="#FFFFFF" opacity="0.92"/>
      <path d="M150 76C150 70 156 66 162 67C165 61 172 59 178 63C184 63 188 68 188 74C192 75 195 78 195 82H156C152 82 150 79 150 76Z" fill="#FFFFFF" opacity="0.85"/>
      <circle cx="52" cy="34" r="6" fill="#DE7C95" opacity="0.5"/>
      <circle cx="212" cy="36" r="8" fill="#74C69D" opacity="0.5"/>
    </svg>`,
    painting: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g3" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#E2F4EA"/><stop offset="1" stop-color="#FCE5EC"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g3)"/>
      
      <path d="M88 58C88 38 108 26 132 28C156 30 172 44 170 60C168 72 154 72 148 76C142 80 144 90 128 90C104 90 88 76 88 58Z" fill="#FFFFFF" stroke="#3A7D60" stroke-width="2.5"/>
      <circle cx="110" cy="48" r="7" fill="#DE7C95"/>
      <circle cx="130" cy="42" r="7" fill="#FDE68A"/>
      <circle cx="150" cy="52" r="7" fill="#74C69D"/>
      <circle cx="112" cy="68" r="6" fill="#C4B5FD"/>
      <circle cx="132" cy="76" r="5" fill="#E2F4EA"/>
    </svg>`,
    calmcloud: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g4" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#E0F2FE"/><stop offset="1" stop-color="#FCE5EC"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g4)"/>
      
      <circle cx="130" cy="55" r="34" fill="#FFFFFF" opacity="0.75"/>
      <circle cx="130" cy="55" r="22" fill="#DCEEE4" stroke="#3A7D60" stroke-width="2"/>
      <path d="M122 55C122 50 128 48 130 52C132 48 138 50 138 55C138 60 130 65 130 65C130 65 122 60 122 55Z" fill="#DE7C95"/>
      <circle cx="66" cy="42" r="10" fill="#FFFFFF" opacity="0.65"/>
      <circle cx="198" cy="68" r="12" fill="#FFFFFF" opacity="0.65"/>
    </svg>`,
    community: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g5" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#FCE5EC"/><stop offset="1" stop-color="#E7F5ED"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g5)"/>
      
      <circle cx="102" cy="46" r="14" fill="#FFFFFF" stroke="#3A7D60" stroke-width="2.5"/>
      <path d="M84 86C84 70 92 62 102 62C112 62 120 70 120 86" fill="#74C69D"/>
      <circle cx="158" cy="46" r="14" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2.5"/>
      <path d="M140 86C140 70 148 62 158 62C168 62 176 70 176 86" fill="#F8D1DC"/>
      <path d="M124 38C124 33 129 31 132 35C135 31 140 33 140 38C140 43 132 48 132 48C132 48 124 43 124 38Z" fill="#DE7C95"/>
    </svg>`,
    garden: `<svg viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g6" x1="0" y1="0" x2="260" y2="110"><stop stop-color="#D8F3DC"/><stop offset="1" stop-color="#FEF3C7"/></linearGradient></defs>
      <rect width="260" height="110" fill="url(#g6)"/>
      
      <path d="M0 86C70 64 180 68 260 88V110H0V86Z" fill="#74C69D" opacity="0.6"/>
      <rect x="86" y="54" width="8" height="32" rx="4" fill="#A64B63" opacity="0.5"/>
      <circle cx="90" cy="44" r="20" fill="#52B788" opacity="0.8"/>
      <circle cx="168" cy="58" r="12" fill="#FFFFFF"/>
      <circle cx="168" cy="58" r="5" fill="#DE7C95"/>
      <circle cx="195" cy="30" r="14" fill="#FDE68A"/>
    </svg>`
  };
  return svgToImgHTML(scenes[theme] || scenes.selfcare, "Cover Artikel SAK", "sak-img-cover");
}

/* Circular Progress Ring SVG untuk Health Journey Orang Tua */
function renderProgressRingSVG(percent, centerTop, centerBottom) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return `
    <div class="progress-ring-wrap">
      <svg width="116" height="116" viewBox="0 0 116 116">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="116" y2="116">
            <stop offset="0%" stop-color="#3A7D60"/>
            <stop offset="55%" stop-color="#FFC700"/>
            <stop offset="100%" stop-color="#DE7C95"/>
          </linearGradient>
        </defs>
        <circle cx="58" cy="58" r="${r}" fill="none" stroke="rgba(58,125,96,0.12)" stroke-width="10"/>
        <circle cx="58" cy="58" r="${r}" fill="none" stroke="url(#ringGrad)" stroke-width="10"
                stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
                transform="rotate(-90 58 58)" style="transition: stroke-dashoffset 0.6s ease;"/>
      </svg>
      <div class="progress-ring-text">
        <strong>${centerTop}</strong>
        <span>${centerBottom}</span>
      </div>
    </div>
  `;
}

/* Sapaan Otomatis Sesuai Jam */
function getGreetingByTime() {
  const h = new Date().getHours();
  if (h < 11) return "Selamat Pagi";
  if (h < 15) return "Selamat Siang";
  if (h < 18) return "Selamat Sore";
  return "Selamat Malam";
}


/* ============================================================
   V18: TEMPLATE ILUSTRASI FOTO KEGIATAN (ALBUM & PREVIEW)
   Agar galeri kegiatan tidak pernah kosong meski foto asli belum diunggah
   ============================================================ */
function getAlbumPhotoSVG(theme = "painting") {
  const photos = {
    painting: `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ap1" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#E4F5EC"/><stop offset="0.55" stop-color="#FDF5D7"/><stop offset="1" stop-color="#FCE5EC"/>
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ap1)"/>
      <!-- Dinding & Dekorasi Bunting Ruang SAK -->
      <path d="M0 24 Q80 44 160 24 T320 26" stroke="#2B3330" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.35"/>
      <polygon points="40,30 56,33 47,47" fill="#F2C94C"/>
      <polygon points="88,34 104,33 96,49" fill="#DE7C95"/>
      <polygon points="136,28 152,26 145,42" fill="#74C69D"/>
      <polygon points="212,28 228,31 219,45" fill="#F2C94C"/>
      <polygon points="262,31 278,28 271,44" fill="#DE7C95"/>
      <!-- Meja Gambar & Kertas Origami -->
      <rect x="34" y="120" width="252" height="60" rx="18" fill="#FFFFFF" stroke="#DCEEE4" stroke-width="2.5"/>
      <rect x="64" y="108" width="88" height="54" rx="10" fill="#FFFDF8" stroke="#F2C94C" stroke-width="2" transform="rotate(-4 64 108)"/>
      <!-- Gambar Pelangi & Matahari di Kertas -->
      <path d="M80 144 C88 126 118 126 126 144" stroke="#DE7C95" stroke-width="4" stroke-linecap="round"/>
      <path d="M87 144 C93 132 113 132 119 144" stroke="#F2C94C" stroke-width="4" stroke-linecap="round"/>
      <path d="M94 144 C98 138 108 138 112 144" stroke="#74C69D" stroke-width="4" stroke-linecap="round"/>
      <!-- Origami Burung Bangau Pastel -->
      <polygon points="196,118 222,94 232,124" fill="#FCE5EC" stroke="#DE7C95" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="196,118 232,124 212,138" fill="#F8D1DC" stroke="#DE7C95" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="222,94 246,102 232,114" fill="#FFFFFF" stroke="#DE7C95" stroke-width="2" stroke-linejoin="round"/>
      <!-- Krayon Warna-Warni -->
      <rect x="166" y="146" width="38" height="9" rx="4" fill="#3A7D60" transform="rotate(-12 166 146)"/>
      <rect x="174" y="158" width="38" height="9" rx="4" fill="#DE7C95" transform="rotate(6 174 158)"/>
      <rect x="224" y="150" width="38" height="9" rx="4" fill="#F2C94C" transform="rotate(-5 224 150)"/>
      <!-- Anak Ceria di Belakang Meja -->
      <circle cx="110" cy="78" r="20" fill="#F6D7C5"/>
      <path d="M90 76C91 61 101 55 112 55C123 55 130 63 130 76C122 69 98 69 90 76Z" fill="#2B3330"/>
      <circle cx="103" cy="78" r="2.2" fill="#2B3330"/>
      <circle cx="117" cy="78" r="2.2" fill="#2B3330"/>
      <path d="M105 86C108 89 112 89 115 86" stroke="#A64B63" stroke-width="2" stroke-linecap="round"/>
      <path d="M88 120C90 103 98 98 110 98C122 98 130 103 132 120H88Z" fill="#74C69D"/>
    </svg>`,
    garden: `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ap2" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#E2F4EA"/><stop offset="0.5" stop-color="#FEF6D8"/><stop offset="1" stop-color="#DCEEE4"/>
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ap2)"/>
      <!-- Matahari & Awan -->
      <circle cx="268" cy="42" r="22" fill="#FDE68A"/>
      <circle cx="268" cy="42" r="14" fill="#F2C94C"/>
      <path d="M36 52C36 45 43 40 50 41C53 34 61 31 69 34C76 35 81 41 81 47C87 48 91 52 91 57C91 62 87 66 81 66H44C39 66 36 60 36 52Z" fill="#FFFFFF" opacity="0.9"/>
      <!-- Pohon Taman RSSA -->
      <rect x="64" y="88" width="12" height="52" rx="6" fill="#A67C52" opacity="0.7"/>
      <circle cx="70" cy="74" r="28" fill="#74C69D" opacity="0.85"/>
      <circle cx="52" cy="82" r="18" fill="#52B788" opacity="0.75"/>
      <circle cx="88" cy="84" r="18" fill="#B7E4C7" opacity="0.85"/>
      <!-- Rumput Bukit -->
      <path d="M0 134 C80 112 220 116 320 138 V180 H0 Z" fill="#A3DFBE"/>
      <path d="M0 152 C110 134 210 140 320 154 V180 H0 Z" fill="#74C69D" opacity="0.7"/>
      <!-- Tikar Piknik & Buku Dongeng -->
      <ellipse cx="176" cy="148" rx="76" ry="18" fill="#FFFDF7" stroke="#F2C94C" stroke-width="2"/>
      <!-- Kakak Relawan & Boneka Tangan -->
      <circle cx="152" cy="96" r="15" fill="#F5D3C1"/>
      <path d="M137 94C138 82 145 78 153 78C162 78 167 84 167 94Z" fill="#2B3330"/>
      <path d="M136 144C137 122 143 113 152 113C161 113 167 122 168 144H136Z" fill="#3A7D60"/>
      <!-- Anak Mendengarkan Cerita -->
      <circle cx="206" cy="108" r="13" fill="#F7DAC8"/>
      <path d="M193 106C194 97 200 93 207 93C214 93 219 98 219 106Z" fill="#A64B63"/>
      <path d="M193 144C194 127 199 121 206 121C213 121 218 127 219 144H193Z" fill="#DE7C95"/>
      <!-- Boneka Tangan Kelinci & Hati -->
      <circle cx="178" cy="106" r="7" fill="#FFFFFF" stroke="#DE7C95" stroke-width="1.8"/>
      <ellipse cx="175" cy="97" rx="2.5" ry="6" fill="#FFFFFF" stroke="#DE7C95" stroke-width="1.5"/>
      <ellipse cx="181" cy="97" rx="2.5" ry="6" fill="#FFFFFF" stroke="#DE7C95" stroke-width="1.5"/>
      <circle cx="256" cy="144" r="6" fill="#FFFFFF"/>
      <circle cx="256" cy="144" r="2.5" fill="#DE7C95"/>
    </svg>`,
    selfcare: `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ap3" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FCE5EC"/><stop offset="0.55" stop-color="#FFF7DF"/><stop offset="1" stop-color="#DCEEE4"/>
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ap3)"/>
      <!-- Balok Edukasi & Manik Gelang -->
      <rect x="48" y="108" width="42" height="42" rx="10" fill="#FCEBA8" stroke="#2B3330" stroke-width="2"/>
      <text x="69" y="135" text-anchor="middle" fill="#2B3330" font-family="Quicksand, sans-serif" font-size="18" font-weight="800">A</text>
      <rect x="94" y="108" width="42" height="42" rx="10" fill="#B7E4C7" stroke="#3A7D60" stroke-width="2"/>
      <text x="115" y="135" text-anchor="middle" fill="#214E3B" font-family="Quicksand, sans-serif" font-size="18" font-weight="800">B</text>
      <rect x="70" y="62" width="42" height="42" rx="10" fill="#F8D1DC" stroke="#A64B63" stroke-width="2"/>
      <text x="91" y="89" text-anchor="middle" fill="#A64B63" font-family="Quicksand, sans-serif" font-size="18" font-weight="800">C</text>
      <!-- Untaian Gelang Manik Keberanian -->
      <path d="M168 124 C188 76 248 76 268 124 C252 152 184 152 168 124 Z" stroke="#2B3330" stroke-width="2" stroke-dasharray="4 3" fill="none" opacity="0.4"/>
      <circle cx="174" cy="112" r="11" fill="#DE7C95" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="194" cy="92" r="11" fill="#F2C94C" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="222" cy="88" r="12" fill="#74C69D" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="248" cy="98" r="11" fill="#C4B5FD" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="262" cy="122" r="11" fill="#F8D1DC" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="238" cy="142" r="11" fill="#FCEBA8" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="204" cy="142" r="11" fill="#B7E4C7" stroke="#FFFFFF" stroke-width="2.5"/>
      <!-- Bintang Dekoratif -->
      <circle cx="262" cy="44" r="7" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="48" cy="46" r="5" fill="#F2C94C" opacity="0.7"/>
    </svg>`,
    sunshine: `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ap4" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FDF5D7"/><stop offset="0.5" stop-color="#E4F5EC"/><stop offset="1" stop-color="#FCE5EC"/>
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ap4)"/>
      <!-- Kanvas Bintang Harapan -->
      <rect x="64" y="28" width="192" height="124" rx="20" fill="#FFFFFF" stroke="#F2C94C" stroke-width="2.5"/>
      <path d="M160 48L170 72L196 74L176 91L182 116L160 103L138 116L144 91L124 74L150 72L160 48Z" fill="#FCEBA8" stroke="#2B3330" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="152" cy="84" r="2.6" fill="#2B3330"/>
      <circle cx="168" cy="84" r="2.6" fill="#2B3330"/>
      <path d="M155 92C158 95 162 95 165 92" stroke="#A64B63" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Bintang Kecil & Hati di Sekitar -->
      <circle cx="96" cy="64" r="7" fill="#FCE5EC"/>
      <circle cx="224" cy="66" r="8" fill="#DCEEE4"/>
      <circle cx="102" cy="126" r="6" fill="#F2C94C" opacity="0.7"/>
      <circle cx="218" cy="124" r="6" fill="#DE7C95" opacity="0.6"/>
      <!-- Teks Kecil Ceria -->
      <rect x="116" y="130" width="88" height="10" rx="5" fill="#DCEEE4"/>
    </svg>`
  };
  return svgToImgHTML(photos[theme] || photos.painting, "Ilustrasi Kegiatan SAK", "sak-img-cover");
}

/* Cover Ilustrasi untuk Kartu Panduan Orang Tua (panduan.html) */
function getPanduanCoverTheme(kategori) {
  if (!kategori) return "selfcare";
  if (kategori.includes("Nutrisi")) return "garden";
  if (kategori.includes("Mental")) return "selfcare";
  if (kategori.includes("Medis")) return "calmcloud";
  return "sunshine";
}
