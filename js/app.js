const SAK_WA_CHANNEL_URL = "https://whatsapp.com/channel/0029Vb9AXeWCnA80Yt4SUe3z";

const defaultData = {
  pasien: [
    {
      id: "SAK-001",
      kodeAkses: "081234567801",
      password: "arka123",
      namaOrtu: "Bunda Rina",
      personalisasi: { selesai: false, panggilan: "Bunda Rina", avatar: "bunny", tema: "blend", fontBesar: false, minat: "Mewarnai & Seni" },
      nama: "Adik Arka",
      usia: "5 Tahun (TK)",
      kategori: "Kanker",
      detailPenyakit: "Leukemia (ALL)",
      statusKemo: "Stabil — Lanjut Kemo",
      siklusSaatIni: 3,
      jadwalBerikutnya: "Senin, 30 Nov 2026 • 08.30 WIB",
      catatanMedis: "HB & Leukosit stabil. Ananda siap menjalani siklus kemo berikutnya dengan pendampingan ceria.",
      hadirHariIni: true,
      preferensiAnak: "Ingin ditemani & sangat suka mewarnai",
      beads: [
        { nama: "Pejuang Kemo", emoji: "⚪", warna: "#E2F4EA", arti: "Berani menyelesaikan siklus kemoterapi dengan hebat", tanggal: "14 Nov 2026" },
        { nama: "Seniman Cilik", emoji: "🎨", warna: "#FCE5EC", arti: "Aktif mewarnai & membuat origami di ruang SAK", tanggal: "21 Nov 2026" },
        { nama: "Bintang Ceria", emoji: "⭐", warna: "#FEF3C7", arti: "Tetap tersenyum & menyemangati teman lainnya", tanggal: "26 Nov 2026" }
      ],
      dreams: [
        "Pergi ke Jatim Park melihat dinosaurus bersama Ayah & Bunda 🦕",
        "Makan es krim stroberi buatan Ibu di taman 🌸"
      ],
      dailyLogs: [
        { tanggal: "28 Nov 2026", nafsuMakan: "Baik / Lahap", gejala: "Tidak ada keluhan", catatan: "Tidur nyenyak semalam." }
      ],
      moodOrtu: { label: "Tenang & Bersyukur", emoji: "🌿", tanggal: "28 Nov 2026", catatan: "Hari ini Arka ceria, saya jadi lebih tenang." },
      parentJournals: [
        { tanggal: "27 Nov 2026", isi: "Hari ini Arka ketawa lepas waktu melipat origami burung. Rasanya lega banget melihat semangatnya kembali." }
      ]
    },
    {
      id: "SAK-002",
      kodeAkses: "081234567802",
      password: "naya123",
      namaOrtu: "Bunda Sari",
      personalisasi: { selesai: false, panggilan: "Bunda Sari", avatar: "flower", tema: "blend", fontBesar: false, minat: "Tips Rest Day" },
      nama: "Adik Naya",
      usia: "6 Tahun (TK)",
      kategori: "Ginjal",
      detailPenyakit: "Sindrom Nefrotik",
      statusKemo: "Rest Day (1 Minggu)",
      siklusSaatIni: 2,
      jadwalBerikutnya: "Senin, 7 Des 2026 • Kontrol Ulang",
      catatanMedis: "Masa pemulihan 1 minggu di rumah setelah fase awal. Pastikan istirahat cukup dan makanan higienis.",
      hadirHariIni: true,
      preferensiAnak: "Sedang sensitif / lebih nyaman bermain mandiri",
      beads: [
        { nama: "Pemberani Cek Lab", emoji: "💛", warna: "#FEF3C7", arti: "Hebat dan tenang saat pemeriksaan laboratorium", tanggal: "18 Nov 2026" },
        { nama: "Langkah Hebat", emoji: "🌸", warna: "#FCE5EC", arti: "Menjalani masa rest day dengan disiplin", tanggal: "25 Nov 2026" }
      ],
      dreams: [
        "Bersepeda sore keliling kompleks bersama kakak 🚲"
      ],
      dailyLogs: [
        { tanggal: "28 Nov 2026", nafsuMakan: "Sedang", gejala: "Sedikit lelah", catatan: "Banyak istirahat & minum air hangat." }
      ],
      moodOrtu: { label: "Sedikit Cemas", emoji: "🌧️", tanggal: "28 Nov 2026", catatan: "Agak khawatir menunggu hasil kontrol minggu depan." },
      parentJournals: [
        { tanggal: "26 Nov 2026", isi: "Sempat khawatir karena Naya agak pendiam, tapi setelah membaca panduan rest day jadi lebih tenang." }
      ]
    },
    {
      id: "SAK-003",
      kodeAkses: "081234567803",
      password: "bima123",
      namaOrtu: "Ayah Hendra",
      personalisasi: { selesai: false, panggilan: "Ayah Hendra", avatar: "bear", tema: "blend", fontBesar: false, minat: "Ketenangan Hati" },
      nama: "Adik Bima",
      usia: "9 Tahun (SD)",
      kategori: "Autoimun",
      detailPenyakit: "Autoimun Pediatrik",
      statusKemo: "Fokus Kestabilan",
      siklusSaatIni: 2,
      jadwalBerikutnya: "Rabu, 2 Des 2026 • Cek Lab Ulang",
      catatanMedis: "Jadwal tindakan ditunda sementara untuk fokus menaikkan trombosit dan menjaga daya tahan.",
      hadirHariIni: false,
      preferensiAnak: "Suka mendengarkan dongeng & tebak gambar",
      beads: [
        { nama: "Pendongeng Cilik", emoji: "📖", warna: "#EDE9FE", arti: "Antusias mendengarkan cerita bersama relawan", tanggal: "19 Nov 2026" }
      ],
      dreams: [
        "Kembali masuk sekolah dan main bola bareng teman kelas ⚽"
      ],
      dailyLogs: [
        { tanggal: "27 Nov 2026", nafsuMakan: "Baik / Lahap", gejala: "Tidak ada keluhan", catatan: "Fokus makan sayur dan buah matang." }
      ],
      moodOrtu: { label: "Butuh Teman Bicara", emoji: "🤍", tanggal: "27 Nov 2026", catatan: "Ingin ngobrol sebentar soal pengaturan waktu kerja dan jaga Bima." },
      parentJournals: []
    }
  ],
  artikelPanduan: [
    {
      id: "art-1",
      kategori: "Nutrisi & Rest Day",
      emoji: "🥣",
      judul: "Menu & Camilan Aman Saat Masa Rest Day 1 Minggu",
      ringkasan: "Panduan memilih makanan matang higienis untuk menjaga daya tahan tubuh anak di rumah.",
      isi: [
        "Pastikan seluruh makanan dimasak hingga matang sempurna (hindari lalapan mentah, telur setengah matang, atau jajanan terbuka).",
        "Berikan porsi kecil namun sering (5–6 kali sehari) jika nafsu makan anak sedang menurun pascakemo.",
        "Pilih buah yang berkulit tebal dan bisa dikupas sendiri seperti pisang, jeruk, atau alpukat setelah dicuci bersih.",
        "Sediakan camilan lembut tinggi protein seperti puding susu, bubur kacang hijau, atau sup krim hangat."
      ]
    },
    {
      id: "art-2",
      kategori: "Kesehatan Mental",
      emoji: "🧸",
      judul: "Menjaga Mood & Semangat Anak Usia TK Sebelum Kemo",
      ringkasan: "Pendekatan lembut agar anak tidak takut saat datang ke RSSA dan ruang bermain SAK.",
      isi: [
        "Gunakan bahasa yang jujur namun menenangkan; hindari menakut-nakuti anak dengan kata suntikan atau hukuman.",
        "Izinkan anak membawa satu benda kesayangannya (boneka kecil atau buku gambar) sebagai teman berani.",
        "Manfaatkan Ruang Bermain SAK — biarkan anak memilih sendiri apakah ingin bermain ditemani kakak relawan atau bermain tenang di dekat orang tua.",
        "Rayakan setiap keberanian kecil dengan pujian hangat atau koleksi Manik Keberanian (Beads of Courage) digital."
      ]
    },
    {
      id: "art-3",
      kategori: "Kewaspadaan Medis",
      emoji: "🩺",
      judul: "Tanda-Tanda yang Perlu Segera Dikoordinasikan ke Tim Medis",
      ringkasan: "Kenali sinyal tubuh anak selama di rumah agar penanganan selalu tepat waktu.",
      isi: [
        "Suhu tubuh mencapai 38°C atau lebih selama masa rest day di rumah.",
        "Muncul memar mendadak, mimisan yang sulit berhenti, atau bintik merah kecil di kulit.",
        "Anak tampak sangat lemas, menolak minum dalam waktu lama, atau muntah berulang.",
        "Catat gejala harian di menu Health Journey agar dokter di RSSA dapat melihat riwayatnya dengan cepat saat kontrol."
      ]
    },
    {
      id: "art-4",
      kategori: "Nutrisi & Rest Day",
      emoji: "💧",
      judul: "Tips Menjaga Cairan Tubuh & Kebersihan Mulut Anak",
      ringkasan: "Langkah sederhana mencegah sariawan dan dehidrasi ringan selama fase pemulihan.",
      isi: [
        "Tawarkan air putih matang sedikit demi sedikit secara berkala menggunakan sedotan warna-warni kesukaan anak.",
        "Gunakan sikat gigi anak berbulu ekstra lembut dan ajak berkumur perlahan setelah makan.",
        "Hindari minuman terlalu asam atau bersoda apabila mulut anak sedang terasa sensitif."
      ]
    },
    {
      id: "art-5",
      kategori: "Kesehatan Mental",
      emoji: "🌸",
      judul: "Merawat Kesehatan Hati Orang Tua Pendamping (Self-Care)",
      ringkasan: "Orang tua yang tenang adalah sandaran terkuat bagi proses pemulihan ananda.",
      isi: [
        "Tidak apa-apa merasa lelah; izinkan diri Anda beristirahat bergantian dengan anggota keluarga lain.",
        "Gunakan fitur Jurnal Harian di Portal Orang Tua untuk menuangkan pikiran tanpa rasa dihakimi.",
        "Berbagilah cerita ringan dengan sesama orang tua di SAK atau pendamping kami agar beban terasa lebih ringan."
      ]
    },
    {
      id: "art-6",
      kategori: "Kewaspadaan Medis",
      emoji: "🧼",
      judul: "Menyiapkan Kamar & Lingkungan Rumah yang Ramah Imun",
      ringkasan: "Kebiasaan higienis sederhana di rumah agar risiko infeksi tetap minimal.",
      isi: [
        "Biasakan seluruh anggota keluarga mencuci tangan dengan sabun sebelum berinteraksi dengan anak.",
        "Ganti seprai dan sarung bantal secara rutin serta pastikan sirkulasi udara kamar cukup baik.",
        "Batasi kunjungan tamu yang sedang flu atau batuk selama masa rest day 1 minggu."
      ]
    }
  ],
  kisahSemangat: [
    { penulis: "Bunda Rina (Ibu Adik Arka)", peran: "Keluarga SAK • Kanker", kutipan: "Dulu setiap mau jadwal kemo rasanya deg-degan sekali. Sekarang Arka justru semangat karena tahu bisa mewarnai di SAK dan mengumpulkan bintang keberaniannya." },
    { penulis: "Ayah Hendra (Ayah Adik Bima)", peran: "Keluarga SAK • Autoimun", kutipan: "Bertemu sesama orang tua di SAK membuat kami sadar bahwa kami tidak berjuang sendirian. Saling menguatkan itu obat paling ampuh bagi orang tua." },
    { penulis: "Ibu Naf (Koordinator SAK RSSA)", peran: "Pendamping SAK", kutipan: "Melihat satu senyuman kecil anak-anak di ruang bermain adalah energi luar biasa. Ketika hati mereka gembira, tubuh mereka pun lebih kuat berjuang." },
    { penulis: "Bunda Sari (Ibu Adik Naya)", peran: "Keluarga SAK • Ginjal", kutipan: "Panduan rest day di website ini sangat membantu saya yang awalnya bingung memilih camilan aman di rumah. Naya jadi jauh lebih nyaman." }
  ],
  pesanSemangatOrtu: [
    { dari: "Bunda Rina", waktu: "Hari ini", pesan: "Semangat untuk semua Ayah & Bunda pejuang di RSSA hari ini! Semoga hasil lab anak-anak kita stabil semua ya 💚" },
    { dari: "Bunda Sari", waktu: "Kemarin", pesan: "Terima kasih tim SAK sudah menemani Naya bermain. Pulang-pulang langsung lahap makannya 🌸" }
  ],
  artikelMotivasi: [
    {
      id: "mot-1",
      fotoUrl: "",
      coverTheme: "selfcare",
      tag: "Populer • IDAI Resmi",
      waktuBaca: "4 menit baca",
      emoji: "🤍",
      sumberResmi: "IDAI (Ikatan Dokter Anak Indonesia)",
      domainResmi: "idai.or.id",
      urlResmi: "https://www.idai.or.id/artikel/seputar-kesehatan-anak/kualitas-hidup-remaja-dengan-kondisi-penyakit-kronis",
      judul: "Menjaga Kualitas Hidup & Kekuatan Emosi Keluarga Mendampingi Anak dengan Penyakit Kronis",
      ringkasan: "Kedekatan keluarga dan dukungan kelompok sebaya berperan besar dalam menjaga perkembangan emosi anak. IDAI merangkum cara mendampingi anak secara utuh, fisik maupun mental.",
      kutipan: "Kondisi sakit bukan faktor tunggal penentu kebahagiaan anak—kedekatan keluarga dan rasa didengar adalah sumber kekuatan terbesarnya.",
      cocokMood: ["Sedikit Lelah", "Sedikit Cemas", "Butuh Teman Bicara"],
      poinInti: [
        "Dengarkan perasaan, kekhawatiran, dan harapan anak dengan bahasa yang hangat dan mudah dimengerti.",
        "Hindari sikap terlalu membatasi secara berlebihan; libatkan anak dalam langkah kecil agar ia merasa berdaya.",
        "Bergabung dengan kelompok pendukung sesama orang tua (seperti Sharing Circle SAK) membantu saling bertukar pengalaman dan menguatkan hati."
      ],
      paragraf: [
        "Artikel resmi dari Ikatan Dokter Anak Indonesia (IDAI) ini menyoroti bahwa perawatan anak dengan kondisi kronis tidak cukup hanya fokus pada obat, tetapi juga kesehatan mental anak dan psikososial orang tua.",
        "IDAI merekomendasikan keterlibatan keluarga yang tenang, komunikasi terbuka tanpa menghakimi, serta dukungan kelompok sebaya agar keluarga tidak merasa berjuang sendirian.",
        "Klik tombol di bawah untuk membaca artikel lengkap berbahasa Indonesia langsung di situs resmi IDAI."
      ]
    },
    {
      id: "mot-2",
      fotoUrl: "",
      coverTheme: "calmcloud",
      tag: "Edukasi Medis • IDAI",
      waktuBaca: "4 menit baca",
      emoji: "🩺",
      sumberResmi: "IDAI (Ikatan Dokter Anak Indonesia)",
      domainResmi: "idai.or.id",
      urlResmi: "https://www.idai.or.id/artikel/seputar-kesehatan-anak/mengenal-leukemia-pada-anak",
      judul: "Mengenal Leukemia pada Anak & Pentingnya Pemantauan Tanda Bahaya di Rumah",
      ringkasan: "Panduan lengkap berbahasa Indonesia dari dokter anak IDAI mengenai leukemia, gejala anemia/trombosit turun yang perlu diamati orang tua di rumah, dan harapan keberhasilan pengobatan.",
      kutipan: "Diagnosis dini, pemantauan rutin di rumah, serta pengobatan teratur bersama dokter memberikan harapan pemulihan yang jauh lebih baik.",
      cocokMood: ["Sedikit Cemas", "Tenang & Bersyukur"],
      poinInti: [
        "Kenali tanda-tanda seperti anak tampak pucat (anemia), lebam/mimisan (trombosit rendah), atau demam akibat penurunan daya tahan tubuh.",
        "Catat kondisi harian anak di rumah agar mudah disampaikan saat jadwal kontrol dan cek lab di RSSA.",
        "Selalu konsultasikan setiap perubahan gejala ke tim dokter agar penatalaksanaan tetap tepat waktu."
      ],
      paragraf: [
        "Leukemia merupakan salah satu jenis penyakit keganasan yang paling sering ditangani pada pasien anak di Indonesia, termasuk di ruang pendampingan SAK RSSA Malang.",
        "Ditulis langsung oleh dokter spesialis anak IDAI, artikel ini membantu Ayah dan Bunda memahami proses pemeriksaan darah tepi serta hal-hal praktis yang perlu diamati saat anak berada di rumah.",
        "Baca penjelasan medis selengkapnya langsung melalui halaman resmi IDAI di bawah ini."
      ]
    },
    {
      id: "mot-3",
      fotoUrl: "",
      coverTheme: "sunshine",
      tag: "Resmi Indonesia • Kemenkes RI",
      waktuBaca: "2 menit baca",
      emoji: "🇮🇩",
      sumberResmi: "Ayo Sehat Kemenkes RI",
      domainResmi: "ayosehat.kemkes.go.id",
      urlResmi: "https://ayosehat.kemkes.go.id/materi-medsos-kenali-gejala-kanker-pada-anak",
      judul: "Kenali Gejala Kanker pada Anak Sejak Dini (Materi Resmi Kemenkes RI)",
      ringkasan: "Materi edukasi resmi Kementerian Kesehatan RI dengan bahasa ringan dan infografis praktis bagi orang tua untuk mengenali gejala awal dan langkah pencegahan penyebaran.",
      kutipan: "Informasi yang tepat dari sumber resmi membantu orang tua mengambil langkah tenang tanpa tersesat kabar yang belum pasti.",
      cocokMood: ["Tenang & Bersyukur", "Semangat"],
      poinInti: [
        "Disusun resmi oleh Kementerian Kesehatan Republik Indonesia melalui portal Ayo Sehat.",
        "Merangkum gejala-gejala yang perlu diwaspadai orang tua dalam format yang singkat dan mudah dipahami.",
        "Bisa dibagikan kepada anggota keluarga lain agar seluruh keluarga kompak mendukung perawatan ananda."
      ],
      paragraf: [
        "Portal Ayo Sehat Kemenkes RI menyediakan materi edukasi kesehatan resmi berbahasa Indonesia yang telah ditinjau oleh tenaga kesehatan.",
        "Materi ini sangat cocok dibaca oleh orang tua maupun keluarga pendamping untuk menyamakan pemahaman mengenai perawatan dan kewaspadaan dini kanker pada anak.",
        "Klik tombol di bawah untuk membuka halaman materi resmi Ayo Sehat Kemenkes RI."
      ]
    },
    {
      id: "mot-4",
      fotoUrl: "",
      coverTheme: "painting",
      tag: "Kewaspadaan • IDAI",
      waktuBaca: "3 menit baca",
      emoji: "🌟",
      sumberResmi: "IDAI (Ikatan Dokter Anak Indonesia)",
      domainResmi: "idai.or.id",
      urlResmi: "https://www.idai.or.id/artikel/seputar-kesehatan-anak/kenali-tanda-awal-penyakit-keganasan-pada-anak",
      judul: "Mengapa Tubuh Anak Lebih Tangguh Menjalani Pengobatan Kanker?",
      ringkasan: "Penjelasan menenangkan dari IDAI bahwa sifat kanker anak berbeda dengan orang dewasa—banyak jenis kanker anak memberi respons sangat baik terhadap kemoterapi.",
      kutipan: "Tubuh anak memiliki daya adaptasi yang luar biasa dan banyak jenis keganasan anak merespons terapi dengan sangat baik.",
      cocokMood: ["Semangat", "Sedikit Lelah", "Tenang & Bersyukur"],
      poinInti: [
        "Sifat dan respons pengobatan kanker pada anak berbeda dibandingkan orang dewasa.",
        "Tubuh anak umumnya lebih tahan terhadap efek samping kemoterapi jika didampingi nutrisi dan istirahat cukup.",
        "Kepatuhan menjalani siklus pengobatan dan kontrol rutin menjadi kunci utama keberhasilan terapi."
      ],
      paragraf: [
        "Sering kali orang tua merasa sangat takut saat mendengar kata kemoterapi karena membayangkan kondisi pada orang dewasa.",
        "Dalam artikel resminya, IDAI menjelaskan bahwa tubuh anak justru memiliki ketahanan yang lebih baik terhadap terapi dan banyak kasus menunjukkan respons pengobatan yang menggembirakan.",
        "Baca artikel resmi IDAI selengkapnya melalui tautan terverifikasi di bawah ini."
      ]
    },
    {
      id: "mot-5",
      fotoUrl: "",
      coverTheme: "community",
      tag: "Rumah Singgah • YKAKI",
      waktuBaca: "3 menit baca",
      emoji: "🎗️",
      sumberResmi: "YKAKI Indonesia",
      domainResmi: "ykaki.org",
      urlResmi: "https://ykaki.org/rumah-kita/",
      judul: "Rumah Kita & Sekolah-Ku: Hangatnya Dukungan Rumah Singgah Pejuang Kanker Anak",
      ringkasan: "Mengenal peran rumah singgah dan ruang belajar/bermain bagi anak yang menjalani pengobatan panjang agar anak tetap ceria dan orang tua tidak berjuang sendirian.",
      kutipan: "Di balik pengobatan yang panjang, ruang bermain dan kebersamaan sesama orang tua adalah pelukan yang menjaga harapan tetap hidup.",
      cocokMood: ["Butuh Teman Bicara", "Sedikit Lelah", "Semangat"],
      poinInti: [
        "Pengobatan kanker anak membutuhkan ketekunan jangka panjang serta lingkungan yang aman bagi imunitas anak.",
        "Hadirnya rumah singgah dan ruang bermain seperti SAK di RSSA Malang serta YKAKI membantu meringankan beban mental keluarga.",
        "Anak tetap berhak bermain, belajar, dan berteman meski sedang dalam masa pengobatan."
      ],
      paragraf: [
        "Yayasan Kasih Anak Kanker Indonesia (YKAKI) mendampingi anak-anak pejuang kanker dan keluarganya melalui program Rumah Kita dan fasilitas pendidikan Sekolah-Ku di berbagai kota di Indonesia.",
        "Semangat pendampingan yang sama hadir di Sahabat Anak Kanker (SAK) RSSA Malang agar setiap anak datang kontrol dengan senyuman.",
        "Kunjungi halaman resmi Rumah Kita YKAKI di bawah ini untuk informasi selengkapnya."
      ]
    },
    {
      id: "mot-6",
      fotoUrl: "",
      coverTheme: "garden",
      tag: "Agenda Resmi • Kemenkes RI",
      waktuBaca: "2 menit baca",
      emoji: "🌻",
      sumberResmi: "Ayo Sehat Kemenkes RI",
      domainResmi: "ayosehat.kemkes.go.id",
      urlResmi: "https://ayosehat.kemkes.go.id/agenda-kegiatan/hari-kanker-anak-sedunia",
      judul: "Hari Kanker Anak Sedunia: Referensi Resmi Kemoterapi & Perawatan Anak",
      ringkasan: "Kumpulan topik resmi Kemenkes RI seputar Hari Kanker Anak Sedunia, pengenalan kemoterapi, pemeriksaan biopsi, dan edukasi keluarga pejuang kanker anak.",
      kutipan: "Setiap langkah kecil yang dijalani bersama tim medis, keluarga, dan komunitas membawa anak-anak kita lebih dekat menuju hari esok yang cerah.",
      cocokMood: ["Tenang & Bersyukur", "Semangat", "Butuh Teman Bicara"],
      poinInti: [
        "Memuat rujukan topik resmi Kemenkes RI terkait kemoterapi dan pemeriksaan penunjang.",
        "Menjadi pengingat gerakan solidaritas global bagi seluruh pejuang cilik dan orang tua hebat.",
        "Tersedia sepenuhnya dalam Bahasa Indonesia yang jelas dan terpercaya."
      ],
      paragraf: [
        "Halaman khusus Hari Kanker Anak Sedunia di portal Ayo Sehat Kemenkes RI menghimpun berbagai topik penting seputar perawatan dan pengobatan kanker anak di Indonesia.",
        "Ayah dan Bunda dapat membuka halaman resmi ini untuk menjelajahi topik-topik lanjutan sesuai kebutuhan ananda.",
        "Klik tombol di bawah untuk langsung menuju situs resmi Ayo Sehat Kemenkes RI."
      ]
    }
  ],
  rekomendasiAktivitas: [
    {
      id: "akt-1",
      kategori: "Me-Time Orang Tua",
      durasi: "5–10 Menit",
      emoji: "🍵",
      judul: "Jeda Teh Hangat & Tanpa Layar",
      deskripsi: "Duduk tenang sambil menikmati minuman hangat favorit tanpa melihat berita atau grup chat sejenak.",
      cocokMood: ["Sedikit Lelah", "Sedikit Cemas"],
      langkah: ["Seduh teh/air hangat atau kopi ringan favorit Anda.", "Tarik napas dalam 3 kali sebelum tegukan pertama.", "Biarkan bahu turun rileks dan nikmati 5 menit ketenangan."]
    },
    {
      id: "akt-2",
      kategori: "Me-Time Orang Tua",
      durasi: "10 Menit",
      emoji: "🚶",
      judul: "Jalan Santai Menghirup Udara Pagi",
      deskripsi: "Jalan kaki pelan di area taman terbuka RSSA atau sekitar rumah untuk melepas ketegangan otot.",
      cocokMood: ["Sedikit Lelah", "Tenang & Bersyukur", "Semangat"],
      langkah: ["Gunakan alas kaki yang nyaman dan berjalan pelan tanpa terburu-buru.", "Perhatikan 3 hal hijau atau langit di sekitar Anda.", "Regangkan leher dan punggung ringan setelah selesai."]
    },
    {
      id: "akt-3",
      kategori: "Bonding dengan Anak",
      durasi: "15 Menit",
      emoji: "🎨",
      judul: "Mewarnai Santai & Cerita 3 Kalimat",
      deskripsi: "Aktivitas rendah energi yang sangat disukai anak usia TK/SD selama masa rest day di rumah.",
      cocokMood: ["Tenang & Bersyukur", "Semangat"],
      langkah: ["Siapkan 1 lembar gambar dan beberapa krayon favorit anak.", "Ajak anak bergantian membuat cerita lucu 3 kalimat dari gambarnya.", "Puji pilihan warna anak dan pajang hasilnya di kamar."]
    },
    {
      id: "akt-4",
      kategori: "Bonding dengan Anak",
      durasi: "10 Menit",
      emoji: "🤲",
      judul: "Pijat Lembut Tangan & Kaki Sebelum Tidur",
      deskripsi: "Sentuhan lembut membantu anak merasa aman, rileks, dan tidur lebih nyenyak pascakemo.",
      cocokMood: ["Sedikit Lelah", "Sedikit Cemas", "Tenang & Bersyukur"],
      langkah: ["Gunakan losion bayi yang lembut dan aman di kulit anak.", "Usap perlahan telapak tangan dan kaki dengan gerakan melingkar ringan.", "Sambil mengusap, bisikkan kata-kata sayang bahwa ananda anak yang hebat."]
    },
    {
      id: "akt-5",
      kategori: "Jeda Ruang Tunggu",
      durasi: "5 Menit",
      emoji: "☁️",
      judul: "Permainan Tebak Gambar / Tebak Suara",
      deskripsi: "Mengalihkan rasa bosan atau tegang anak saat menunggu antrean poli/lab tanpa perlu banyak alat.",
      cocokMood: ["Sedikit Cemas", "Semangat"],
      langkah: ["Minta anak menebak nama hewan dari ciri-ciri lucu yang Anda sebutkan.", "Bergantian biarkan anak yang memberi tebak-tebakan untuk Anda.", "Berikan tepuk tangan kecil setiap kali berhasil menebak."]
    },
    {
      id: "akt-6",
      kategori: "Me-Time Orang Tua",
      durasi: "5 Menit",
      emoji: "✍️",
      judul: "Menulis 3 Hal Kecil yang Disyukuri Hari Ini",
      deskripsi: "Membantu pikiran lebih lega sebelum tidur dengan fokus pada hal hangat yang terjadi hari ini.",
      cocokMood: ["Butuh Teman Bicara", "Sedikit Cemas", "Tenang & Bersyukur"],
      langkah: ["Buka Jurnal Harian di Portal Orang Tua atau buku catatan kecil.", "Tulis 3 hal sederhana (misal: ananda lahap makan, cuaca sejuk, dibantu perawat ramah).", "Tutup hari dengan apresiasi untuk diri Anda sendiri."]
    },
    {
      id: "akt-7",
      kategori: "Jeda Ruang Tunggu",
      durasi: "10 Menit",
      emoji: "🎧",
      judul: "Dengarkan Audio Dongeng / Musik Lembut Bersama",
      deskripsi: "Menenangkan suasana hati anak dan orang tua secara bersamaan saat antrean sedang padat.",
      cocokMood: ["Sedikit Lelah", "Butuh Teman Bicara"],
      langkah: ["Putar audio dongeng anak atau musik instrumental lembut dengan volume pelan.", "Sandarkan kepala dengan nyaman sambil menemani anak menyimak.", "Tanyakan tokoh mana yang paling disukai anak setelah selesai."]
    },
    {
      id: "akt-8",
      kategori: "Bonding dengan Anak",
      durasi: "15 Menit",
      emoji: "🌈",
      judul: "Mengisi Papan Impian 'Kalau Sudah Sembuh Nanti'",
      deskripsi: "Menumbuhkan harapan dan semangat positif bersama ananda untuk melihat masa depan yang cerah.",
      cocokMood: ["Semangat", "Butuh Teman Bicara"],
      langkah: ["Tanyakan satu tempat atau makanan yang ingin dicoba anak saat sehat nanti.", "Tuliskan bersama di fitur Dream Board pada tab Grow & Courage.", "Ceritakan betapa serunya hari itu nanti bersama keluarga."]
    }
  ],
  sesiPendampinganOrtu: [
    { hari: "Selasa", jam: "10.00 - 11.30 WIB", judul: "Lingkar Cerita Bunda & Ayah (Sharing Circle)", pemandu: "Ibu Naf & Relawan Psikologi", lokasi: "Ruang Singgah SAK", deskripsi: "Sesi ngobrol santai sesama orang tua untuk saling menguatkan tanpa menghakimi." },
    { hari: "Kamis", jam: "10.00 - 11.00 WIB", judul: "Pendampingan Orang Tua Baru & Alur Kemo", pemandu: "Tim Pendamping SAK RSSA", lokasi: "Ruang Singgah SAK / Online WA", deskripsi: "Membantu orang tua yang baru memulai fase awal kemo agar tidak bingung dan merasa ditemani." },
    { hari: "Sabtu", jam: "10.30 - 11.30 WIB", judul: "Relaksasi & Self-Care Pendamping", pemandu: "Komunitas Peduli Keluarga", lokasi: "Taman Terbuka RSSA", deskripsi: "Latihan napas tenang, minum teh hangat bersama, dan berbagi tips menjaga kesehatan mental." }
  ],
  permintaanPendampingan: [
    {
      id: "PND-01",
      pasienId: "SAK-002",
      namaOrtu: "Bunda Sari",
      personalisasi: { selesai: false, panggilan: "Bunda Sari", avatar: "flower", tema: "blend", fontBesar: false, minat: "Tips Rest Day" },
      namaAnak: "Adik Naya",
      tanggal: "28 Nov 2026",
      topik: "Penguatan Mental & Curhat",
      metode: "Tatap Muka di Ruang SAK",
      pesan: "Bu Naf, saya agak cemas menunggu hasil lab Naya minggu depan. Boleh ngobrol sebentar saat kontrol nanti?",
      status: "Dijadwalkan",
      balasanPetugas: "Tentu boleh, Bunda Sari 💚 Nanti saat kontrol langsung mampir ke Ruang SAK ya, kita ngobrol santai sambil minum teh hangat. Bunda tidak sendirian."
    },
    {
      id: "PND-02",
      pasienId: "SAK-003",
      namaOrtu: "Ayah Hendra",
      personalisasi: { selesai: false, panggilan: "Ayah Hendra", avatar: "bear", tema: "blend", fontBesar: false, minat: "Ketenangan Hati" },
      namaAnak: "Adik Bima",
      tanggal: "27 Nov 2026",
      topik: "Dukungan Masa Rest Day",
      metode: "Chat / Telepon WhatsApp",
      pesan: "Mohon saran cara membagi waktu kerja dan mendampingi Bima selama masa fokus kestabilan trombosit.",
      status: "Menunggu Balasan",
      balasanPetugas: ""
    }
  ],
  jadwalKegiatan: [
    { hari: "Senin", jam: "09.00 - 11.00 WIB", judul: "Mewarnai & Origami Hewan", lokasi: "Ruang Bermain SAK", sasaran: "Usia TK & SD" },
    { hari: "Rabu", jam: "09.30 - 11.00 WIB", judul: "Mendongeng Boneka Tangan", lokasi: "Taman Terbuka RSSA", sasaran: "Semua Usia (<17 thn)" },
    { hari: "Jumat", jam: "09.00 - 10.30 WIB", judul: "Bermain Clay & Balok Susun", lokasi: "Ruang Bermain SAK", sasaran: "Usia TK" },
    { hari: "Sabtu", jam: "09.00 - 10.30 WIB", judul: "Bernyanyi & Tebak Gambar Ceria", lokasi: "Taman Terbuka RSSA", sasaran: "Semua Usia (<17 thn)" }
  ],
  album: [
    {
      tanggal: "28 Nov 2026",
      judul: "Mewarnai Hewan & Origami Ceria",
      coverTheme: "painting",
      deskripsi: "Anak-anak sangat antusias membuat origami burung bangau penuh warna bersama kakak relawan.",
      emoji: "🎨",
      fotoUrl: ""
    },
    {
      tanggal: "26 Nov 2026",
      judul: "Sesi Mendongeng di Taman RSSA",
      coverTheme: "garden",
      deskripsi: "Bermain boneka tangan di area taman terbuka agar anak-anak mendapat udara segar dan semangat sembuh.",
      emoji: "🧸",
      fotoUrl: ""
    },
    {
      tanggal: "24 Nov 2026",
      judul: "Meronce Gelang & Balok Edukasi",
      coverTheme: "selfcare",
      deskripsi: "Melatih motorik halus sambil tertawa bersama di ruang singgah SAK yang hangat.",
      emoji: "🌸",
      fotoUrl: ""
    },
    {
      tanggal: "21 Nov 2026",
      judul: "Kelas Gambar Bintang Harapan",
      coverTheme: "sunshine",
      deskripsi: "Setiap anak menggambar cita-cita dan tempat wisata impian yang ingin dikunjungi saat sembuh nanti.",
      emoji: "🌟",
      fotoUrl: ""
    }
  ],
  stok: [
    { nama: "Susu Nutrisi Pendamping Anak", jenis: "Makanan & Nutrisi", jumlah: 32, satuan: "Kaleng", minStok: 15, catatan: "Exp: Agu 2027 • Donasi Komunitas" },
    { nama: "Biskuit Sehat & Puding Kemasan", jenis: "Makanan & Nutrisi", jumlah: 18, satuan: "Pack", minStok: 12, catatan: "Exp: Mar 2027 • Camilan ruang bermain" },
    { nama: "Boneka & Paket Hadiah Keberanian", jenis: "Hadiah & Mainan", jumlah: 14, satuan: "Pcs", minStok: 10, catatan: "Hadiah selesai siklus kemo" },
    { nama: "Mainan Clay & Balok Edukasi TK", jenis: "Hadiah & Mainan", jumlah: 9, satuan: "Set", minStok: 10, catatan: "Non-toxic ramah balita/TK" },
    { nama: "Buku Gambar & Krayon Non-Toxic", jenis: "ATK & Edukasi", jumlah: 24, satuan: "Paket", minStok: 10, catatan: "Kebutuhan kegiatan mewarnai" },
    { nama: "Masker Medis Anak (3-Ply)", jenis: "Perlengkapan Medis", jumlah: 6, satuan: "Box", minStok: 10, catatan: "Prioritas restock minggu ini" },
    { nama: "Tisu Basah & Hand Sanitizer Anak", jenis: "Kebutuhan Harian", jumlah: 20, satuan: "Botol/Pack", minStok: 8, catatan: "Kebersihan ruangan bermain" }
  ],
  logStok: [
    { tanggal: "28 Nov 2026", item: "Susu Nutrisi Pendamping Anak", tipe: "Masuk", jumlah: 12, keterangan: "Donasi Hamba Allah Malang" },
    { tanggal: "27 Nov 2026", item: "Boneka & Paket Hadiah Keberanian", tipe: "Keluar", jumlah: 3, keterangan: "Hadiah anak selesai kemo" },
    { tanggal: "26 Nov 2026", item: "Masker Medis Anak (3-Ply)", tipe: "Keluar", jumlah: 4, keterangan: "Dibagikan ke orang tua pasien" }
  ],
  relawan: {
    kuotaRuangan: 7,
    maxRuangan: 10,
    kuotaTaman: 12,
    maxTaman: 20,
    daftarKunjungan: [
      { nama: "Komunitas Malang Berbagi", lokasi: "Ruangan SAK", jumlahOrang: 5, permainan: "Origami & Melipat Kertas", kunjunganKe: 1, tanggal: "28 Nov 2026" },
      { nama: "Mahasiswa Relawan UM", lokasi: "Taman RSSA", jumlahOrang: 8, permainan: "Mewarnai Karakter", kunjunganKe: 2, tanggal: "27 Nov 2026" }
    ],
    riwayatPermainan: ["Origami & Melipat Kertas", "Mewarnai Karakter"]
  }
};

function getSAKData() {
  const saved = localStorage.getItem("sak_rssa_data_v24");
  if (!saved) {
    localStorage.setItem("sak_rssa_data_v24", JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(saved);
}

function saveSAKData(data) {
  localStorage.setItem("sak_rssa_data_v24", JSON.stringify(data));
}

function setSession(role, userId = null, userName = "") {
  const payload = JSON.stringify({ role, userId, userName });
  sessionStorage.setItem("sak_session_v24", payload);
  localStorage.setItem("sak_session_v24", payload);
}

function getSession() {
  const s = sessionStorage.getItem("sak_session_v24") || localStorage.getItem("sak_session_v24");
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch (e) {
    return null;
  }
}

function logout() {
  sessionStorage.removeItem("sak_session_v24");
  localStorage.removeItem("sak_session_v24");
  window.location.href = "index.html";
}

function requireRole(expectedRole) {
  const session = getSession();
  if (!session || session.role !== expectedRole) {
    alert("Akses terbatas! Silakan masuk menggunakan akun yang sesuai terlebih dahulu.");
    window.location.href = "index.html";
    return null;
  }
  return session;
}

function showToast(pesan) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = pesan;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ============================================================
   SHARED PUBLIC NAVBAR & POP-UP LOGIN MODAL (AMAN: NO HP + PASSWORD)
   ============================================================ */
function mountPublicChrome(activePage) {
  const activeSession = getSession();
  const portalHref = activeSession ? (activeSession.role === "petugas" ? "petugas.html" : "orang-tua.html") : "";
  const portalLabel = activeSession ? (activeSession.role === "petugas" ? "🩺 Dasbor Petugas" : "← Portal Saya") : "";

  const navActionsHTML = activeSession
    ? `<a href="${portalHref}" class="btn btn-sak btn-sm">${portalLabel}</a>`
    : `<button class="btn btn-sak btn-sm" onclick="openLoginModal()">🎗️ Masuk Akun</button>`;

  const footerAuthBtnHTML = activeSession
    ? `<a href="${portalHref}" class="btn btn-sak btn-sm">${portalLabel}</a>`
    : `<button class="btn btn-sak btn-sm" onclick="openLoginModal()">Masuk Akun</button>`;

  const navContainer = document.getElementById("publicNavbarMount");
  if (navContainer) {
    navContainer.innerHTML = `
      <div class="navbar-wrap">
        <nav class="navbar">
          <a href="index.html" class="brand">
            <div class="brand-icon"><svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 10C22.5 10 16 16.8 16 25.5C16 34 24 40.5 34.5 47.5L47 54L41.5 45.5L46 41.5C38.5 37 26.5 31 26.5 24.5C26.5 20.8 29 18.2 32 18.2C35 18.2 37.5 20.8 37.5 24.5C37.5 28.2 34 32.5 29.5 36.5L18.5 52.5L26 49.5L27.5 56L36 42.5C43 36.8 48 31.8 48 25.5C48 16.8 41.5 10 32 10Z" fill="#FFC700"/></svg></div>
            <div>
              <span>Sahabat Anak Kanker</span>
              <span class="brand-sub">RSSA Kota Malang</span>
            </div>
          </a>

          <div class="public-nav">
            <a href="index.html" class="${activePage === 'beranda' ? 'active' : ''}">Beranda</a>
            <a href="panduan.html" class="${activePage === 'panduan' ? 'active' : ''}">Panduan</a>
            <a href="pendampingan.html" class="${activePage === 'pendampingan' ? 'active' : ''}">Pendampingan Ortu</a>
            <a href="kegiatan.html" class="${activePage === 'kegiatan' ? 'active' : ''}">Kegiatan &amp; Galeri</a>
            <a href="kisah.html" class="${activePage === 'kisah' ? 'active' : ''}">Kisah &amp; Tentang</a>
          </div>

          <div class="nav-actions">
            ${navActionsHTML}
          </div>
        </nav>
      </div>
    `;
  }

  const footerMount = document.getElementById("publicFooterMount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-card">
          <div>
            <strong style="color: var(--sak-charcoal);">🎗️ Sahabat Anak Kanker (SAK) • RSUD Dr. Saiful Anwar Malang</strong>
            <div>Ruang Singgah, Pendampingan Psikologis Anak &amp; Portal Keluarga Terintegrasi</div>
          </div>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
            <a href="https://whatsapp.com/channel/0029Vb9AXeWCnA80Yt4SUe3z" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">📢 Saluran WA SAK ↗</a>
            <a href="panduan.html" class="btn btn-soft btn-sm">Panduan</a>
            <a href="kegiatan.html" class="btn btn-soft btn-sm">Galeri</a>
            ${footerAuthBtnHTML}
          </div>
        </div>
      </footer>
    `;
  }

  if (!document.getElementById("loginModal")) {
    const modalWrap = document.createElement("div");
    modalWrap.innerHTML = `
      <div id="loginModal" class="modal-overlay" onclick="if(event.target.id==='loginModal') closeLoginModal()">
        <div class="modal-box">
          <button class="modal-close" onclick="closeLoginModal()">✕</button>

          <div id="stepPilihPeran">
            <span class="pill pill-pink" style="margin-bottom: 0.75rem;">🌿 Selamat Datang di SAK</span>
            <h2 style="font-family: 'Quicksand', sans-serif; color: var(--sage-deep); font-size: 1.55rem; margin-bottom: 0.35rem;">Ingin masuk sebagai apa?</h2>
            <p class="stat-desc">Pilih jenis akun Anda untuk membuka halaman pribadi yang aman dan sesuai peran.</p>

            <div class="role-choice-grid">
              <div class="role-choice-btn" onclick="showLoginStep('ortu')">
                <span class="icon">👨‍👩‍👧</span>
                <strong>Orang Tua</strong>
                <span>Login aman dengan No. HP &amp; Kata Sandi</span>
              </div>
              <div class="role-choice-btn" onclick="showLoginStep('petugas')">
                <span class="icon">🩺</span>
                <strong>Petugas SAK</strong>
                <span>Kelola data anak, relawan, album &amp; inventaris</span>
              </div>
            </div>
          </div>

          <div id="stepLoginOrtu" style="display: none;">
            <button class="btn btn-soft btn-sm" style="margin-bottom: 1rem;" onclick="showLoginStep('pilih')">← Kembali</button>
            <h2 style="font-family: 'Quicksand', sans-serif; color: var(--sage-deep); font-size: 1.45rem; margin-bottom: 0.3rem;">Masuk Portal Orang Tua 💚</h2>
            <p class="stat-desc" style="margin-bottom: 1.15rem;">Masukkan <strong>Nomor HP</strong> dan <strong>Kata Sandi</strong> pribadi Anda agar data ananda tetap terjaga kerahasiaannya.</p>

            <form onsubmit="prosesLoginOrtu(event)">
              <div class="form-group">
                <label for="inputHpOrtu">Nomor HP Terdaftar</label>
                <input type="tel" id="inputHpOrtu" class="form-control" placeholder="Contoh: 081234567801" autocomplete="off" required>
              </div>
              <div class="form-group">
                <label for="inputPassOrtu">Kata Sandi</label>
                <input type="password" id="inputPassOrtu" class="form-control" placeholder="Masukkan kata sandi pribadi" required>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.3rem;">Masuk ke Halaman Anak Saya →</button>
            </form>

            <details class="demo-hint">
              <summary>🔑 Info Akun Demo (Untuk Pengujian)</summary>
              <ul>
                <li><strong>Adik Arka (Bunda Rina):</strong> HP <code>081234567801</code> • Sandi <code>arka123</code></li>
                <li><strong>Adik Naya (Bunda Sari):</strong> HP <code>081234567802</code> • Sandi <code>naya123</code></li>
                <li><strong>Adik Bima (Ayah Hendra):</strong> HP <code>081234567803</code> • Sandi <code>bima123</code></li>
              </ul>
            </details>
          </div>

          <div id="stepLoginPetugas" style="display: none;">
            <button class="btn btn-soft btn-sm" style="margin-bottom: 1rem;" onclick="showLoginStep('pilih')">← Kembali</button>
            <h2 style="font-family: 'Quicksand', sans-serif; color: var(--sage-deep); font-size: 1.45rem; margin-bottom: 0.3rem;">Masuk Dasbor Petugas 🌸</h2>
            <p class="stat-desc" style="margin-bottom: 1.15rem;">Akses khusus Ibu Naf &amp; tim petugas SAK RSSA Malang.</p>

            <form onsubmit="prosesLoginPetugas(event)">
              <div class="form-group">
                <label for="inputNamaPetugas">Nama Petugas</label>
                <input type="text" id="inputNamaPetugas" class="form-control" value="Ibu Naf (Koordinator SAK)" required>
              </div>
              <div class="form-group">
                <label for="inputPinPetugas">PIN Keamanan Petugas</label>
                <input type="password" id="inputPinPetugas" class="form-control" placeholder="Masukkan PIN petugas (Demo: 1234)" required>
              </div>
              <button type="submit" class="btn btn-pink" style="width: 100%; margin-top: 0.3rem;">Masuk ke Dasbor Kendali →</button>
            </form>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalWrap);
  }
}

function openLoginModal() {
  showLoginStep("pilih");
  const hpEl = document.getElementById("inputHpOrtu");
  const passEl = document.getElementById("inputPassOrtu");
  if (hpEl) hpEl.value = "";
  if (passEl) passEl.value = "";
  document.getElementById("loginModal").classList.add("open");
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("open");
}

function showLoginStep(step) {
  document.getElementById("stepPilihPeran").style.display = step === "pilih" ? "block" : "none";
  document.getElementById("stepLoginOrtu").style.display = step === "ortu" ? "block" : "none";
  document.getElementById("stepLoginPetugas").style.display = step === "petugas" ? "block" : "none";
}

function prosesLoginOrtu(e) {
  e.preventDefault();
  const hp = document.getElementById("inputHpOrtu").value.trim();
  const pass = document.getElementById("inputPassOrtu").value.trim();
  const pasien = getSAKData().pasien.find(p => p.kodeAkses === hp && p.password === pass);

  if (!pasien) {
    return showToast("⚠️ Nomor HP atau Kata Sandi salah! Pastikan sesuai data dari Petugas SAK.");
  }
  setSession("orang-tua", pasien.id, pasien.namaOrtu);
  window.location.href = "orang-tua.html";
}

function prosesLoginPetugas(e) {
  e.preventDefault();
  const nama = document.getElementById("inputNamaPetugas").value.trim();
  const pin = document.getElementById("inputPinPetugas").value.trim();
  if (pin !== "1234") return showToast("⚠️ PIN Petugas salah! (Gunakan 1234 untuk demo)");
  setSession("petugas", "ADMIN-SAK", nama);
  window.location.href = "petugas.html";
}

/* ============================================================
   SHARED MODAL BACA ARTIKEL MOTIVASI POPULER
   ============================================================ */

/* Helper Render Cover Artikel: Prioritaskan Foto Asli (fotoUrl), fallback ke Ilustrasi jika belum diisi */
function renderArticleCoverHTML(art) {
  if (art && art.fotoUrl && art.fotoUrl.trim() !== "") {
    return `<img src="${art.fotoUrl}" alt="${art.judul}" class="sak-img-cover" loading="lazy" onerror="this.outerHTML = (typeof getCoverIllustrationSVG === 'function' ? getCoverIllustrationSVG('${art.coverTheme || 'selfcare'}') : '')">`;
  }
  if (typeof getCoverIllustrationSVG === "function") {
    return getCoverIllustrationSVG(art.coverTheme || "selfcare");
  }
  return "";
}

function openMotivasiModal(id) {
  const art = (getSAKData().artikelMotivasi || []).find(a => a.id === id);
  if (!art) return;

  if (!document.getElementById("motivasiModal")) {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <div id="motivasiModal" class="modal-overlay" onclick="if(event.target.id==='motivasiModal') closeMotivasiModal()">
        <div class="modal-box" style="max-width: 610px;">
          <button class="modal-close" onclick="closeMotivasiModal()">✕</button>
          <div id="motModalCover" class="card-cover" style="margin: -2rem -2rem 1.25rem -2rem; height: 132px; border-radius: 30px 30px 0 0;"></div>
          <div class="article-meta" id="motModalMeta"></div>
          <h2 id="motModalTitle" style="font-family: 'Quicksand', sans-serif; color: var(--sage-deep); font-size: 1.48rem; line-height: 1.3; margin-bottom: 0.7rem;"></h2>
          <div id="motModalQuote" class="article-quote"></div>
          <div id="motModalPoints" class="key-points-box"></div>
          <div id="motModalBody" class="reader-paragraphs"></div>
          <div id="motModalOfficialBox" class="official-preview-box"></div>
          <div style="margin-top: 1.25rem; display: flex; justify-content: flex-end;">
            <button class="btn btn-soft btn-sm" onclick="closeMotivasiModal()">Tutup Preview</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
  }

  const coverEl = document.getElementById("motModalCover");
  const coverHtml = renderArticleCoverHTML(art);
  if (coverHtml) {
    coverEl.innerHTML = coverHtml;
    coverEl.style.display = "block";
  } else {
    coverEl.style.display = "none";
  }

  document.getElementById("motModalMeta").innerHTML = `
    <span class="source-badge">🏛️ ${art.sumberResmi || 'SAK Official'}</span>
    <span class="pill pill-pink" style="font-size: 0.72rem;">${art.emoji || '✨'} ${art.tag}</span>
    <span>⏱️ ${art.waktuBaca || '3 menit baca'}</span>
  `;
  document.getElementById("motModalTitle").textContent = art.judul;
  document.getElementById("motModalQuote").textContent = `“${art.kutipan || art.ringkasan}”`;

  const pointsEl = document.getElementById("motModalPoints");
  if (art.poinInti && art.poinInti.length) {
    pointsEl.style.display = "block";
    pointsEl.innerHTML = `
      <span class="card-label" style="margin-bottom: 0.45rem;">✨ Ringkasan Poin Penting</span>
      <ul>${art.poinInti.map(pt => `<li>${pt}</li>`).join("")}</ul>
    `;
  } else {
    pointsEl.style.display = "none";
  }

  document.getElementById("motModalBody").innerHTML = (art.paragraf || [art.ringkasan]).map(p => `<p>${p}</p>`).join("");

  const offBox = document.getElementById("motModalOfficialBox");
  if (art.urlResmi) {
    offBox.style.display = "flex";
    offBox.innerHTML = `
      <div>
        <strong style="font-size: 0.88rem; color: var(--sak-charcoal); display: block;">Sumber Resmi Terverifikasi: ${art.sumberResmi || 'Website Resmi'}</strong>
        <span class="official-domain">🔗 ${art.domainResmi || art.urlResmi}</span>
      </div>
      <a href="${art.urlResmi}" target="_blank" rel="noopener noreferrer" class="btn btn-sak btn-sm">Baca Artikel Asli ↗</a>
    `;
  } else {
    offBox.style.display = "none";
  }

  document.getElementById("motivasiModal").classList.add("open");
}

function closeMotivasiModal() {
  const el = document.getElementById("motivasiModal");
  if (el) el.classList.remove("open");
}
