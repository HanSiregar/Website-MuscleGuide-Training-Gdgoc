/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MuscleCategory, NutritionMeal } from "./types";

export const MUSCLE_DATA: MuscleCategory[] = [
  {
    id: "bicep",
    name: "Bicep",
    englishName: "Biceps brachii",
    description: "Otot lengan atas bagian depan yang sering menjadi simbol kekuatan dan keindahan lengan.",
    function: "Melakukan fleksi siku (menekuk lengan) dan supinasi lengan bawah (memutar telapak tangan ke atas).",
    benefits: "Meningkatkan daya cengkeram, stabilitas bahu, serta kekuatan fungsional untuk menarik objects.",
    difficulty: "Mudah",
    exercises: [
      {
        id: "bicep-1",
        name: "Dumbbell Curl",
        targetMuscle: "Biceps Brachii",
        level: "Pemula",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbell",
        steps: [
          "Berdiri tegak dengan memegang dumbbell di masing-masing tangan, lengan di samping tubuh.",
          "Putar telapak tangan hingga menghadap ke depan.",
          "Jaga siku tetap dekat dengan tubuh Anda, lalu tekuk siku dan angkat beban ke arah bahu.",
          "Kontraksikan bicep di puncak gerakan, lalu perlahan turunkan kembali beban ke posisi awal."
        ],
        mistakes: [
          "Mengayunkan tubuh untuk membantu mengangkat beban (menggunakan momentum).",
          "Membiarkan siku bergerak maju atau melebar ke luar tubuh."
        ]
      },
      {
        id: "bicep-2",
        name: "Hammer Curl",
        targetMuscle: "Biceps (Brachialis & Brachioradialis)",
        level: "Pemula",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbell",
        steps: [
          "Berdiri dengan dumbbell di kedua tangan, posisi telapak tangan saling berhadapan (netral).",
          "Tanpa memutar lengan bawah Anda, tekuk siku dan angkat dumbbell ke atas.",
          "Posisikan jempol mengarah ke atas selama melakukan gerakan.",
          "Rasakan kontraksi di sepanjang sisi luar lengan, lalu turunkan perlahan secara terkontrol."
        ],
        mistakes: [
          "Meluruskan siku secara tiba-tiba di bagian bawah yang menyebabkan stres berlebih pada sendi.",
          "Gerakan mengangkat terlalu cepat dan tidak terkontrol."
        ]
      },
      {
        id: "bicep-3",
        name: "Concentration Curl",
        targetMuscle: "Biceps (Short Head Peak)",
        level: "Menengah",
        sets: 3,
        reps: "12",
        equipment: "Dumbbell",
        steps: [
          "Duduk di ujung bangku datar dengan kaki sedikit terbuka lebar.",
          "Pegang dumbbell dengan satu tangan, tempatkan bagian belakang lengan atas Anda di paha bagian dalam.",
          "Tekuk lengan untuk mengangkat dumbbell secara vertikal ke arah wajah.",
          "Kembalilah ke posisi semula dengan perlahan, selesaikan set sebelum beralih ke tangan satunya."
        ],
        mistakes: [
          "Menyandarkan siku langsung di atas tempurung lutut (seharusnya di otot paha bagian dalam).",
          "Membantu mengangkat menggunakan otot bahu atau memiringkan badan."
        ]
      },
      {
        id: "bicep-4",
        name: "Barbell Curl",
        targetMuscle: "Biceps Brachii (Long & Short Head)",
        level: "Menengah",
        sets: 4,
        reps: "8-10",
        equipment: "Barbell / EZ-Bar",
        steps: [
          "Pegang barbell selebar bahu dengan telapak tangan menghadap ke depan (supinasi).",
          "Berdiri tegak, rentangkan otot perut, dan jaga punggung tetap lurus.",
          "Tekuk siku untuk mengangkat barbell dalam busur melengkung ke atas hingga sejajar dada bawah.",
          "Tahan 1 detik, rasakan tekanan kram otot bicep, lalu turunkan barbell pelan-pelan."
        ],
        mistakes: [
          "Melengkungkan punggung bagian bawah ke belakang (hiper-ekstensi) demi mengangkat beban.",
          "Mendorong siku terlalu jauh ke depan sehingga beban ditopang oleh bahu depan bukan bicep."
        ]
      }
    ]
  },
  {
    id: "tricep",
    name: "Tricep",
    englishName: "Triceps brachii",
    description: "Otot lengan atas bagian belakang yang menyusun hampir 60% dari seluruh massa otot lengan Anda.",
    function: "Meluruskan sendi siku (ekstensi siku) dan menstabilkan sendi bahu.",
    benefits: "Sangat penting untuk kekuatan mendorong, mendukung gerakan bench press, overhead press, dan push-up.",
    difficulty: "Mudah",
    exercises: [
      {
        id: "tricep-1",
        name: "Tricep Pushdown",
        targetMuscle: "Triceps (Lateral Head)",
        level: "Pemula",
        sets: 3,
        reps: "12-15",
        equipment: "Cable Machine (Tali/Bar)",
        steps: [
          "Berdiri menghadap katrol tinggi dengan kabel terpasang tali atau bar datar.",
          "Pegang ujung tali, posisikan siku menekuk sekitar 90 derajat di samping rusuk.",
          "Tekan kabel ke bawah hingga tangan benar-benar lurus di samping paha, kencangkan tricep.",
          "Kembalikan tangan ke posisi awal perlahan tanpa membiarkan siku maju ke depan."
        ],
        mistakes: [
          "Menggunakan berat badan untuk menekan ke bawah dengan mencondongkan dada terlalu jauh di atas tali.",
          "Siku terlalu bergeser ke luar selama gerakan dilakukan."
        ]
      },
      {
        id: "tricep-2",
        name: "Overhead Dumbbell Extension",
        targetMuscle: "Triceps (Long Head)",
        level: "Menengah",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbell",
        steps: [
          "Duduk tegak di kursi dengan sandaran punggung rendah, pegang dumbbell dengan kedua tangan.",
          "Angkat dumbbell tepat di atas kepala, posisikan ibu jari melilit pegangan beban.",
          "Tanpa menggerakkan lengan bagian atas, tekuk siku untuk menurunkan dumbbell ke belakang kepala.",
          "Gunakan otot tricep untuk meluruskan kembali lengan ke atas kepala."
        ],
        mistakes: [
          "Membiarkan siku terbuka lebar ke samping kiri dan kanan (bisa menyebabkan cedera bahu).",
          "Membenturkan dumbbell ke bagian leher belakang karena kontrol yang kurang stabil."
        ]
      }
    ]
  },
  {
    id: "dada",
    name: "Dada",
    englishName: "Pectoralis major",
    description: "Kelompok otot dada yang lebar, terdiri atas bagian atas (clavicular) dan bagian bawah (sternal).",
    function: "Melakukan aduksi horizontal lengan, memutar lengan ke dalam, dan mendorong beban menjauh dari dada.",
    benefits: "Meningkatkan postur tubuh bagian atas, vitalitas, serta daya dorong dalam aktivitas olahraga harian.",
    difficulty: "Sedang",
    exercises: [
      {
        id: "dada-1",
        name: "Flat Bench Press",
        targetMuscle: "Pectoralis Major (Mid Chest)",
        level: "Pemula",
        sets: 4,
        reps: "8-12",
        equipment: "Barbell & Bench Flat",
        steps: [
          "Berbaring telentang di bangku datar dengan kaki menapak kuat di lantai.",
          "Pegang bar dengan jarak sedikit lebih lebar dari bahu.",
          "Angkat bar dari penyangga, posisikan sejajar tepat di atas dada tengah.",
          "Turunkan bar secara terkontrol sampai hampir menyentuh dada bagian bawah, lalu dorong kembali ke atas."
        ],
        mistakes: [
          "Memantulkan bar dari atas tulang dada (sangat berbahaya).",
          "Mengangkat pinggul dari bangku sehingga menekuk tulang belakang secara berlebihan."
        ]
      },
      {
        id: "dada-2",
        name: "Incline Dumbbell Press",
        targetMuscle: "Clavicular Head (Upper Chest)",
        level: "Menengah",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbells & Incline Bench",
        steps: [
          "Atur kemiringan bangku sebesar 30-45 derajat.",
          "Duduk tegak, bawa dumbbell ke pangkuan, lalu berbaringlah dengan menaikkan dumbbell ke atas dada.",
          "Turunkan dumbbell perlahan ke sisi samping dada atas membentuk sudut siku yang aman.",
          "Dorong dumbbell lurus ke atas hingga lengan hampir lurus sempurna."
        ],
        mistakes: [
          "Mengatur sudut bangku terlalu tinggi (>45 derajat) yang justru dominan melatih otot bahu depan.",
          "Menggeser posisi pantat ke ujung bangku bawah sehingga menyimulasikan flat press."
        ]
      }
    ]
  },
  {
    id: "bahu",
    name: "Bahu",
    englishName: "Deltoids",
    description: "Otot bulat yang membentuk persendian bahu, terbagi menjadi bagian depan (anterior), samping (lateral), dan belakang (posterior).",
    function: "Mengangkat posisi lengan ke segala arah: ke depan, ke samping, maupun memutar bahu belakang.",
    benefits: "Menciptakan ilusi tubuh berbentuk V-Taper yang gagah dan melindungi sendi bahu yang rentan dari cedera.",
    difficulty: "Sedang",
    exercises: [
      {
        id: "bahu-1",
        name: "Overhead Dumbbell Press",
        targetMuscle: "Anterior Deltoid & Lateral Deltoid",
        level: "Pemula",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbells",
        steps: [
          "Duduk tegak, pegang sepasang dumbbell setinggi telinga dengan telapak tangan menghadap ke depan.",
          "Dorong dumbbell ke atas hingga lurus di atas kepala.",
          "Pertahankan kestabilan otot inti (abdominal) agar tulang punggung tetap lurus sempurna.",
          "Turunkan kembali dumbbell perlahan sampai batas sejajar dagu atau telinga."
        ],
        mistakes: [
          "Melengkungkan punggung belakang akibat berat beban yang terlalu dipaksakan.",
          "Mengunci siku dengan keras di posisi atas yang memindahkan beban ke sendi."
        ]
      },
      {
        id: "bahu-2",
        name: "Dumbbell Lateral Raise",
        targetMuscle: "Lateral Deltoid (Bahu Samping)",
        level: "Menengah",
        sets: 4,
        reps: "12-15",
        equipment: "Dumbbells",
        steps: [
          "Berdiri tegak, pegang dumbbell di depan paha dengan siku sedikit ditekuk.",
          "Angkat lengan ke samping secara bersamaan hingga sejajar dengan bahu.",
          "Pastikan posisi kelingking sedikit lebih tinggi dibanding jempol di puncak gerakan (seperti menuang air).",
          "Kendalikan gerakan saat menurunkan beban ke samping tubuh."
        ],
        mistakes: [
          "Memakai bantuan pijakan kaki dan pinggul untuk mengayunkan badan.",
          "Mengangkat tangan terlalu tinggi jauh di atas tingkat bahu (bisa memicu jepitan tulang bahu)."
        ]
      }
    ]
  },
  {
    id: "punggung",
    name: "Punggung",
    englishName: "Latissimus dorsi & Trapezius",
    description: "Kelompok otot lebar penyusun punggung atas, sayap (lats), punggung tengah, dan punggung bawah.",
    function: "Adduksi lengan, menarik lengan ke belakang tubuh, dan menstabilkan tulang belakang.",
    benefits: "Memperbaiki postur bungkuk, mengurangi nyeri pinggang bawah, dan memperlebar penampilan sayap punggung.",
    difficulty: "Sulit",
    exercises: [
      {
        id: "punggung-1",
        name: "Lat Pulldown",
        targetMuscle: "Latissimus Dorsi (Punggung Sayap)",
        level: "Pemula",
        sets: 4,
        reps: "10-12",
        equipment: "Lat Pulldown Machine",
        steps: [
          "Duduk tegak di mesin pulldown, atur bantalan paha agar kaki terkunci kencang.",
          "Pegang bar lebar dengan pegangan menghadap ke depan.",
          "Tarik bar ke bawah ke arah dada bagian atas sambil membusungkan dada dan merapatkan bilah bahu.",
          "Kembalikan bar ke posisi atas secara perlahan sembari merasakan otot lats Anda memanjang."
        ],
        mistakes: [
          "Menarik bar ke belakang leher (bisa mencederai rotator cuff).",
          "Mengayunkan punggung terlalu ke belakang untuk menambah beban."
        ]
      },
      {
        id: "punggung-2",
        name: "One-Arm Dumbbell Row",
        targetMuscle: "Lats & Rhomboids (Punggung Tengah)",
        level: "Menengah",
        sets: 3,
        reps: "10-12",
        equipment: "Dumbbell & Flat Bench",
        steps: [
          "Letakkan lutut kanan dan tangan kanan di atas bangku datar.",
          "Pegang dumbbell dengan tangan kiri, biarkan menggantung lurus ke lantai.",
          "Tarik dumbbell ke atas menuju pinggul kiri Anda, jaga siku tetap dekat dengan tubuh.",
          "Turunkan kembali dumbbell ke posisi awal secara perlahan."
        ],
        mistakes: [
          "Menarik beban menggunakan kekuatan lengan (bicep) bukan menarik paha bahu belakang.",
          "Punggung membungkuk, tidak rata menyerupai meja."
        ]
      }
    ]
  },
  {
    id: "abs",
    name: "Abs",
    englishName: "Rectus abdominis",
    description: "Otot perut depan dan samping yang sering diidentifikasi sebagai six-pack jika kadar lemak tubuh rendah.",
    function: "Menggerakkan panggul ke dada (fleksi lumbar), menstabilkan tulang belakang, dan mentransfer tenaga antara tubuh bawah dan atas.",
    benefits: "Kunci utama keseimbangan tubuh, melindungi organ dalam perut, dan memperkuat performa angkatan core utama (Squat & Deadlift).",
    difficulty: "Mudah",
    exercises: [
      {
        id: "abs-1",
        name: "Abdominal Crunch",
        targetMuscle: "Upper Rectus Abdominis",
        level: "Pemula",
        sets: 3,
        reps: "15-20",
        equipment: "Matras Angkat Tubuh",
        steps: [
          "Berbaring telentang dengan lutut ditekuk dan kaki rata di lantai.",
          "Letakkan tangan di belakang kepala atau menyilang di dada.",
          "Angkat bahu Anda sekitar 5-10 cm dari lantai menggunakan kekuatan otot perut hangat.",
          "Hembuskan napas saat naik, lalu turunkan bahu kembali perlahan."
        ],
        mistakes: [
          "Menarik leher ke depan menggunakan kekuatan tangan (menyebabkan nyeri serviks leher).",
          "Mengangkat seluruh punggung bawah lepas dari lantai (itu sit-up, bukan crunch)."
        ]
      },
      {
        id: "abs-2",
        name: "Hanging Knee Raise",
        targetMuscle: "Lower Abs & Hip Flexors",
        level: "Menengah",
        sets: 3,
        reps: "12-15",
        equipment: "Pull-Up Bar",
        steps: [
          "Bergantung pada bar horizontal dengan pegangan overhead penuh.",
          "Jaga agar tubuh tidak berayun terlalu banyak.",
          "Tekuk lutut dan angkat kaki Anda ke atas hingga paha sejajar dengan lantai atau dada.",
          "Turunkan kaki kembali perlahan dengan kontrol otot core bawah."
        ],
        mistakes: [
          "Menggunakan momentum ayunan tubuh besar dari belakang.",
          "Kaki turun terlalu cepat tanpa kontrol penahanan."
        ]
      }
    ]
  },
  {
    id: "kaki",
    name: "Kaki",
    englishName: "Quadriceps & Hamstrings",
    description: "Kelompok otot terbesar pada tubuh manusia, mencakup paha depan (quads), paha belakang (hamstrings), bokong (glutes), dan betis (calves).",
    function: "Menekuk lutut, meluruskan lutut, melompat, berlari, dan menopang seluruh postur tubuh kita.",
    benefits: "Memicu pelepasan hormon pertumbuhan (testosteron) terbesar, mempercepat metabolisme pembakaran lemak, dan memberikan fondasi atletis yang kokoh.",
    difficulty: "Sulit",
    exercises: [
      {
        id: "kaki-1",
        name: "Barbell Back Squat",
        targetMuscle: "Quadriceps, Glutes & Hamstrings",
        level: "Lanjutan",
        sets: 4,
        reps: "8-10",
        equipment: "Barbell & Squat Rack",
        steps: [
          "Letakkan barbell di atas otot trapezius (bukan di tulang leher).",
          "Buka kaki selebar bahu dengan jari-jari kaki sedikit mengarah ke luar (15-30 derajat).",
          "Tarik napas dalam, dorong pinggul ke belakang seperti hendak duduk di kursi.",
          "Turunkan pinggul hingga paha sejajar lantai (90 derajat atau lebih rendah), lalu dorong kembali ke atas menggunakan kekuatan kaki tengah."
        ],
        mistakes: [
          "Lutut condong tertekuk ke dalam (valgus collapse) saat mendorong beban naik.",
          "Tumit terangkat lepas dari lantai selama posisi jongkok terbawah."
        ]
      },
      {
        id: "kaki-2",
        name: "Dumbbell Romanian Deadlift",
        targetMuscle: "Hamstrings & Glutes",
        level: "Menengah",
        sets: 3,
        reps: "10-12",
        equipment: "Sepasang Dumbbell",
        steps: [
          "Berdiri tegak memegang sepasang dumbbell di depan paha.",
          "Tekuk lutut Anda sangat sedikit (soft knees).",
          "Dorong pinggul Anda sejauh mungkin ke belakang, biarkan dumbbell meluncur ke bawah menelusuri kaki depan.",
          "Turunkan hingga merasakan tarikan kencang di paha belakang, lalu dorong pinggul maju ke awal."
        ],
        mistakes: [
          "Punggung membungkuk parah (bisa memicu saraf kejepit di lumbal).",
          "Menurunkan dumbbell terlalu jauh sampai menyentuh lantai tanpa mendorong pinggul ke belakang."
        ]
      }
    ]
  }
];

export const NUTRITION_DATA: NutritionMeal[] = [
  // Bulking
  {
    name: "Dada Ayam Panggang & Nasi Putih",
    category: "Bulking",
    protein: "31g",
    calories: 450,
    benefits: "Menyediakan protein tanpa lemak tinggi untuk sintesis protein otot serta karbohidrat cepat untuk memulihkan cadangan glikogen pasca latihan keras."
  },
  {
    name: "Telur Rebus Utuh & Roti Gandum",
    category: "Bulking",
    protein: "18g",
    calories: 380,
    benefits: "Lemak sehat dari kuning telur membantu produksi hormon testosteron, sementara putih telur dan roti gandum mendukung pemenuhan kalori harian."
  },
  {
    name: "Oatmeal Pisang & Madu",
    category: "Bulking",
    protein: "12g",
    calories: 420,
    benefits: "Padat energi kompleks, kaya serat lambat cerna, mengandung potasium pisang untuk mencegah kram otot selama sesi angkatan besi."
  },
  {
    name: "Susu Whey Protein & Selai Kacang",
    category: "Bulking",
    protein: "35g",
    calories: 490,
    benefits: "Campuran protein cepat serap tinggi bersama lemak nabati padat kalori dari selai kacang murni guna mempermudah surplus kalori harian."
  },

  // Cutting
  {
    name: "Fillet Ikan Dory Kukus & Brokoli",
    category: "Cutting",
    protein: "26g",
    calories: 220,
    benefits: "Sangat rendah kalori, kaya akan asam omega-3 untuk melawan inflamasi sendi, dan brokoli memberikan serat tinggi penahan rasa lapar."
  },
  {
    name: "Tumis Dada Ayam Sayuran Tanpa Minyak",
    category: "Cutting",
    protein: "30g",
    calories: 280,
    benefits: "Sumber protein esensial murni dengan kalori minimalis, dipadukan capsicum/paprika yang membantu menstimulasi metabolisme lemak."
  },
  {
    name: "Salad Buah Berries & Greek Yogurt",
    category: "Cutting",
    protein: "15g",
    calories: 190,
    benefits: "Antioksidan tinggi menangkal stres oksidatif latihan, dan probiotik greek yogurt mendukung pencernaan makanan yang bersih."
  },
  {
    name: "Putih Telur Orak Arik & Bayam Kukus",
    category: "Cutting",
    protein: "24g",
    calories: 150,
    benefits: "Hampir nihil lemak dan karbohidrat, volume serat bayam sangat mencukupi lambung agar kenyang lebih lama di periode defisit."
  },

  // Muscle Gain
  {
    name: "Daging Sapi Sirloin Tanpa Lemak & Kentang Rebus",
    category: "Muscle Gain",
    protein: "34g",
    calories: 390,
    benefits: "Mengandung kreatin alami serta zat besi hewani struktural guna memaksimalkan kepadatan ukuran serabut otot baru."
  },
  {
    name: "Ikan Salmon Panggang & Quinoa",
    category: "Muscle Gain",
    protein: "28g",
    calories: 360,
    benefits: "Kelebihan asam lemak EPA/DHA menjaga retensi nitrogen otot tetap positif demi regenerasi jaringan mikroskopis otot yang robek."
  },
  {
    name: "Tahu & Tempe Bacem Kukus Madu",
    category: "Muscle Gain",
    protein: "16g",
    calories: 260,
    benefits: "Protein nabati terbaik dengan kandungan fitoestrogen aman yang menyeimbangkan rasio nutrisi harian non-kolesterol."
  }
];

export const DB_DOCUMENTATION = {
  schemaDescription: "Desain Database Relasional MySQL untuk Platform MuscleGuide AI yang Mendukung Sistem Manajemen Pengguna, Rekomendasi Program Latihan Personal, Pelacakan Progres Fisik, serta Edukasi Nutrisi.",
  tables: [
    {
      name: "users",
      description: "Menyimpan data akun kredensial pengguna, profil fisik saat ini, tingkat keahlian fitness, serta tujuan akhir mereka.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "name", type: "VARCHAR(255) - Nama Lengkap" },
        { name: "email", type: "VARCHAR(255) (UNIQUE) - Email" },
        { name: "password", type: "VARCHAR(255) - Hash Sandi" },
        { name: "age", type: "INT - Umur Pengguna" },
        { name: "height", type: "DECIMAL(5,2) - Tinggi Badan (cm)" },
        { name: "weight", type: "DECIMAL(5,2) - Berat Badan (kg)" },
        { name: "gender", type: "ENUM('Laki-laki', 'Perempuan')" },
        { name: "experience_level", type: "ENUM('Pemula', 'Menengah', 'Lanjutan')" },
        { name: "fitness_goal", type: "ENUM('Membentuk Otot', 'Bulking', 'Cutting', 'Meningkatkan Kekuatan')" },
        { name: "created_at", type: "TIMESTAMP" },
        { name: "updated_at", type: "TIMESTAMP" }
      ]
    },
    {
      name: "muscles",
      description: "Menyimpan daftar kategori anatomi otot utama manusia.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "name", type: "VARCHAR(100) - Nama Otot (e.g. Bicep, Dada)" },
        { name: "english_name", type: "VARCHAR(150) - Nama Medis Inggris" },
        { name: "description", type: "TEXT - Deskripsi Otot" },
        { name: "function", type: "TEXT - Fungsi Anatomi" },
        { name: "benefits", type: "TEXT - Manfaat Melatih" },
        { name: "difficulty_level", type: "ENUM('Mudah', 'Sedang', 'Sulit')" },
        { name: "created_at", type: "TIMESTAMP" }
      ]
    },
    {
      name: "exercises",
      description: "Menyimpan basis data jenis latihan, target otot, level keahlian, set, repetisi, serta takaran alat.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "muscle_id", type: "BIGINT UNSIGNED (FK -> muscles.id) - Kategori Otot Utama" },
        { name: "name", type: "VARCHAR(255) - Nama Gerakan Latihan" },
        { name: "level", type: "ENUM('Pemula', 'Menengah', 'Lanjutan')" },
        { name: "sets", type: "INT - Jumlah Set Standar" },
        { name: "reps", type: "VARCHAR(50) - Repetisi (e.g. '10-12')" },
        { name: "equipment", type: "VARCHAR(100) - Alat yang Dibutuhkan" },
        { name: "steps", type: "JSON - Array berisi Langkah Cara Latihan" },
        { name: "common_mistakes", type: "JSON - Array berisi Kesalahan Fatal" },
        { name: "created_at", type: "TIMESTAMP" }
      ]
    },
    {
      name: "workout_programs",
      description: "Menyimpan output auto-recommendation program mingguan yang digenerate oleh AI.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "user_id", type: "BIGINT UNSIGNED (FK -> users.id)" },
        { name: "schedule_json", type: "JSON - Pemetaan hari ke kelompok latihan (e.g., {'Senin':'Dada+Tricep', ...})" },
        { name: "notes", type: "TEXT - Catatan Khusus dari AI Trainer" },
        { name: "created_at", type: "TIMESTAMP" }
      ]
    },
    {
      name: "progress_logs",
      description: "Menyimpan data entri timbangan harian dan lingkar ukuran tubuh pengguna guna divisualisasikan dalam grafik perkembangan.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "user_id", type: "BIGINT UNSIGNED (FK -> users.id)" },
        { name: "log_date", type: "DATE - Tanggal Pengukuran" },
        { name: "weight", type: "DECIMAL(5,2) - Berat Badan Aktual (kg)" },
        { name: "arm_circumference", type: "DECIMAL(4,2) - Lingkar Lengan (cm)" },
        { name: "chest_circumference", type: "DECIMAL(5,2) - Lingkar Dada (cm)" },
        { name: "target_weight", type: "DECIMAL(5,2) - Target Berat Badan (kg)" },
        { name: "created_at", type: "TIMESTAMP" }
      ]
    },
    {
      name: "nutrition_items",
      description: "Koleksi panduan hidangan makanan sehat berprotein tinggi penunjang program fungsional otot.",
      columns: [
        { name: "id", type: "BIGINT UNSIGNED (PK, AutoIncrement)" },
        { name: "name", type: "VARCHAR(255) - Nama Hidangan" },
        { name: "category", type: "ENUM('Bulking', 'Cutting', 'Muscle Gain')" },
        { name: "protein", type: "VARCHAR(50) - Kandungan Protein (e.g. 31g)" },
        { name: "calories", type: "INT - Jumlah Energi Kalori" },
        { name: "benefits", type: "TEXT - Manfaat Utama Hidangan" }
      ]
    }
  ],
  laravelMigrations: [
    {
      filename: "2026_05_24_000001_create_users_table.php",
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->integer('age')->nullable();
            $table->decimal('height', 5, 2)->nullable();
            $table->decimal('weight', 5, 2)->nullable();
            $table->enum('gender', ['Laki-laki', 'Perempuan'])->default('Laki-laki');
            $table->enum('experience_level', ['Pemula', 'Menengah', 'Lanjutan'])->default('Pemula');
            $table->enum('fitness_goal', ['Membentuk Otot', 'Bulking', 'Cutting', 'Meningkatkan Kekuatan'])->default('Membentuk Otot');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};`
    },
    {
      filename: "2026_05_24_000002_create_muscles_table.php",
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('muscles', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('english_name', 150);
            $table->text('description');
            $table->text('function');
            $table->text('benefits');
            $table->enum('difficulty_level', ['Mudah', 'Sedang', 'Sulit']);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('muscles');
    }
};`
    },
    {
      filename: "2026_05_24_000003_create_exercises_table.php",
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exercises', function (Blueprint $table) {
            $table->id();
            $table->foreignId('muscle_id')->constrained('muscles')->onDelete('cascade');
            $table->string('name');
            $table->enum('level', ['Pemula', 'Menengah', 'Lanjutan']);
            $table->integer('sets')->default(3);
            $table->string('reps', 50);
            $table->string('equipment', 100);
            $table->json('steps'); // List cara latihan
            $table->json('common_mistakes'); // List kesalahan fatal
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exercises');
    }
};`
    },
    {
      filename: "2026_05_24_000004_create_progress_logs_table.php",
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('progress_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->date('log_date');
            $table->decimal('weight', 5, 2);
            $table->decimal('arm_circumference', 4, 2);
            $table->decimal('chest_circumference', 5, 2);
            $table->decimal('target_weight', 5, 2);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('progress_logs');
    }
};`
    }
  ]
};
