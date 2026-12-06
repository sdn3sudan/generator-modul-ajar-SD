export const DPL_LIST = [
  { id: 1, label: 'DPL 1 - Keimanan dan Ketaqwaan terhadap Tuhan YME' },
  { id: 2, label: 'DPL 2 – Kewargaan' },
  { id: 3, label: 'DPL 3 – Penalaran Kritis' },
  { id: 4, label: 'DPL 4 – Kreativitas' },
  { id: 5, label: 'DPL 5 – Kolaborasi' },
  { id: 6, label: 'DPL 6 – Kemandirian' },
  { id: 7, label: 'DPL 7 – Kesehatan' },
  { id: 8, label: 'DPL 8 – Komunikasi' },
];

export const KELAS_LABELS = {
  1: 'I (Satu)',
  2: 'II (Dua)',
  3: 'III (Tiga)',
  4: 'IV (Empat)',
  5: 'V (Lima)',
  6: 'VI (Enam)',
};

export function getFaseByKelas(kelas) {
  const k = Number(kelas);
  if (k <= 2) return 'A';
  if (k <= 4) return 'B';
  return 'C';
}

export const SD_SUBJECTS = [
  { slug: 'pendidikan-pancasila', label: 'Pendidikan Pancasila', minKelas: 1 },
  { slug: 'bahasa-indonesia', label: 'Bahasa Indonesia', minKelas: 1 },
  { slug: 'matematika', label: 'Matematika', minKelas: 1 },
  { slug: 'ilmu-pengetahuan-alam-dan-sosial-ipas', label: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)', minKelas: 3 },
  { slug: 'bahasa-inggris', label: 'Bahasa Inggris', minKelas: 1 },
  { slug: 'pendidikan-jasmani-olahraga-dan-kesehatan-pjok', label: 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)', minKelas: 1 },
  { slug: 'seni-rupa', label: 'Seni Rupa', minKelas: 1 },
  { slug: 'seni-musik', label: 'Seni Musik', minKelas: 1 },
  { slug: 'seni-tari', label: 'Seni Tari', minKelas: 1 },
  { slug: 'seni-teater', label: 'Seni Teater', minKelas: 1 },
  { slug: 'pendidikan-agama-islam-dan-budi-pekerti', label: 'Pendidikan Agama Islam dan Budi Pekerti', minKelas: 1 },
  { slug: 'pendidikan-agama-kristen-dan-budi-pekerti', label: 'Pendidikan Agama Kristen dan Budi Pekerti', minKelas: 1 },
  { slug: 'pendidikan-agama-katolik-dan-budi-pekerti', label: 'Pendidikan Agama Katolik dan Budi Pekerti', minKelas: 1 },
  { slug: 'pendidikan-agama-hindu-dan-budi-pekerti', label: 'Pendidikan Agama Hindu dan Budi Pekerti', minKelas: 1 },
  { slug: 'pendidikan-agama-buddha-dan-budi-pekerti', label: 'Pendidikan Agama Buddha dan Budi Pekerti', minKelas: 1 },
  { slug: 'pendidikan-agama-khonghucu-dan-budi-pekerti', label: 'Pendidikan Agama Khonghucu dan Budi Pekerti', minKelas: 1 },
  { slug: 'koding-dan-kecerdasan-artifisial', label: 'Koding dan Kecerdasan Artifisial (KKA)', minKelas: 5 },
];

// Format ringkas: [bab, semester, judul, elemenHint, dpl, jp, pertemuan, atp[], lintas?]
const RAW_TOPICS = {
  'pendidikan-pancasila': {
    1: [
      ['Bab 1', 1, 'Aku Cinta Pancasila (Mengenal Simbol dan Sila Pancasila)', 'Pancasila', [1, 2, 5], 4, 2, [
        'Mengenal bendera negara, lagu kebangsaan Indonesia Raya, serta simbol dan sila-sila Pancasila.',
        'Menceritakan contoh perilaku sederhana di rumah dan sekolah yang sesuai dengan sila-sila Pancasila.',
      ]],
      ['Bab 2', 1, 'Aku Anak yang Patuh Aturan', 'Undang-Undang Dasar', [2, 6], 4, 2, [
        'Mengidentifikasi berbagai aturan yang berlaku di lingkungan keluarga dan sekolah.',
        'Menceritakan contoh sikap mematuhi dan akibat tidak mematuhi aturan di rumah dan sekolah.',
      ]],
      ['Bab 3', 2, 'Aku Mengenal Diriku dan Teman-Temanku (Bhinneka Tunggal Ika)', 'Bhinneka Tunggal Ika', [2, 5, 8], 4, 2, [
        'Mengenali identitas diri serta perbedaan fisik, hobi, dan budaya teman di lingkungan sekitar.',
        'Menunjukkan sikap menghargai teman dalam perbedaan saat bermain dan belajar bersama.',
      ]],
      ['Bab 4', 2, 'Aku Cinta Lingkungan Tempat Tinggalku (NKRI)', 'Negara Kesatuan', [2, 5, 7], 4, 2, [
        'Mengenal karakteristik lingkungan tempat tinggal dan sekolah sebagai bagian dari wilayah NKRI.',
        'Mempraktikkan sikap kerja sama menjaga kebersihan dan kerapian lingkungan rumah dan sekolah.',
      ]],
    ],
    2: [
      ['Bab 1', 1, 'Aku Patuh Aturan di Rumah dan Sekolah', 'Undang-Undang Dasar', [2, 6, 8], 4, 2, [
        'Mengidentifikasi aturan di lingkungan keluarga dan sekolah serta manfaat mematuhinya.',
        'Mempraktikkan kesepakatan aturan kelas secara konsisten dan bertanggung jawab.',
      ]],
      ['Bab 2', 1, 'Aku Berperilaku Pancasila', 'Pancasila', [1, 2, 3], 4, 2, [
        'Menghubungkan simbol Garuda Pancasila dengan bunyi serta makna sederhana sila-sila Pancasila.',
        'Menerapkan nilai-nilai Pancasila dalam interaksi sehari-hari bersama teman dan keluarga.',
      ]],
      ['Bab 3', 2, 'Aku dan Teman-Temanku yang Beragam', 'Bhinneka Tunggal Ika', [2, 5, 8], 4, 2, [
        'Mengidentifikasi keberagaman suku, bahasa, dan kebiasaan teman di lingkungan sekolah.',
        'Menunjukkan sikap rukun, toleran, dan saling menolong dalam keberagaman.',
      ]],
      ['Bab 4', 2, 'Aku Peduli Lingkungan Sekitar (NKRI)', 'Negara Kesatuan', [2, 4, 5], 4, 2, [
        'Mengenal lingkungan tempat tinggal (RT/RW/desa/kelurahan) sebagai bagian dari NKRI.',
        'Melakukan aksi gotong royong menjaga kelestarian lingkungan sekolah.',
      ]],
    ],
    3: [
      ['Bab 1', 1, 'Aku Anak Indonesia (Identitas dan Kebinekaan)', 'Bhinneka Tunggal Ika', [2, 5, 8], 4, 2, [
        'Membedakan dan menghargai identitas diri, keluarga, dan teman sesuai budaya dan suku bangsa.',
        'Menampilkan sikap bangga terhadap keragaman budaya di lingkungan sekolah dan masyarakat.',
      ]],
      ['Bab 2', 1, 'Aku Patuh Aturan (Hak, Kewajiban, dan Aturan)', 'Undang-Undang Dasar', [2, 3, 6], 4, 2, [
        'Mengidentifikasi aturan di sekolah dan lingkungan tempat tinggal beserta hak dan kewajiban.',
        'Melaksanakan kewajiban dan menerima hak secara seimbang di rumah dan sekolah.',
      ]],
      ['Bab 3', 2, 'Berbeda Itu Indah (Kerja Sama dalam Keberagaman)', 'Bhinneka Tunggal Ika', [2, 4, 5], 4, 2, [
        'Menganalisis manfaat hidup rukun dan bekerja sama di tengah perbedaan budaya.',
        'Merancang kegiatan bersama yang mencerminkan semangat Bhinneka Tunggal Ika.',
      ]],
      ['Bab 4', 2, 'Ayo Mengenal Pancasila dan Para Perumusnya', 'Pancasila', [1, 2, 3], 4, 2, [
        'Menunjukkan makna sila-sila Pancasila dan mengenal karakter para perumus Pancasila.',
        'Mempraktikkan nilai keteladanan para perumus Pancasila di lingkungan sekolah.',
      ]],
    ],
    4: [
      ['Bab 1', 1, 'Pancasila dalam Diriku (Makna dan Nilai Sila Pancasila)', 'Pancasila', [1, 2, 3], 6, 3, [
        'Menjelaskan makna setiap sila Pancasila dan penerapannya di lingkungan keluarga, sekolah, dan masyarakat.',
        'Menunjukkan sikap bangga sebagai anak Indonesia yang memiliki bahasa persatuan bahasa Indonesia.',
      ]],
      ['Bab 2', 1, 'Aku Anak yang Disiplin (Norma, Hak, dan Kewajiban)', 'Undang-Undang Dasar', [2, 3, 6], 4, 2, [
        'Mengidentifikasi aturan di sekolah dan lingkungan tempat tinggal serta melaksanakannya dengan kesepakatan.',
        'Mengidentifikasi dan melaksanakan hak dan kewajiban sebagai anggota keluarga dan warga sekolah.',
      ]],
      ['Bab 3', 2, 'Kerja Sama dalam Keberagaman Budaya', 'Bhinneka Tunggal Ika', [2, 5, 8], 4, 2, [
        'Mengidentifikasi keragaman budaya, suku bangsa, dan bahasa di Indonesia.',
        'Menunjukkan sikap menghormati dan melestarikan budaya daerah di lingkungan sekitar.',
      ]],
      ['Bab 4', 2, 'Mengenal Wilayah Negara Kesatuan Republik Indonesia', 'Negara Kesatuan', [2, 3, 5], 4, 2, [
        'Mengidentifikasi lingkungan tempat tinggal (RT, RW, desa/kelurahan, kecamatan) sebagai bagian NKRI.',
        'Menunjukkan sikap kerja sama dalam berbagai bentuk keberagaman di lingkungan sekitar.',
      ]],
    ],
    5: [
      ['Bab 1', 1, 'Pancasila dalam Kehidupanku (Sejarah Kelahiran Pancasila)', 'Pancasila', [1, 2, 3, 5], 6, 3, [
        'Memahami kronologi sejarah kelahiran Pancasila mulai dari sidang BPUPK, Panitia Sembilan, hingga penetapan PPKI.',
        'Meneladani sikap musyawarah, pengorbanan, dan persatuan para perumus Pancasila dalam kehidupan sehari-hari.',
      ]],
      ['Bab 2', 1, 'Norma dalam Kehidupanku', 'Undang-Undang Dasar', [2, 3, 6], 4, 2, [
        'Mengidentifikasi bentuk-bentuk norma, hak, dan kewajiban sebagai anggota keluarga dan warga sekolah.',
        'Mempraktikkan perilaku taat norma dan musyawarah membuat kesepakatan bersama.',
      ]],
      ['Bab 3', 2, 'Keragaman Budaya Indonesiaku', 'Bhinneka Tunggal Ika', [2, 4, 5], 4, 2, [
        'Menyajikan hasil identifikasi keragaman budaya daerah dalam bingkai Bhinneka Tunggal Ika.',
        'Merancang kampanye pelestarian budaya daerah di lingkungan sekolah dan masyarakat.',
      ]],
      ['Bab 4', 2, 'Aku dan Lingkungan Sekitarku (Kabupaten/Kota & Provinsi dalam NKRI)', 'Negara Kesatuan', [2, 3, 5], 4, 2, [
        'Mengenal wilayah kabupaten/kota dan provinsi tempat tinggal sebagai bagian dari wilayah NKRI.',
        'Menunjukkan perilaku gotong royong menjaga persatuan di lingkungan sekolah sebagai wujud bela negara.',
      ]],
    ],
    6: [
      ['Bab 1', 1, 'Belajar Pancasila dengan Menyenangkan (Keterkaitan Sila-Sila Pancasila)', 'Pancasila', [1, 2, 3, 5], 6, 3, [
        'Menguraikan keterkaitan antar-sila Pancasila sebagai satu kesatuan sistem nilai yang saling menjiwai dan melengkapi.',
        'Menganalisis bagaimana pengamalan satu sila Pancasila secara otomatis mencerminkan sila-sila lainnya dalam kehidupan sehari-hari.',
        'Merancang permainan edukatif dan media kampanye pengamalan nilai-nilai Pancasila di lingkungan sekolah.',
      ], 'Bahasa Indonesia (menyampaikan argumen keterkaitan nilai dalam diskusi kelompok), Seni Rupa (mendesain papan permainan atau infografis kesatuan sila Pancasila).'],
      ['Bab 2', 1, 'Norma, Hak, dan Kewajiban dalam Kehidupan Berbangsa dan Bernegara', 'Undang-Undang Dasar', [2, 3, 6, 8], 6, 3, [
        'Mengidentifikasi bentuk-bentuk norma, hak, dan kewajiban warga negara berdasarkan UUD NRI Tahun 1945.',
        'Menganalisis keseimbangan pelaksanaan hak dan kewajiban dalam kehidupan keluarga, sekolah, dan masyarakat.',
      ]],
      ['Bab 3', 2, 'Belajar Bermusyawarah untuk Kesepakatan Bersama', 'Undang-Undang Dasar', [2, 3, 5, 8], 4, 2, [
        'Menjelaskan prinsip musyawarah untuk mufakat dalam tradisi demokrasi Pancasila.',
        'Melaksanakan praktik musyawarah secara demokratis untuk menyusun kesepakatan kelas dan sekolah.',
      ]],
      ['Bab 4', 2, 'Menjaga Persatuan dengan Gotong Royong dalam Keberagaman NKRI', 'Negara Kesatuan', [2, 4, 5], 6, 3, [
        'Mengidentifikasi karakteristik wilayah provinsi di Indonesia dan kekayaan budayanya dalam bingkai Bhinneka Tunggal Ika.',
        'Merancang aksi nyata gotong royong di lingkungan sekolah sebagai wujud bela negara.',
      ]],
    ],
  },
  'bahasa-indonesia': {
    1: [
      ['Bab 1', 1, 'Bunyi Apa? (Mengenal Bunyi dan Huruf Awal)', 'Menyimak', [3, 6, 8], 6, 3, [
        'Menyimak dengan saksama cerita dan bunyi-bunyi di lingkungan sekitar.',
        'Mengenali bentuk serta bunyi huruf abjad dan mengeja suku kata sederhana.',
      ]],
      ['Bab 2', 1, 'Ayo Bermain! (Kalimat Ajakan, Larangan, dan Tanda Baca)', 'Membaca dan Memirsa', [2, 5, 8], 6, 3, [
        'Membaca kata dan kalimat sederhana tentang aktivitas bermain bersama teman.',
        'Menggunakan tanda tanya dan tanda seru secara tepat dalam kalimat lisan dan tulis sederhana.',
      ]],
      ['Bab 3', 1, 'Awas Kuman! (Menjaga Kebersihan Diri)', 'Berbicara dan Mempresentasikan', [3, 7, 8], 4, 2, [
        'Menceritakan kembali cara menjaga kebersihan diri berdasarkan gambar dan bacaan.',
        'Menulis suku kata dan kata sederhana terkait kesehatan diri dengan rapi.',
      ]],
      ['Bab 4', 2, 'Aku Bisa! (Kemampuan dan Gerak Diri)', 'Menulis', [4, 6, 8], 4, 2, [
        'Mengidentifikasi informasi dari teks bergambar tentang aktivitas anak.',
        'Menulis kalimat sederhana tentang hal yang sudah dapat dilakukan secara mandiri.',
      ]],
      ['Bab 5', 2, 'Teman Baru & Temanku Berbeda (Empati dan Keberagaman)', 'Berbicara dan Mempresentasikan', [2, 5, 8], 4, 2, [
        'Berbicara dengan santun saat berkenalan dan mengungkapkan perasaan kepada teman.',
        'Menghargai perbedaan teman melalui diskusi gambar dan cerita.',
      ]],
    ],
    2: [
      ['Bab 1', 1, 'Mengenal Perasaan (Kosakata Emosi dan Tanda Baca)', 'Menyimak', [1, 6, 8], 6, 3, [
        'Mengidentifikasi berbagai jenis perasaan dari cerita yang disimak atau dibaca.',
        'Menceritakan pengalaman pribadi menggunakan kosakata emosi yang tepat dan santun.',
      ]],
      ['Bab 2', 1, 'Menjaga Kesehatan dan Keselamatan di Sekitar Rumah', 'Membaca dan Memirsa', [3, 7, 8], 6, 3, [
        'Memahami informasi dari teks bacaan dan infografis tentang keselamatan di rumah dan jalan.',
        'Menulis kalimat berpola S-P-O sederhana tentang kegiatan menjaga kesehatan.',
      ]],
      ['Bab 3', 2, 'Keluargaku Unik & Berteman itu Indah', 'Berbicara dan Mempresentasikan', [2, 5, 8], 6, 3, [
        'Menjelaskan peran dan keberagaman kebiasaan dalam keluarga secara runtut.',
        'Menulis cerita pendek tentang pengalaman berkesan bersama keluarga atau teman.',
      ]],
      ['Bab 4', 2, 'Bijak Memakai Uang & Sayang Lingkungan', 'Menulis', [3, 4, 6], 4, 2, [
        'Membedakan kebutuhan dan keinginan dari teks fabel atau cerita bergambar.',
        'Menulis teks imbauan sederhana tentang menabung dan menjaga kebersihan lingkungan.',
      ]],
    ],
    3: [
      ['Bab 1', 1, 'Ayo Main! & Kawan Seiring (Ide Pokok dan Tanda Baca)', 'Membaca dan Memirsa', [3, 5, 8], 6, 3, [
        'Mengidentifikasi ide pokok dan informasi rinci dari teks narasi tentang permainan dan persahabatan.',
        'Menulis paragraf pendek menggunakan huruf kapital dan tanda baca yang tepat.',
      ]],
      ['Bab 2', 1, 'Pengalaman yang Berkesan (Fakta dan Fiksi)', 'Menulis', [4, 6, 8], 6, 3, [
        'Membedakan kalimat fakta dan fiksi dalam cerita pengalaman pribadi.',
        'Menulis cerita pengalaman pribadi dengan alur awal, tengah, dan akhir yang jelas.',
      ]],
      ['Bab 3', 2, 'Menjadi Warga yang Baik & Mengenal Profesi', 'Berbicara dan Mempresentasikan', [2, 3, 8], 4, 2, [
        'Menyampaikan pendapat dalam diskusi kelompok mengenai peran profesi di masyarakat.',
        'Melakukan wawancara sederhana dan melaporkan hasilnya secara lisan.',
      ]],
      ['Bab 4', 2, 'Alam Semesta & Kreatif Membuat Sendiri (Teks Prosedur)', 'Menyimak', [3, 4, 6], 4, 2, [
        'Menyimak dan mengikuti langkah-langkah dalam teks prosedur sederhana.',
        'Menulis teks prosedur pembuatan karya sederhana menggunakan kalimat perintah yang efektif.',
      ]],
    ],
    4: [
      ['Bab 1', 1, 'Sudah Besar (Kalimat Transitif/Intransitif dan Kamus)', 'Membaca dan Memirsa', [3, 6, 8], 6, 3, [
        'Memahami permasalahan tokoh dalam cerita dan mencari makna kosakata baru melalui kamus.',
        'Menggunakan kalimat transitif dan intransitif dengan tepat dalam tulisan.',
      ]],
      ['Bab 2', 1, 'Di Bawah Atap & Lihat Sekitar (Teks Deskripsi & Denah)', 'Menulis', [3, 4, 8], 6, 3, [
        'Mengidentifikasi kata berimbuhan me- dan menjelaskan arah pada denah lingkungan sekitar.',
        'Menulis paragraf deskripsi tentang lingkungan rumah dan sekolah secara terstruktur.',
      ]],
      ['Bab 3', 2, 'Bertukar atau Membayar (Teks Infografis & Literasi Finansial)', 'Membaca dan Memirsa', [3, 5, 8], 4, 2, [
        'Menganalisis informasi penting dari teks dan infografis mengenai sejarah uang dan transaksi.',
        'Menulis teks prosedur sederhana tentang cara menabung yang bijak.',
      ]],
      ['Bab 4', 2, 'Asal-Usul & Sehatlah Ragaku (Teks Narasi & Majas)', 'Berbicara dan Mempresentasikan', [2, 7, 8], 4, 2, [
        'Mengidentifikasi unsur cerita rakyat/asal-usul dan pesan moral di dalamnya.',
        'Menyampaikan gagasan dan argumen kesehatan tubuh secara jelas dan percaya diri.',
      ]],
    ],
    5: [
      ['Bab 1', 1, 'Aku yang Unik (Kata Sifat, Sinonim, Antonim, dan Deskripsi)', 'Menulis', [4, 6, 8], 6, 3, [
        'Menganalisis karakteristik tokoh menggunakan kata sifat, sinonim, dan antonim.',
        'Menulis teks deskripsi tentang keunikan diri sendiri dan teman dengan ejaan baku.',
      ]],
      ['Bab 2', 1, 'Buku Jendela Dunia (Unsur Intrinsik dan Majas)', 'Membaca dan Memirsa', [3, 4, 6], 6, 3, [
        'Mengidentifikasi unsur intrinsik cerita dan makna majas metafora, personifikasi, serta hiperbola.',
        'Menyajikan ringkasan isi buku fiksi maupun nonfiksi secara runtut.',
      ]],
      ['Bab 3', 2, 'Belajar Berwirausaha & Ekspresi Diri (Teks Wawancara & Surat)', 'Berbicara dan Mempresentasikan', [4, 5, 8], 6, 3, [
        'Merancang pertanyaan wawancara dan mempresentasikan kisah inspiratif wirausahawan.',
        'Menulis teks prosedur dan surat pribadi dengan kaidah bahasa Indonesia yang baik.',
      ]],
      ['Bab 4', 2, 'Sayangi Bumi & Bergerak Bersama (Teks Eksplanasi & Pidato)', 'Menulis', [2, 3, 5, 8], 6, 3, [
        'Menganalisis hubungan sebab-akibat pada teks eksplanasi tentang isu lingkungan.',
        'Menulis dan membacakan naskah pidato persuasif ajakan melestarikan bumi.',
      ]],
    ],
    6: [
      ['Bab 1', 1, 'Bangga Menjadi Anak Indonesia (Surat Resmi, Formulir, dan Unsur Cerita)', 'Membaca dan Memirsa', [2, 3, 8], 6, 3, [
        'Menganalisis unsur intrinsik cerpen bertema nasionalisme dan sejarah bahasa Indonesia.',
        'Membedakan surat resmi dan surat pribadi serta mengisi formulir secara cermat.',
      ]],
      ['Bab 2', 1, 'Musisi Indonesia di Pentas Dunia & Taman Nasional (Teks Laporan & Wawancara)', 'Berbicara dan Mempresentasikan', [2, 4, 8], 6, 3, [
        'Menggali informasi tokoh seni dan situs warisan dunia melalui teks dan wawancara.',
        'Mempresentasikan laporan hasil pengamatan menggunakan bahasa Indonesia yang efektif.',
      ]],
      ['Bab 3', 2, 'Jeda untuk Iklim & Anak-Anak yang Mengubah Dunia (Teks Eksplanasi & Pidato)', 'Menulis', [3, 4, 5, 8], 6, 3, [
        'Mengevaluasi gagasan utama dan data pendukung pada teks eksplanasi krisis iklim.',
        'Menyusun dan menyampaikan pidato inspiratif dengan argumen yang logis.',
      ]],
      ['Bab 4', 2, 'Aman di Dunia Maya (Esai Argumentatif dan Literasi Digital)', 'Menulis', [3, 6, 8], 6, 3, [
        'Membedakan informasi fakta, opini, dan hoaks pada teks digital.',
        'Menulis esai argumentatif sederhana tentang etika dan keamanan berinternet.',
      ]],
    ],
  },
  matematika: {
    1: [
      ['Bab 1', 1, 'Ayo Membilang sampai dengan 10', 'Bilangan', [3, 6], 6, 3, [
        'Membilang, membaca, dan menulis lambang bilangan cacah 1 sampai dengan 10.',
        'Membandingkan serta mengurutkan kumpulan benda dari yang paling sedikit hingga paling banyak.',
      ]],
      ['Bab 2', 1, 'Penjumlahan dan Pengurangan sampai dengan 10', 'Bilangan', [3, 4, 5], 6, 3, [
        'Melakukan operasi penjumlahan dan pengurangan bilangan cacah sampai 10 dengan benda konkret.',
        'Menyelesaikan soal cerita sehari-hari yang melibatkan penjumlahan dan pengurangan.',
      ]],
      ['Bab 3', 2, 'Mengenal Bentuk Bangun Datar dan Bangun Ruang', 'Geometri', [3, 4], 4, 2, [
        'Mengenal berbagai bentuk bangun datar (segitiga, segiempat, lingkaran) dan bangun ruang di kelas.',
        'Menyusun dan mengurai bentuk bangun datar sederhana menjadi pola gambar.',
      ]],
      ['Bab 4', 2, 'Bilangan sampai dengan 20 dan Pengukuran Panjang', 'Pengukuran', [3, 5, 6], 6, 3, [
        'Menentukan nilai tempat puluhan dan satuan serta operasi hitung bilangan sampai 20.',
        'Membandingkan dan mengukur panjang benda menggunakan satuan tidak baku.',
      ]],
    ],
    2: [
      ['Bab 1', 1, 'Bilangan Cacah sampai dengan 100 & Nilai Tempat', 'Bilangan', [3, 6], 6, 3, [
        'Membaca, menulis, dan menentukan nilai tempat bilangan cacah sampai 100.',
        'Membandingkan dan mengurutkan bilangan cacah dengan tepat.',
      ]],
      ['Bab 2', 1, 'Penjumlahan dan Pengurangan Bilangan Cacah (Bersusun)', 'Bilangan', [3, 5, 6], 6, 3, [
        'Melakukan penjumlahan dan pengurangan dua angka menggunakan teknik menyimpan dan meminjam.',
        'Menyelesaikan masalah kontekstual yang melibatkan operasi hitung bilangan cacah.',
      ]],
      ['Bab 3', 2, 'Mengenal Pecahan Sederhana (1/2, 1/3, 1/4) dan Pengukuran Waktu/Panjang', 'Pengukuran', [3, 4, 5], 6, 3, [
        'Mengenal pecahan setengah, sepertiga, dan seperempat melalui benda konkret atau gambar.',
        'Mengukur panjang dengan satuan baku (cm, m) dan membaca waktu pada jam analog.',
      ]],
      ['Bab 4', 2, 'Bangun Datar, Bangun Ruang, dan Piktogram Sederhana', 'Analisis Data dan Peluang', [3, 4, 8], 4, 2, [
        'Mengidentifikasi ciri-ciri bangun datar dan bangun ruang sederhana.',
        'Menyajikan data banyaknya benda ke dalam tabel turus dan piktogram sederhana.',
      ]],
    ],
    3: [
      ['Bab 1', 1, 'Bilangan Cacah sampai 1.000', 'Bilangan', [3, 6], 6, 3, [
        'Membaca, menulis, menentukan nilai tempat, serta membandingkan bilangan cacah sampai 1.000.',
        'Melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah.',
      ]],
      ['Bab 2', 1, 'Kalimat Matematika Berkaitan dengan Penjumlahan dan Pengurangan', 'Aljabar', [3, 5], 4, 2, [
        'Mengisi nilai yang belum diketahui pada kalimat matematika penjumlahan dan pengurangan.',
        'Memodelkan soal cerita ke dalam bentuk kalimat matematika terbuka.',
      ]],
      ['Bab 3', 2, 'Pengukuran Panjang dan Berat dengan Satuan Baku', 'Pengukuran', [3, 5, 6], 6, 3, [
        'Mengukur panjang (mm, cm, m) dan berat (g, kg) benda di sekitar menggunakan alat ukur baku.',
        'Menyelesaikan masalah konversi antarsatuan panjang dan berat dalam kehidupan sehari-hari.',
      ]],
      ['Bab 4', 2, 'Unsur-Unsur Bangun Datar dan Penyajian Data dalam Tabel', 'Geometri', [3, 4, 8], 6, 3, [
        'Mendeskripsikan ciri-ciri sisi, sudut, serta garis sejajar dan tegak lurus pada bangun datar.',
        'Mengumpulkan, mengurutkan, dan menyajikan data kelas dalam bentuk tabel.',
      ]],
    ],
    4: [
      ['Bab 1', 1, 'Bilangan Cacah sampai 10.000, Faktor, dan Kelipatan', 'Bilangan', [3, 6], 6, 3, [
        'Melakukan komposisi, dekomposisi, dan operasi hitung bilangan cacah sampai 10.000.',
        'Menentukan faktor dan kelipatan bilangan cacah untuk memecahkan masalah sehari-hari.',
      ]],
      ['Bab 2', 1, 'Pecahan Senilai, Persen, dan Desimal', 'Bilangan', [3, 5], 6, 3, [
        'Membandingkan dan mengurutkan pecahan serta mengenali pecahan senilai.',
        'Mengubah pecahan berpenyebut 10 dan 100 menjadi bentuk desimal dan persen.',
      ]],
      ['Bab 3', 2, 'Pola Gambar, Pola Bilangan, dan Luas Daerah', 'Aljabar', [3, 4, 5], 6, 3, [
        'Mengidentifikasi dan melanjutkan pola gambar serta pola bilangan membesar dan mengecil.',
        'Mengukur luas dan volume menggunakan satuan tidak baku dan satuan baku (cm², m²).',
      ]],
      ['Bab 4', 2, 'Bangun Datar Segibanyak serta Piktogram & Diagram Batang', 'Analisis Data dan Peluang', [3, 4, 8], 6, 3, [
        'Mengidentifikasi ciri berbagai segibanyak serta menyusun/mengurai bangun datar.',
        'Menyajikan dan menginterpretasikan data dalam bentuk piktogram dan diagram batang.',
      ]],
    ],
    5: [
      ['Bab 1', 1, 'Bilangan Cacah sampai 100.000, KPK, dan FPB', 'Bilangan', [3, 6], 6, 3, [
        'Melakukan operasi hitung bilangan cacah sampai 100.000 serta menyelesaikan masalah uang.',
        'Menentukan KPK dan FPB menggunakan faktorisasi prima untuk menyelesaikan soal cerita.',
      ]],
      ['Bab 2', 1, 'Operasi Hitung Bilangan Pecahan', 'Bilangan', [3, 5], 6, 3, [
        'Melakukan penjumlahan dan pengurangan pecahan berpenyebut berbeda dengan tepat.',
        'Menyelesaikan masalah kontekstual yang melibatkan bilangan pecahan dan desimal.',
      ]],
      ['Bab 3', 2, 'Keliling, Luas Daerah Bangun Datar, dan Pengukuran Sudut', 'Pengukuran', [3, 4, 5], 6, 3, [
        'Menentukan keliling dan luas segitiga, segiempat, serta bangun gabungan.',
        'Mengukur dan menggambar besar sudut menggunakan busur derajat secara akurat.',
      ]],
      ['Bab 4', 2, 'Mengenal Bangun Ruang dan Pengolahan Data', 'Analisis Data dan Peluang', [3, 4, 8], 6, 3, [
        'Mengonstruksi dan menggambar jaring-jaring kubus dan balok.',
        'Mengumpulkan dan menganalisis data dalam bentuk tabel frekuensi dan diagram batang ganda.',
      ]],
    ],
    6: [
      ['Bab 1', 1, 'Pecahan dan Desimal (Perkalian dan Pembagian Pecahan)', 'Bilangan', [3, 5, 6], 6, 3, [
        'Melakukan operasi perkalian dan pembagian pecahan dengan bilangan asli maupun antarpencahan.',
        'Mengubah pecahan ke bentuk desimal dan membandingkan bilangan desimal hingga perseribuan.',
      ]],
      ['Bab 2', 1, 'Rasio dan Perbandingan Senilai', 'Bilangan', [3, 4, 5], 6, 3, [
        'Memahami konsep rasio dua besaran dan menentukan rasio paling sederhana.',
        'Menggunakan penalaran rasio dan proporsi untuk memecahkan masalah sehari-hari (resep, skala, harga).',
      ]],
      ['Bab 3', 2, 'Kubus, Balok, dan Visualisasi Spasial', 'Geometri', [3, 4, 5], 6, 3, [
        'Mengonstruksi dan mengurai gabungan kubus dan balok serta menentukan tampak depan/atas/samping.',
        'Menentukan posisi suatu titik pada sistem berpetak (koordinat sederhana).',
      ]],
      ['Bab 4', 2, 'Peluang (Skala Peluang dan Kejadian Sederhana)', 'Analisis Data dan Peluang', [3, 5, 8], 4, 2, [
        'Menentukan skala peluang (pasti, mungkin, tidak mungkin) dari suatu percobaan sederhana.',
        'Membandingkan peluang dua kejadian dalam permainan edukatif berbasis data.',
      ]],
    ],
  },
  'ilmu-pengetahuan-alam-dan-sosial-ipas': {
    3: [
      ['Bab 1', 1, 'Mari Kenali Hewan dan Siklus Hidup Makhluk Hidup', 'Pemahaman IPAS', [1, 3, 5], 6, 3, [
        'Mengidentifikasi keanekaragaman hewan di lingkungan sekitar dan ciri-ciri tubuhnya.',
        'Menjelaskan tahapan siklus hidup makhluk hidup serta cara pelestariannya.',
      ]],
      ['Bab 2', 1, 'Hidup Bersama Alam (Ekosistem dan Interaksi)', 'Pemahaman IPAS', [1, 2, 3, 5], 6, 3, [
        'Mengamati komponen biotik dan abiotik serta hubungan saling ketergantungan dalam ekosistem.',
        'Merancang perilaku peduli lingkungan untuk menjaga keseimbangan ekosistem sekitar.',
      ]],
      ['Bab 3', 2, 'Berkenalan dengan Energi dan Sumbernya', 'Keterampilan proses', [3, 4, 6], 6, 3, [
        'Mengidentifikasi berbagai bentuk energi (panas, cahaya, bunyi, listrik) di rumah dan sekolah.',
        'Melakukan pengamatan sederhana tentang cara menghemat energi dalam kehidupan sehari-hari.',
      ]],
      ['Bab 4', 2, 'Aku dan Lingkungan Sosialku (Denah, Bentang Alam, dan Budaya)', 'Pemahaman IPAS', [2, 5, 8], 4, 2, [
        'Membaca dan menggambar denah sederhana lingkungan rumah dan sekolah.',
        'Mengenal keragaman profesi, tradisi, dan kearifan lokal di daerah tempat tinggal.',
      ]],
    ],
    4: [
      ['Bab 1', 1, 'Mengubah Bentuk Energi (Fotosintesis dan Transformasi Energi)', 'Pemahaman IPAS', [1, 3, 4], 6, 3, [
        'Menjelaskan proses transformasi energi dan pentingnya fotosintesis bagi kehidupan di bumi.',
        'Melakukan percobaan sederhana perubahan bentuk energi (gerak, panas, bunyi, listrik).',
      ]],
      ['Bab 2', 1, 'Gaya di Sekitar Kita', 'Keterampilan proses', [3, 4, 5], 6, 3, [
        'Mengidentifikasi berbagai jenis gaya (otot, gesek, magnet, gravitasi) dan pengaruhnya terhadap benda.',
        'Merancang penyelidikan sederhana untuk menguji pengaruh gaya gesek atau gaya magnet.',
      ]],
      ['Bab 3', 2, 'Di Sini Tempat Tinggalku! (Bentang Alam & Peta Daerah)', 'Pemahaman IPAS', [2, 3, 8], 6, 3, [
        'Menggunakan peta konvensional/digital untuk mengidentifikasi letak dan bentang alam daerahnya.',
        'Menganalisis keterkaitan bentang alam dengan mata pencaharian dan budaya masyarakat.',
      ]],
      ['Bab 4', 2, 'Iklim, Musim, dan Perubahannya', 'Pemahaman IPAS', [2, 3, 5], 4, 2, [
        'Membedakan cuaca, musim, dan iklim serta mengenal gejala perubahan iklim.',
        'Mengusulkan aksi sederhana di sekolah untuk mitigasi dampak perubahan iklim.',
      ]],
    ],
    5: [
      ['Bab 1', 1, 'Melihat karena Cahaya, Mendengar karena Bunyi (Gelombang & Pancaindra)', 'Pemahaman IPAS', [1, 3, 4], 6, 3, [
        'Menjelaskan sifat-sifat cahaya dan bunyi serta keterkaitannya dengan fungsi indra penglihatan dan pendengaran.',
        'Melakukan percobaan sederhana pembuktian sifat cahaya dan perambatan bunyi.',
      ]],
      ['Bab 2', 1, 'Harmoni dalam Ekosistem (Rantai Makanan dan Jaring-Jaring Makanan)', 'Pemahaman IPAS', [1, 3, 5], 6, 3, [
        'Menganalisis hubungan antarkomponen biotik dalam rantai makanan dan jaring-jaring makanan.',
        'Memprediksi dampak ketidakseimbangan ekosistem akibat aktivitas manusia.',
      ]],
      ['Bab 3', 2, 'Di Mana Indonesia Berada? (Negara Maritim dan Agraris)', 'Pemahaman IPAS', [2, 3, 8], 6, 3, [
        'Menelaah letak geografis dan astronomis Indonesia melalui peta serta potensinya sebagai negara maritim dan agraris.',
        'Mengidentifikasi keanekaragaman hayati serta upaya pelestarian sumber daya alam Indonesia.',
      ]],
      ['Bab 4', 2, 'Majulah Daerahku! (Kegiatan Ekonomi dan Warisan Budaya)', 'Pemahaman IPAS', [2, 4, 5], 6, 3, [
        'Menganalisis kegiatan ekonomi masyarakat (produksi, distribusi, konsumsi) dan produk unggulan daerah.',
        'Mengidentifikasi warisan budaya daerah dan cara melestarikannya secara bijak.',
      ]],
    ],
    6: [
      ['Bab 1', 1, 'Bagaimana Tubuh Kita Bergerak? (Sistem Gerak dan Sistem Saraf)', 'Pemahaman IPAS', [1, 3, 7], 6, 3, [
        'Mengidentifikasi fungsi rangka, sendi, otot, dan sistem saraf dalam menghasilkan gerak tubuh manusia.',
        'Menganalisis cara menjaga kesehatan sistem gerak dan sistem saraf dalam aktivitas sehari-hari.',
      ]],
      ['Bab 2', 1, 'Cerita tentang Indonesia Kita (Perjuangan Menuju Kemerdekaan)', 'Pemahaman IPAS', [2, 3, 8], 6, 3, [
        'Menelusuri sejarah kedatangan bangsa asing, perlawanan pahlawan, hingga proklamasi kemerdekaan RI.',
        'Merefleksikan nilai perjuangan para pahlawan untuk diterapkan dalam mengisi kemerdekaan.',
      ]],
      ['Bab 3', 2, 'Pelesir Keliling Dunia & Tata Surya', 'Pemahaman IPAS', [3, 4, 8], 6, 3, [
        'Mengenal enam benua di dunia dan perbedaan kondisi geografis berbagai negara.',
        'Menjelaskan sistem tata surya, rotasi, dan revolusi bumi serta dampaknya bagi kehidupan.',
      ]],
      ['Bab 4', 2, 'Indonesia dan Masyarakat Dunia (Globalisasi & Perubahan Iklim)', 'Keterampilan proses', [2, 3, 5, 8], 6, 3, [
        'Menganalisis peran dan kerja sama Indonesia di tingkat internasional serta budaya yang mendunia.',
        'Merancang kampanye aksi hemat energi dan pengurangan krisis iklim di lingkungan sekolah.',
      ]],
    ],
  },
  'bahasa-inggris': {
    1: [
      ['Unit 1', 1, 'How Are You? & What Is Your Name? (Greetings & Introduction)', 'Menyimak - Berbicara', [5, 6, 8], 4, 2, [
        'Menyimak dan merespons sapaan sederhana serta memperkenalkan nama diri dalam bahasa Inggris.',
      ]],
      ['Unit 2', 1, 'Numbers 1–10 and Colors Around Us', 'Menyimak - Berbicara', [3, 4, 8], 4, 2, [
        'Menyebutkan angka 1–10 dan warna benda-benda di dalam kelas secara lisan.',
      ]],
      ['Unit 3', 2, 'My Family and My Friends', 'Membaca - Memirsa', [2, 5, 8], 4, 2, [
        'Mengenali kosakata anggota keluarga inti melalui kartu bergambar dan cerita sederhana.',
      ]],
      ['Unit 4', 2, 'Animals and Fruits I Like', 'Menulis - Mempresentasikan', [3, 4, 8], 4, 2, [
        'Menyampaikan kesukaan terhadap buah dan hewan menggunakan pola kalimat "I like...".',
      ]],
    ],
    2: [
      ['Unit 1', 1, 'Do You Like Apples? (Expressing Likes and Dislikes)', 'Menyimak - Berbicara', [5, 6, 8], 4, 2, [
        'Bertanya dan menjawab mengenai makanan/buah kesukaan menggunakan pola kalimat sederhana.',
      ]],
      ['Unit 2', 1, 'In My Classroom & At Home', 'Membaca - Memirsa', [3, 6, 8], 4, 2, [
        'Mengidentifikasi nama benda di kelas dan ruangan di rumah beserta jumlahnya (there is/there are).',
      ]],
      ['Unit 3', 2, 'My Family and Hobbies', 'Menulis - Mempresentasikan', [4, 5, 8], 4, 2, [
        'Memperkenalkan anggota keluarga dan hobi masing-masing dalam kalimat pendek.',
      ]],
    ],
    3: [
      ['Unit 1', 1, 'I Like Mi Aceh (Traditional Food & Daily Meals)', 'Menyimak - Berbicara', [2, 5, 8], 4, 2, [
        'Mengungkapkan makanan dan minuman favorit menggunakan ekspresi sopan dalam dialog pendek.',
      ]],
      ['Unit 2', 1, 'Daily Routines & Telling Time', 'Membaca - Memirsa', [3, 6, 8], 4, 2, [
        'Membaca jam tepat (o’clock) dan mendeskripsikan rutinitas harian menggunakan Simple Present.',
      ]],
      ['Unit 3', 2, 'Classroom Rules & Abilities (Can / Can’t)', 'Menulis - Mempresentasikan', [2, 5, 8], 4, 2, [
        'Menyampaikan kemampuan diri dan teman menggunakan ungkapan "can" dan "can’t".',
      ]],
    ],
    4: [
      ['Unit 1', 1, 'What Are You Doing? (Present Continuous Activities)', 'Menyimak - Berbicara', [3, 5, 8], 4, 2, [
        'Mendeskripsikan aktivitas yang sedang berlangsung di sekolah dan rumah.',
      ]],
      ['Unit 2', 1, 'Numbers 50–100 & Rooms in the House', 'Membaca - Memirsa', [3, 6, 8], 4, 2, [
        'Membaca teks deskriptif pendek tentang kondisi ruangan di rumah dan nomor rumah.',
      ]],
      ['Unit 3', 2, 'How Do You Go to School? (Transportation & Directions)', 'Menulis - Mempresentasikan', [2, 4, 8], 4, 2, [
        'Menulis dan mempresentasikan cara menuju sekolah serta alat transportasi yang digunakan.',
      ]],
    ],
    5: [
      ['Unit 1', 1, 'What a Delicious Bakso! (Taste & Quantifiers)', 'Menyimak - Berbicara', [3, 5, 8], 4, 2, [
        'Mendeskripsikan rasa makanan/minuman dan satuan takaran sederhana dalam percakapan.',
      ]],
      ['Unit 2', 1, 'Parts of Body & Health Problems', 'Membaca - Memirsa', [3, 7, 8], 4, 2, [
        'Memahami teks pendek tentang bagian tubuh, keluhan kesehatan, dan saran hidup sehat.',
      ]],
      ['Unit 3', 2, 'My Future Dreams & Describing People', 'Menulis - Mempresentasikan', [4, 6, 8], 4, 2, [
        'Menulis paragraf deskripsi singkat tentang cita-cita dan ciri fisik tokoh idola.',
      ]],
    ],
    6: [
      ['Unit 1', 1, 'I Studied Last Night (Past Activities / Past Tense)', 'Menyimak - Berbicara', [3, 6, 8], 4, 2, [
        'Menceritakan pengalaman atau aktivitas waktu lampau menggunakan kata kerja Past Tense sederhana.',
      ]],
      ['Unit 2', 1, 'Holiday Experience & Reading Short Narratives', 'Membaca - Memirsa', [3, 4, 8], 4, 2, [
        'Memahami ide utama dan informasi rinci dari teks cerita pendek tentang pengalaman liburan.',
      ]],
      ['Unit 3', 2, 'Future Plans (Going To) & School Exhibition', 'Menulis - Mempresentasikan', [4, 5, 8], 4, 2, [
        'Menyusun dan mempresentasikan rencana kegiatan masa depan menggunakan "be going to".',
      ]],
    ],
  },
  'pendidikan-jasmani-olahraga-dan-kesehatan-pjok': {
    1: [
      ['Unit 1', 1, 'Pola Gerak Dasar Lokomotor (Jalan, Lari, Lompat)', 'Keterampilan', [5, 7], 4, 2, [
        'Mempraktikkan variasi pola gerak dasar lokomotor dalam permainan sederhana dengan aman.',
      ]],
      ['Unit 2', 1, 'Pola Gerak Dasar Non-Lokomotor dan Manipulatif', 'Pengetahuan', [3, 5, 7], 4, 2, [
        'Memahami dan mempraktikkan gerak memutar, mengayun, melempar, dan menangkap bola.',
      ]],
      ['Unit 3', 2, 'Aktivitas Senam Lantai Sederhana & Gerak Berirama', 'Pemanfaatan', [4, 7], 4, 2, [
        'Menunjukkan keseimbangan tubuh dan gerak berirama mengikuti ketukan musik ceria.',
      ]],
      ['Unit 4', 2, 'Kebersihan Diri dan Kesehatan Lingkungan Sekolah', 'Karakter', [1, 6, 7], 4, 2, [
        'Membiasakan perilaku menjaga kebersihan kuku, gigi, kulit, dan pakaian setelah beraktivitas fisik.',
      ]],
    ],
    2: [
      ['Unit 1', 1, 'Variasi Gerak Lokomotor & Non-Lokomotor dalam Permainan Tradisional', 'Keterampilan', [2, 5, 7], 4, 2, [
        'Mempraktikkan variasi gerak dasar lokomotor dan non-lokomotor melalui permainan tradisional.',
      ]],
      ['Unit 2', 1, 'Kombinasi Gerak Manipulatif (Menendang dan Memukul Bola)', 'Pengetahuan', [3, 5, 7], 4, 2, [
        'Menerapkan keterampilan dasar melempar, menangkap, dan menendang bola berpasangan.',
      ]],
      ['Unit 3', 2, 'Kebugaran Jasmani Ringan & Kebiasaan Hidup Sehat', 'Pemanfaatan', [6, 7], 4, 2, [
        'Melakukan latihan kelenturan dan kekuatan ringan serta memilih makanan bergizi seimbang.',
      ]],
    ],
    3: [
      ['Unit 1', 1, 'Kombinasi Gerak Dasar dalam Permainan Bola Besar & Bola Kecil', 'Keterampilan', [3, 5, 7], 4, 2, [
        'Mempraktikkan variasi dan kombinasi gerak dasar pada permainan invasi dan net sederhana.',
      ]],
      ['Unit 2', 1, 'Aktivitas Senam Ketangkasan, Keseimbangan, dan Gerak Berirama', 'Pengetahuan', [4, 6, 7], 4, 2, [
        'Memahami konsep keseimbangan dan kelincahan serta merangkai gerak berirama beregu.',
      ]],
      ['Unit 3', 2, 'Kebugaran Jasmani, Istirahat Cukup, dan Makanan Bergizi', 'Pemanfaatan', [6, 7], 4, 2, [
        'Mengukur kebugaran dasar dan menerapkan pola istirahat serta gizi seimbang.',
      ]],
    ],
    4: [
      ['Unit 1', 1, 'Permainan Invasi, Net, dan Lapangan (Fair Play & Sportivitas)', 'Keterampilan', [2, 5, 7], 4, 2, [
        'Menerapkan variasi gerak spesifik permainan bola dengan menjunjung tinggi sportivitas.',
      ]],
      ['Unit 2', 1, 'Aktivitas Bela Diri Pencak Silat Dasar & Atletik', 'Pengetahuan', [2, 6, 7], 4, 2, [
        'Mempraktikkan gerak kuda-kuda, pukulan, tangkisan dasar pencak silat serta lari dan lompat.',
      ]],
      ['Unit 3', 2, 'Keselamatan di Lingkungan Sekolah & Pencegahan Cedera', 'Karakter', [3, 5, 7], 4, 2, [
        'Mengidentifikasi cara pencegahan cedera saat berolahraga dan pertolongan pertama ringan.',
      ]],
    ],
    5: [
      ['Unit 1', 1, 'Modifikasi Permainan Bola Besar & Bola Kecil (Strategi Tim)', 'Keterampilan', [3, 5, 7], 4, 2, [
        'Memodifikasi keterampilan gerak permainan bola besar dan kecil dalam kerja sama tim.',
      ]],
      ['Unit 2', 1, 'Atletik (Lari Jarak Pendek, Lompat Jauh, Lempar Turbo) & Pencak Silat', 'Pengetahuan', [3, 6, 7], 4, 2, [
        'Menganalisis dan mempraktikkan rangkaian teknik dasar atletik dan pencak silat.',
      ]],
      ['Unit 3', 2, 'Kebugaran Jasmani & Kesehatan Reproduksi/Pencegahan Bahaya Rokok', 'Pemanfaatan', [1, 3, 7], 4, 2, [
        'Menjelaskan bahaya merokok, minuman keras, dan NAPZA bagi kesehatan tubuh.',
      ]],
    ],
    6: [
      ['Unit 1', 1, 'Kombinasi Keterampilan Gerak Permainan Invasi, Net, dan Lapangan', 'Keterampilan', [3, 5, 7], 4, 2, [
        'Mempraktikkan kombinasi gerak spesifik dalam permainan beregu dengan strategi dan sportivitas.',
      ]],
      ['Unit 2', 1, 'Senam Lantai (Guling Depan/Belakang) & Aktivitas Gerak Berirama', 'Pengetahuan', [4, 5, 7], 4, 2, [
        'Merancang dan mempraktikkan rangkaian gerak berirama serta senam ketangkasan secara aman.',
      ]],
      ['Unit 3', 2, 'Pengukuran Kebugaran Jasmani & Pemeliharaan Kebersihan Alat Reproduksi', 'Karakter', [1, 6, 7], 4, 2, [
        'Menganalisis hasil latihan kebugaran jasmani dan mempraktikkan cara menjaga kesehatan masa pubertas.',
      ]],
    ],
  },
  'seni-rupa': {
    1: [
      ['Unit 1', 1, 'Seni di Sekitarku: Mengenal Garis, Bentuk, dan Warna Dasar', 'Mengalami', [3, 4], 4, 2, [
        'Mengamati dan mengeksplorasi unsur garis, bentuk geometris/organik, serta warna primer.',
      ]],
      ['Unit 2', 2, 'Kolase, Mozaik, dan Cetak Sederhana dari Bahan Alam', 'Menciptakan', [4, 5, 6], 4, 2, [
        'Menciptakan karya dua dimensi menggunakan teknik gunting-tempel dan cap pelepah/daun.',
      ]],
    ],
    2: [
      ['Unit 1', 1, 'Melihat dan Menggambar Ekspresif Lingkungan Sekitar', 'Mengalami', [3, 4], 4, 2, [
        'Menggambar pemandangan atau benda sekitar dengan variasi garis, warna primer-sekunder, dan tekstur.',
      ]],
      ['Unit 2', 2, 'Membentuk Karya Tiga Dimensi dari Tanah Liat atau Plastisin', 'Menciptakan', [4, 6], 4, 2, [
        'Membuat karya 3D sederhana yang terinspirasi dari bentuk flora, fauna, atau benda rumah tangga.',
      ]],
    ],
    3: [
      ['Unit 1', 1, 'Eksplorasi Garis, Tekstur, dan Komposisi Warna Kontras', 'Mengalami', [3, 4], 4, 2, [
        'Menganalisis unsur rupa garis, tekstur, dan warna komplementer pada karya seni di sekitar.',
      ]],
      ['Unit 2', 2, 'Mencetak Stempel dan Membuat Karya Dekoratif Nusantara', 'Menciptakan', [2, 4, 5], 4, 2, [
        'Merancang dan mencetak motif hias sederhana yang terinspirasi ragam hias Nusantara.',
      ]],
    ],
    4: [
      ['Unit 1', 1, 'Menggambar Sketsa Lingkungan dengan Prinsip Perspektif Dasar', 'Berpikir', [3, 4, 6], 4, 2, [
        'Mengamati proporsi dan perspektif sederhana dalam menggambar rumah atau ruang kelas.',
      ]],
      ['Unit 2', 2, 'Karya Seni Daur Ulang & Apresiasi Karya Teman', 'Berdampak', [2, 4, 5], 4, 2, [
        'Menciptakan karya fungsional dari limbah plastik/kertas dan memberikan apresiasi santun.',
      ]],
    ],
    5: [
      ['Unit 1', 1, 'Prinsip Ritme, Keseimbangan, dan Ragam Hias Nusantara', 'Mengalami', [2, 3, 4], 4, 2, [
        'Mengidentifikasi prinsip keseimbangan dan ritme dalam ragam hias tradisional Indonesia.',
      ]],
      ['Unit 2', 2, 'Karya Anyaman/Makrame dan Pameran Kelas', 'Berdampak', [4, 5, 8], 4, 2, [
        'Membuat karya kriya anyaman dari bahan alam/buatan dan mempresentasikannya dalam pameran mini.',
      ]],
    ],
    6: [
      ['Unit 1', 1, 'Menggambar Perspektif, Komik Strip, dan Poster Kampanye', 'Menciptakan', [3, 4, 8], 4, 2, [
        'Merancang poster atau komik strip edukatif menggunakan prinsip komposisi dan warna yang kuat.',
      ]],
      ['Unit 2', 2, 'Kriya Terapan Ramah Lingkungan & Kurasi Pameran Sekolah', 'Berdampak', [2, 4, 5, 8], 4, 2, [
        'Menghasilkan karya kriya ramah lingkungan dan berkolaborasi menata pameran seni kelas.',
      ]],
    ],
  },
  'pendidikan-agama-islam-dan-budi-pekerti': {
    1: [
      ['Bab 1', 1, 'Aku Cinta Al-Qur’an (Huruf Hijaiah dan Surah Al-Fatihah)', 'Al-Qur’an', [1, 6, 8], 4, 2, [
        'Mengenal huruf hijaiah, harakat dasar, serta melafalkan dan menghafal Surah Al-Fatihah dengan tartil.',
      ]],
      ['Bab 2', 1, 'Mengenal Rukun Iman dan Rukun Islam', 'Akidah', [1, 3], 4, 2, [
        'Menyebutkan enam rukun iman dan lima rukun Islam serta mengucap dua kalimat syahadat.',
      ]],
      ['Bab 3', 2, 'Aku Suka Membaca Basmalah, Hamdalah, dan Bersyukur', 'Akhlak', [1, 2, 6], 4, 2, [
        'Membiasakan membaca basmalah sebelum beraktivitas dan hamdalah sebagai wujud rasa syukur.',
      ]],
      ['Bab 4', 2, 'Nabi dan Rasul Panutanku', 'Sejarah', [1, 2, 8], 4, 2, [
        'Menceritakan keteladanan akhlak mulia para nabi dan rasul dalam kehidupan sehari-hari.',
      ]],
    ],
    2: [
      ['Bab 1', 1, 'Ayo Belajar Surah An-Nas dan Huruf Hijaiah Bersambung', 'Al-Qur’an', [1, 6], 4, 2, [
        'Membaca dan menghafal Surah An-Nas serta memahami pesan pokok memohon perlindungan Allah Swt.',
      ]],
      ['Bab 2', 1, 'Mengenal Asmaulhusna (Al-Hafiz, Al-Wali, Al-‘Alim, Al-Khabir)', 'Akidah', [1, 3], 4, 2, [
        'Memahami makna empat Asmaulhusna dan meneladaninya melalui sikap teliti dan peduli.',
      ]],
      ['Bab 3', 2, 'Ayo Berperilaku Terpuji dan Mengenal Salat Fardu', 'Fikih', [1, 5, 6], 4, 2, [
        'Mempraktikkan azan, ikamah, dan gerakan salat fardu dengan tertib serta berkata santun.',
      ]],
    ],
    3: [
      ['Bab 1', 1, 'Asyiknya Belajar Surah Al-‘Alaq Ayat 1–5', 'Al-Qur’an', [1, 3, 6], 4, 2, [
        'Membaca, menulis, dan menjelaskan pesan pokok Surah Al-‘Alaq tentang kewajiban menuntut ilmu.',
      ]],
      ['Bab 2', 1, 'Aku Anak Saleh dan Mengenal Sifat Wajib Allah', 'Akidah', [1, 2, 6], 4, 2, [
        'Memahami sifat wajib Allah serta membiasakan perilaku jujur, amanah, dan hormat kepada orang tua/guru.',
      ]],
      ['Bab 3', 2, 'Ketentuan Salat Wajib & Kisah Teladan Nabi Muhammad saw.', 'Sejarah', [1, 2, 8], 4, 2, [
        'Memahami ketentuan salat wajib dan meneladani sifat jujur (Al-Amin) Nabi Muhammad saw.',
      ]],
    ],
    4: [
      ['Bab 1', 1, 'Mari Mengaji Surah Al-Hujurat Ayat 13 tentang Keragaman', 'Al-Qur’an', [1, 2, 5, 8], 4, 2, [
        'Membaca dan memahami pesan pokok QS. Al-Hujurat: 13 tentang saling mengenal dan menghargai keragaman.',
      ]],
      ['Bab 2', 1, 'Teladan Mulia Asmaulhusna dan Toleransi dalam Keragaman', 'Akidah', [1, 2, 3], 4, 2, [
        'Menjelaskan arti Asmaulhusna (Al-Malik, Al-Aziz, Al-Quddus, As-Salam, Al-Mukmin) dalam sikap hidup damai.',
      ]],
      ['Bab 3', 2, 'Menyambut Usia Baligh & Kisah Hijrah Nabi ke Madinah', 'Fikih', [1, 3, 7], 4, 2, [
        'Menyebutkan tanda-tanda usia baligh serta kewajiban ibadah dan tanggung jawab yang menyertainya.',
      ]],
    ],
    5: [
      ['Bab 1', 1, 'Menyayangi Anak Yatim (Pesan Pokok Surah Al-Ma’un)', 'Al-Qur’an', [1, 2, 5], 4, 2, [
        'Membaca, mengartikan, dan mengamalkan pesan pokok QS. Al-Ma’un tentang kepedulian sosial.',
      ]],
      ['Bab 2', 1, 'Hidup Lapang dengan Berbagi (Zakat, Infak, Sedekah)', 'Fikih', [1, 2, 3, 5], 4, 2, [
        'Memahami ketentuan zakat fitrah, infak, dan sedekah serta hikmahnya dalam kehidupan bermasyarakat.',
      ]],
      ['Bab 3', 2, 'Meneladani Perjuangan Rasulullah saw. di Madinah (Fathu Makkah)', 'Sejarah', [1, 2, 8], 4, 2, [
        'Menceritakan nilai pemaaf dan persaudaraan pada peristiwa Fathu Makkah dan Haji Wada.',
      ]],
    ],
    6: [
      ['Bab 1', 1, 'Belajar Al-Qur’an dan Hadis (Surah Ad-Duha dan Keutamaan Memberi)', 'Al-Qur’an', [1, 3, 6], 4, 2, [
        'Membaca, menulis, menghafal, dan menjelaskan pesan pokok QS. Ad-Duha tentang optimisme dan bersyukur.',
      ]],
      ['Bab 2', 1, 'Allah Swt. Maha Segalanya & Hidup Damai Saling Memaafkan', 'Akhlak', [1, 2, 5], 4, 2, [
        'Memahami makna Asmaulhusna (Al-Ghaffar, Al-‘Afuw, Al-Wahid, Al-Samad) serta mempraktikkan sikap pemaaf.',
      ]],
      ['Bab 3', 2, 'Hukum Halal dan Haram serta Jasa Khulafaurrasyidin', 'Fikih', [1, 2, 3, 7], 4, 2, [
        'Memahami dasar hukum makanan/minuman halal dan haram serta meneladani kepemimpinan Khulafaurrasyidin.',
      ]],
    ],
  },
  'koding-dan-kecerdasan-artifisial': {
    5: [
      ['Bab 1', 1, 'Berpikir Komputasional: Menemukan Solusi', 'Berpikir Komputasional', [3, 4, 6], 4, 2, [
        'Memahami permasalahan sederhana dalam kehidupan sehari-hari dan memecahkannya secara sistematis (dekomposisi dan pola).',
        'Menuliskan instruksi logis dan terstruktur menggunakan kosakata sehari-hari atau simbol algoritma sederhana.',
      ], 'Matematika (urutan logika dan pola bilangan), Bahasa Indonesia (menyusun teks petunjuk langkah secara runtut).'],
      ['Bab 2', 1, 'Mengenal Teknologi Digital: Canggih, Seru, tetapi Harus Bijak!', 'Literasi Digital', [2, 3, 6, 8], 4, 2, [
        'Memahami konsep dasar teknologi digital, perangkat keras, dan perangkat lunak komputer tingkat pradasar.',
        'Menerapkan pengamanan informasi pribadi dalam komunikasi daring serta memproduksi konten teks dan gambar secara aman.',
      ], 'Pendidikan Pancasila (etika warga digital dan tanggung jawab), Seni Rupa (desain konten visual digital sederhana).'],
      ['Bab 3', 2, 'Kecerdasan Artifisial: Teman Baru di Dunia Digital', 'Literasi dan Etika Kecerdasan Artifisial', [1, 3, 8], 4, 2, [
        'Memahami konsep Kecerdasan Artifisial (KA) sederhana serta manfaat dan dampaknya dalam kehidupan sehari-hari.',
        'Membedakan penginderaan manusia dengan komputer serta membedakan mesin cerdas dan mesin non-cerdas.',
      ], 'IPAS (alat indra manusia vs sensor mesin), Bahasa Indonesia (mendiskusikan contoh mesin cerdas di sekitar).'],
      ['Bab 4', 2, 'Belajar Bersama Kecerdasan Artifisial: Si Cerdas yang Terus Belajar', 'Pemanfaatan dan Pengembangan Kecerdasan Artifisial', [1, 3, 4, 5], 4, 2, [
        'Menyimulasikan secara sederhana cara kerja KA dalam mengenali pola dari sekumpulan data contoh.',
        'Memanfaatkan KA secara etis, berempati, dan bertanggung jawab untuk membantu penyelesaian masalah belajar.',
      ], 'Matematika (klasifikasi data dan pola), Pendidikan Pancasila (etika penggunaan teknologi agar tidak merugikan orang lain).'],
    ],
    6: [
      ['Bab 1', 1, 'Berpikir Komputasional dan Diagram Alur (Flowchart)', 'Berpikir Komputasional', [3, 4, 5], 4, 2, [
        'Menerapkan dekomposisi, pengenalan pola, abstraksi, dan algoritma untuk menyelesaikan masalah kompleks secara sistematis.',
        'Menyusun langkah penyelesaian masalah ke dalam diagram alur (flowchart) atau instruksi terstruktur.',
      ], 'Matematika (logika dan pemetaan langkah), Bahasa Indonesia (menyajikan alur proses secara jelas).'],
      ['Bab 2', 1, 'Logika Dasar Pemrograman (Koding Blok Visual: Percabangan & Perulangan)', 'Berpikir Komputasional', [3, 4, 5, 6], 6, 3, [
        'Menyusun rangkaian perintah koding blok visual menggunakan struktur kontrol percabangan (jika-maka) dan perulangan.',
        'Membuat proyek animasi atau permainan edukatif sederhana serta melakukan perbaikan kesalahan (debugging).',
      ], 'Matematika (koordinat, hitungan perulangan), Seni Rupa (perancangan karakter dan latar animasi).'],
      ['Bab 3', 2, 'Cara Kerja Kecerdasan Artifisial dan Pengenalan Pola Data', 'Pemanfaatan dan Pengembangan Kecerdasan Artifisial', [3, 4, 5], 4, 2, [
        'Menyimulasikan proses pelatihan data (klasifikasi gambar/teks sederhana) pada sistem Kecerdasan Artifisial.',
        'Mengevaluasi ketepatan hasil kerja KA serta memanfaatkan KA untuk meningkatkan efisiensi belajar.',
      ], 'IPAS (observasi dan klasifikasi objek), Matematika (pengolahan data dan peluang ketepatan).'],
      ['Bab 4', 2, 'Etika, Keamanan Data, dan Literasi Digital Penggunaan KA', 'Literasi dan Etika Kecerdasan Artifisial', [1, 2, 3, 8], 4, 2, [
        'Menerapkan prinsip etika KA yang berpusat pada kesejahteraan manusia, kejujuran akademik, dan empati.',
        'Melindungi data pribadi dan memverifikasi kebenaran informasi yang dihasilkan perangkat digital/KA.',
      ], 'Pendidikan Pancasila (tanggung jawab sosial dan etika digital), Bahasa Indonesia (literasi kritis membedakan fakta dan hoaks).'],
    ],
  },
};

export function getTopicsForSubjectAndClass(subjectSlug, kelas, cpElements = []) {
  const k = Number(kelas);
  const rawList = RAW_TOPICS[subjectSlug]?.[k];
  if (rawList && rawList.length) {
    return rawList.map(([bab, semester, judul, elemenHint, dpl, jp, pertemuan, atp, lintas]) => ({
      id: `${subjectSlug}-${k}-${bab.toLowerCase().replace(/\s+/g, '-')}`,
      bab,
      semester,
      judul,
      elemenHint,
      dpl,
      jp,
      pertemuan,
      atp,
      lintas: lintas || '',
    }));
  }

  // Fallback dinamis langsung dari Elemen Capaian Pembelajaran Kemendikdasmen
  return (cpElements || [])
    .filter((el) => (el.name || '').trim())
    .map((el, idx) => {
      const cleanName = el.name.replace(/\s+/g, ' ').trim();
      const firstSentence = (el.content || '').split(/[.;]/)[0].trim();
      return {
        id: `${subjectSlug}-${k}-el-${idx + 1}`,
        bab: `Unit ${idx + 1}`,
        semester: idx < Math.ceil(cpElements.length / 2) ? 1 : 2,
        judul: `${cleanName}${firstSentence ? ` (${firstSentence.slice(0, 72)}${firstSentence.length > 72 ? '...' : ''})` : ''}`,
        elemenHint: cleanName,
        dpl: [1, 3, 5, 8],
        jp: 4,
        pertemuan: 2,
        atp: [],
        lintas: '',
      };
    });
}

export function matchElementCP(topic, cpData) {
  const elements = cpData?.elements || [];
  if (!elements.length) return cpData?.generalInfo || '';
  const hint = (topic?.elemenHint || '').toLowerCase();
  const found = elements.find((e) => e.name.replace(/\s+/g, ' ').toLowerCase().includes(hint));
  return (found || elements[0]).content || cpData?.generalInfo || '';
}

function defaultCrossDisciplinary(subjectSlug, topicJudul) {
  const map = {
    'pendidikan-pancasila': `Bahasa Indonesia (menyampaikan argumen secara santun dalam diskusi kelompok), Seni Rupa (membuat poster atau papan permainan edukatif tentang ${topicJudul}).`,
    'bahasa-indonesia': `Pendidikan Pancasila (nilai etika berkomunikasi dan kerja sama), Seni Rupa (ilustrasi cerita atau poster karya literasi siswa terkait ${topicJudul}).`,
    matematika: `Bahasa Indonesia (memahami soal cerita dan menalar langkah pemecahan masalah), IPAS/Kehidupan Sehari-hari (penerapan konsep ${topicJudul} dalam konteks nyata).`,
    'ilmu-pengetahuan-alam-dan-sosial-ipas': `Matematika (mengolah data hasil pengamatan dan pengukuran), Bahasa Indonesia (menyusun laporan pengamatan ilmiah tentang ${topicJudul}).`,
    'bahasa-inggris': `Bahasa Indonesia (perbandingan kosakata dan struktur kalimat sopan), Seni Budaya (role-play dan media visual bertema ${topicJudul}).`,
    'pendidikan-jasmani-olahraga-dan-kesehatan-pjok': `IPAS (fungsi organ gerak dan kebugaran tubuh), Matematika (menghitung waktu, jarak, dan skor permainan pada materi ${topicJudul}).`,
    'koding-dan-kecerdasan-artifisial': `Matematika (logika algoritma, pola, dan klasifikasi data), Bahasa Indonesia (menyusun instruksi terstruktur dan literasi kritis pada materi ${topicJudul}).`,
  };
  return map[subjectSlug] || `Bahasa Indonesia (mengomunikasikan gagasan secara lisan dan tertulis), Pendidikan Pancasila (kolaborasi dan tanggung jawab dalam kelompok pada materi ${topicJudul}).`;
}

export function buildModulePlan({ subjectSlug, subjectLabel, kelas, semester, topic, cpText }) {
  const judul = topic?.judul || 'Materi Pokok';
  const pertemuan = Number(topic?.pertemuan || 2);
  const jp = Number(topic?.jp || pertemuan * 2);

  // Turunkan ATP otomatis dari CP apabila topic tidak memiliki ATP eksplisit
  let atpList = topic?.atp?.length ? [...topic.atp] : [];
  if (!atpList.length) {
    const clauses = (cpText || '')
      .split(/[.;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20)
      .slice(0, 3);
    atpList = clauses.length
      ? clauses.map((c, i) => `${i === 0 ? 'Mengidentifikasi dan memahami' : i === 1 ? 'Menganalisis dan mempraktikkan' : 'Menyajikan dan merefleksikan'} konsep ${judul} sesuai capaian: ${c.replace(/^peserta didik\s+(mampu\s+)?/i, '')}.`)
      : [
          `Memahami konsep inti pada materi ${judul} sesuai Capaian Pembelajaran Fase ${getFaseByKelas(kelas)}.`,
          `Menerapkan pemahaman materi ${judul} dalam pemecahan masalah kontekstual sehari-hari.`,
          `Menyajikan hasil karya atau refleksi pembelajaran ${judul} secara kolaboratif dan komunikatif.`,
        ];
  }

  const modelsBySubject = {
    'pendidikan-pancasila': 'Problem Based Learning (PBL) & Game-Based Learning berbasis diskusi kelompok',
    'bahasa-indonesia': 'Discovery Learning, Literasi Berimbang (Balanced Literacy), dan Diskusi Interaktif',
    matematika: 'Contextual Teaching and Learning (CTL) dengan pendekatan Concrete–Pictorial–Abstract (CPA)',
    'ilmu-pengetahuan-alam-dan-sosial-ipas': 'Inquiry-Based Learning & Project-Based Learning berbasis observasi nyata',
    'bahasa-inggris': 'Communicative Language Teaching (CLT), Total Physical Response (TPR), & Role-Play',
    'pendidikan-jasmani-olahraga-dan-kesehatan-pjok': 'Teaching Games for Understanding (TGfU) dan Demonstrasi Terbimbing',
    'koding-dan-kecerdasan-artifisial': 'Unplugged Coding, Project-Based Learning (PjBL), & Simulasi Interaktif Berbasis Masalah',
  };

  const pedagogis = modelsBySubject[subjectSlug] || 'Pembelajaran Mendalam berbasis Inkuiri, Diskusi Kolaboratif, dan Proyek Kontekstual';
  const kemitraan = `Kolaborasi guru kelas, orang tua/wali murid (pendampingan praktik di rumah terkait ${judul}), serta rekan sejawat antarkelompok belajar.`;
  const lingkungan = `Ruang kelas yang kondusif, inklusif, aman secara psikologis, dan fleksibel untuk diskusi kelompok maupun eksplorasi di lingkungan sekolah.`;
  const digital = `Pemanfaatan portal Rumah Pendidikan / SIBI Kemendikdasmen, tayangan visual/video pemantik singkat, serta lembar kerja/kuis interaktif sesuai kesiapan sekolah.`;

  // Susun langkah Pembelajaran Mendalam per pertemuan sesuai CP & TP yang dipilih
  const langkahPertemuan = [];
  for (let i = 0; i < pertemuan; i++) {
    const tpFokus = atpList[Math.min(i, atpList.length - 1)];
    const jpPertemuan = Math.max(1, Math.round(jp / pertemuan));
    langkahPertemuan.push({
      pertemuanKe: i + 1,
      alokasi: `${jpPertemuan} x 35 menit`,
      fokusTp: tpFokus,
      awal: `Guru membuka pembelajaran dengan salam, doa bersama, dan mengecek kesiapan belajar murid secara berkesadaran (mindful). Guru mengaitkan pengalaman sehari-hari murid dengan "${judul}" melalui pertanyaan pemantik yang menggembirakan serta menyampaikan tujuan pembelajaran: "${tpFokus}".`,
      memahami: `Murid mengamati bahan ajar/sumber belajar resmi Kemendikdasmen terkait ${judul}. Melalui tanya jawab terbimbing, murid membangun pemahaman konseptual untuk mencapai tujuan pembelajaran "${tpFokus}" (Berkesadaran & Bermakna).`,
      mengaplikasi: `Dalam kelompok kecil yang kolaboratif, murid mengerjakan aktivitas eksplorasi/LKPD kontekstual untuk mengaplikasikan konsep ${judul} ke dalam situasi nyata maupun pembuatan produk/simulasi sederhana sesuai arahan CP "${(cpText || '').slice(0, 110)}${(cpText || '').length > 110 ? '...' : ''}" (Bermakna & Menggembirakan).`,
      merefleksi: `Perwakilan kelompok mempresentasikan hasil temuan, sementara murid lain memberi umpan balik konstruktif. Murid menuliskan atau menyampaikan refleksi pribadi tentang hal baru yang dipahami, tantangan, dan rencana penerapannya (Berkesadaran).`,
      penutup: `Guru bersama murid menyimpulkan inti pembelajaran pertemuan ke-${i + 1}, memberikan penguatan asesmen proses, menginformasikan kegiatan lanjutan, dan menutup dengan doa.`,
    });
  }

  return {
    dpl: topic?.dpl || [1, 2, 3, 5],
    lintasDisiplin: topic?.lintas || defaultCrossDisciplinary(subjectSlug, judul),
    atp: atpList,
    pedagogis,
    kemitraan,
    lingkungan,
    digital,
    langkahPertemuan,
    asesmen: {
      awal: `Pertanyaan pemantik lisan/diagnostik singkat di awal pertemuan untuk memetakan kesiapan belajar dan pemahaman awal murid mengenai ${judul}.`,
      proses: `Observasi partisipasi diskusi kelompok, ketepatan penyelesaian LKPD, serta rubrik penilaian keterampilan proses dalam mencapai ${atpList.length} tujuan pembelajaran.`,
      akhir: `Penilaian sumatif berbasis unjuk kerja/produk atau tes tertulis kontekstual yang mengukur ketercapaian "${atpList[atpList.length - 1]}" serta refleksi diri murid.`,
    },
  };
}
