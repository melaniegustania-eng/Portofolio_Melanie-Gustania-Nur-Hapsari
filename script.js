document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const tabLinks = document.querySelectorAll(".tab-link");
    const navTriggers = document.querySelectorAll(".nav-trigger");
    const tabSections = document.querySelectorAll(".tab-section");

    // =========================================================
    // KAMUS BAHASA (INDONESIA & ENGLISH)
    // =========================================================
    let currentLang = localStorage.getItem("portfolio_lang") || "id";

    const translations = {
        id: {
            page_title: "Portofolio | Melanie Gustania Nur Hapsari",
            nav_logo: "Portofolio",
            nav_home: "Beranda",
            nav_about: "Tentang Saya",
            nav_edu: "Pendidikan & Skill",
            nav_exp: "Pengalaman",
            nav_proj: "Proyek",
            nav_cert: "Sertifikat",
            nav_contact: "Kontak",

            hero_badge: "Halo, Selamat Datang!",
            hero_im: "Saya",
            hero_role: "Mahasiswa Informatika",
            hero_desc: "Mahasiswa Informatika di Universitas Teknologi Digital Indonesia (UTDI) yang bersemangat terhadap teknologi, pembelajaran berkelanjutan, serta pengembangan web dan desain antarmuka.",
            btn_view_projects: "Lihat Proyek",
            btn_view_cv: "Lihat CV",
            btn_contact_me: "Hubungi Saya",

            about_title: "Tentang Saya",
            about_subtitle: "Mengenal lebih dekat latar belakang, kepribadian, dan tujuan saya",
            about_p1: "Mahasiswa semester 5 Program Studi <strong>Informatika</strong> di <strong>Universitas Teknologi Digital Indonesia (UTDI)</strong> dengan ketertarikan pada bidang teknologi, khususnya <strong>Web Development</strong> dan <strong>UI/UX Design</strong>. Memiliki pengalaman mengembangkan proyek website, merancang antarmuka aplikasi menggunakan Figma, serta kemampuan dasar HTML, CSS, dan JavaScript. Terbiasa menggunakan tools pendukung seperti Canva, Microsoft Office, CapCut, dan Alight Motion.",
            about_p2: "Aktif dalam organisasi <strong>HIMAFORKA (Himpunan Mahasiswa Informatika)</strong> sebagai anggota Divisi Jaringan serta menjabat sebagai <strong>Wakil Bendahara Thras One</strong>, organisasi muda-mudi Desa Sonopakis Lor RT 01. Memiliki pengalaman dalam kepanitiaan, kegiatan sosial dan kemanusiaan, serta pelestarian lingkungan.",
            about_p3: "Berbagai pengalaman tersebut membentuk kemampuan komunikasi, kerja sama tim, kepemimpinan, manajemen waktu, dan tanggung jawab. Dikenal sebagai pribadi yang disiplin, kreatif, mudah beradaptasi, serta memiliki semangat belajar tinggi. Memiliki motivasi untuk terus mengembangkan keterampilan, memperoleh pengalaman profesional, dan memberikan kontribusi melalui kesempatan <strong>magang</strong>.",
            info_name_label: "Nama Lengkap",
            info_loc_label: "Domisili",
            info_email_label: "Email",
            info_status_label: "Status",
            info_status_val: "Mahasiswa Aktif (S1 Informatika)",

            edu_title: "Pendidikan & Keahlian",
            edu_subtitle: "Riwayat akademis serta kompetensi teknis dan desain",
            edu_box_title: "Pendidikan",
            edu1_year: "2024 – Sekarang",
            edu1_degree: "S1 Informatika (Bachelor of Informatics)",
            edu1_desc: "Sedang menempuh gelar Sarjana Teknik Informatika, dengan fokus pada pemrograman, sistem basis data, pengembangan web, dan rekayasa perangkat lunak.",
            edu2_degree: "Teknik Komputer dan Jaringan (TKJ)",
            edu2_desc: "Menyelesaikan pendidikan kejuruan di bidang Teknik Komputer dan Jaringan, berfokus pada jaringan komputer, instalasi perangkat keras, sistem operasi, dan pemeliharaan jaringan.",
            skill_box_title: "Keahlian (Skills)",
            skill_tech_title: "Technical & Design Skills",
            soft_1: "Komunikasi",
            soft_2: "Kerja Sama Tim",
            soft_3: "Kepemimpinan",
            soft_4: "Manajemen Waktu",
            soft_5: "Adaptabilitas",
            soft_6: "Pemecahan Masalah",
            soft_7: "Kreativitas",
            soft_8: "Cepat Belajar",

            exp_title: "Pengalaman Kepanitiaan & Kegiatan",
            exp_subtitle: "Keterlibatan aktif dalam kepanitiaan acara serta kegiatan kampus maupun lingkungan",
            exp1_title: "Peserta Latihan Kader XX",
            exp2_title: "Panitia Kuliah Umum",
            exp3_title: "Penggalangan Dana Bencana Sumatra",
            exp4_title: "Kegiatan Lingkungan & Konservasi Pantai Trisik",
            exp5_title: "Panitia Pelaksana Latihan Kader XXI",
            exp6_title: "Divisi Jaringan (Networking Division)",
            exp7_title: "Panitia Maroonday 2026",
            exp8_time: "2022 – Sekarang",
            exp8_title: "Wakil Bendahara Muda-Mudi Trash One",

            proj_title: "Proyek Keterampilan",
            proj_subtitle: "Penerapan keterampilan pengembangan web dan perancangan UI/UX dalam proyek maupun kompetisi",
            proj1_title: "Implementasi Metode Newton-Raphson Berbasis Web",
            proj1_sub: "Projek Akademik • Mata Kuliah Metode Numerik",
            proj1_desc: "Mengembangkan aplikasi berbasis web untuk mengotomatisasi perhitungan pencarian akar persamaan non-linear menggunakan metode Newton-Raphson, lengkap dengan tabel iterasi dan grafik visualisasi konvergensi.",
            proj2_title: "UI/UX Designer – Aplikasi KantinKu",
            proj2_sub: "Projek Akademik • Mata Kuliah IMK",
            proj2_desc: "Merancang desain antarmuka dan pengalaman pengguna (UI/UX) aplikasi pemesanan makanan kantin kampus bernama KantinKu untuk mempermudah mahasiswa memesan makanan tanpa harus mengantre lama.",
            proj3_desc: "Merancang desain aplikasi mobile NutriLacta sebagai pendamping ibu dalam menyusui dan memantau perkembangan gizi bayi.",
            proj4_sub: "Projek Akademik • Mata Kuliah Pemrograman Sisi Back End",
            proj4_desc: "Mengembangkan website kuliner dengan fitur penelusuran menu makanan nusantara, pemesanan online, serta manajemen admin yang terstruktur.",

            cert_title: "Sertifikat",
            cert_subtitle: "Sertifikat kepanitiaan, seminar, dan lomba yang pernah saya ikuti",
            cert1_tag: "Kepanitiaan",
            cert1_title: "Sertifikat Kepanitiaan HIMAFORKA",
            cert1_desc: "Aktif berkontribusi sebagai pengurus harian dan panitia HIMAFORKA UTDI dalam berbagai kegiatan organisasi, kepemimpinan, serta kegiatan sosial dan pengabdian masyarakat, termasuk Latihan Kader, Kuliah Umum, penggalangan dana bersama Asar Humanity, dan Konservasi Pantai Trisik di Kulon Progo.",
            cert2_tag: "Seminar & Webinar",
            cert2_title: "Sertifikat Seminar dan Webinar",
            cert2_year: "2024 – Sekarang",
            cert2_desc: "Kumpulan sertifikat partisipasi dalam berbagai seminar dan webinar yang berfokus pada pengembangan wawasan, peningkatan kompetensi, serta pengetahuan di bidang teknologi dan pengembangan diri.",
            cert3_tag: "Lomba",
            cert3_title: "Sertifikat Kompetensi & Lomba",
            cert3_desc: "Berpartisipasi dalam kompetisi UI/UX Design dengan merancang prototipe aplikasi NutriLacta sebagai solusi digital untuk membantu ibu dalam menyusui, pemantauan pertumbuhan bayi, dan panduan pemberian MPASI.",
            cert4_tag: "Orientasi Kampus",
            cert4_title: "Sertifikat PESONA UTDI 2024",
            cert4_grade: "Predikat Baik Sekali",
            cert4_desc: "Mengikuti dan menyelesaikan rangkaian program orientasi mahasiswa baru (PESONA UTDI) sebagai kegiatan wajib institusi untuk pengenalan lingkungan akademik, tata kelola kampus, serta pembentukan karakter dan kedisiplinan mahasiswa dengan predikat kelulusan <strong>Baik Sekali</strong>.",

            contact_title: "Hubungi Saya",
            contact_sub: "Mari Terhubung",
            contact_desc: "Jangan ragu untuk menghubungi saya melalui formulir di samping atau melalui informasi kontak berikut:",
            form_name: "Nama Lengkap",
            form_name_ph: "Masukkan nama Anda",
            form_email: "Alamat Email",
            form_email_ph: "nama@email.com",
            form_msg: "Pesan",
            form_msg_ph: "Tulis pesan Anda untuk Melanie...",
            form_send: "Kirim Pesan",

            footer_text: "© 2026 Portofolio Melanie Gustania Nur Hapsari",
            btn_view_detail: "Lihat Detail",
            btn_view_web: "Lihat Website",
            btn_view_report: "Lihat Laporan",
            btn_figma: "Prototipe Figma",
            btn_view_cert: "Lihat Sertifikat",
            modal_open_tab: "Buka di Tab Baru",
            modal_empty: "Tidak ada lampiran gambar untuk ditampilkan.",
            slider_of: "dari",
            doc_label: "Dokumentasi"
        },
        en: {
            page_title: "Portfolio | Melanie Gustania Nur Hapsari",
            nav_logo: "Portfolio",
            nav_home: "Home",
            nav_about: "About Me",
            nav_edu: "Education & Skills",
            nav_exp: "Experience",
            nav_proj: "Projects",
            nav_cert: "Certificates",
            nav_contact: "Contact",

            hero_badge: "Hello, Welcome!",
            hero_im: "I'm",
            hero_role: "Informatics Student",
            hero_desc: "An Informatics student at Universitas Teknologi Digital Indonesia (UTDI) passionate about technology, continuous learning, web development, and user interface design.",
            btn_view_projects: "View Projects",
            btn_view_cv: "View CV",
            btn_contact_me: "Contact Me",

            about_title: "About Me",
            about_subtitle: "Get to know my background, personality, and career goals",
            about_p1: "A 5th-semester <strong>Informatics</strong> student at <strong>Universitas Teknologi Digital Indonesia (UTDI)</strong> with a strong interest in technology, particularly <strong>Web Development</strong> and <strong>UI/UX Design</strong>. Experienced in building web projects, designing application interfaces using Figma, and proficient in basic HTML, CSS, and JavaScript. Familiar with supporting tools such as Canva, Microsoft Office, CapCut, and Alight Motion.",
            about_p2: "Actively involved in <strong>HIMAFORKA (Informatics Student Association)</strong> as a member of the Networking Division and serving as <strong>Vice Treasurer of Thras One</strong>, a youth organization in Sonopakis Lor Village RT 01. Experienced in event committees, social and humanitarian initiatives, as well as environmental conservation.",
            about_p3: "These experiences have shaped strong communication, teamwork, leadership, time management, and accountability skills. Known as a disciplined, creative, adaptable individual with a high eagerness to learn. Motivated to continuously grow my skills, gain professional experience, and contribute through <strong>internship</strong> opportunities.",
            info_name_label: "Full Name",
            info_loc_label: "Location",
            info_email_label: "Email",
            info_status_label: "Status",
            info_status_val: "Active Student (B.Sc. in Informatics)",

            edu_title: "Education & Skills",
            edu_subtitle: "Academic background along with technical and design competencies",
            edu_box_title: "Education",
            edu1_year: "2024 – Present",
            edu1_degree: "Bachelor of Informatics (S1 Informatika)",
            edu1_desc: "Currently pursuing a Bachelor's degree in Informatics, focusing on programming, database systems, web development, and software engineering.",
            edu2_degree: "Computer and Network Engineering (TKJ)",
            edu2_desc: "Completed vocational high school education in Computer and Network Engineering, focusing on computer networking, hardware installation, operating systems, and network maintenance.",
            skill_box_title: "Skills",
            skill_tech_title: "Technical & Design Skills",
            soft_1: "Communication",
            soft_2: "Teamwork",
            soft_3: "Leadership",
            soft_4: "Time Management",
            soft_5: "Adaptability",
            soft_6: "Problem Solving",
            soft_7: "Creativity",
            soft_8: "Fast Learner",

            exp_title: "Committee & Organizational Experience",
            exp_subtitle: "Active participation in campus committees, community service, and youth organizations",
            exp1_title: "Participant of Latihan Kader XX",
            exp2_title: "Public Lecture Committee",
            exp3_title: "Sumatra Disaster Fundraising Action",
            exp4_title: "Environmental & Conservation Action at Trisik Beach",
            exp5_title: "Organizing Committee of Latihan Kader XXI",
            exp6_title: "Networking Division Member",
            exp7_title: "Maroonday 2026 Committee",
            exp8_time: "2022 – Present",
            exp8_title: "Vice Treasurer of Trash One Youth Organization",

            proj_title: "Skill Projects",
            proj_subtitle: "Application of web development and UI/UX design skills in academic projects and competitions",
            proj1_title: "Web-Based Newton-Raphson Method Implementation",
            proj1_sub: "Academic Project • Numerical Methods Course",
            proj1_desc: "Developed a web-based application to automate non-linear equation root-finding calculations using the Newton-Raphson method, complete with an iteration table and convergence visualization chart.",
            proj2_title: "UI/UX Designer – KantinKu App",
            proj2_sub: "Academic Project • Human-Computer Interaction Course",
            proj2_desc: "Designed the user interface and user experience (UI/UX) for a campus canteen food-ordering app called KantinKu to help students order meals easily without long queues.",
            proj3_desc: "Designed the NutriLacta mobile application to assist mothers in breastfeeding and monitoring their baby's nutritional growth.",
            proj4_sub: "Academic Project • Back-End Programming Course",
            proj4_desc: "Developed a culinary website featuring Indonesian traditional menu browsing, online ordering, and structured admin management.",

            cert_title: "Certificates",
            cert_subtitle: "Certificates from committees, seminars, webinars, and competitions I have participated in",
            cert1_tag: "Committee",
            cert1_title: "HIMAFORKA Committee Certificates",
            cert1_desc: "Actively contributed as an executive member and committee of HIMAFORKA UTDI in various organizational, leadership, and community service activities, including Leadership Training, Public Lectures, fundraising with Asar Humanity, and Trisik Beach Conservation in Kulon Progo.",
            cert2_tag: "Seminars & Webinars",
            cert2_title: "Seminar & Webinar Certificates",
            cert2_year: "2024 – Present",
            cert2_desc: "A collection of participation certificates from various seminars and webinars focused on broadening insights, improving competencies, and advancing knowledge in technology and self-development.",
            cert3_tag: "Competition",
            cert3_title: "Competency & Competition Certificates",
            cert3_desc: "Participated in a UI/UX Design competition by creating the NutriLacta app prototype as a digital solution to assist mothers with breastfeeding, baby growth tracking, and complementary feeding (MPASI) guides.",
            cert4_tag: "Campus Orientation",
            cert4_title: "PESONA UTDI 2024 Certificate",
            cert4_grade: "Excellent Predicate",
            cert4_desc: "Attended and completed the new student orientation program (PESONA UTDI) as a mandatory institutional program for introducing academic culture, campus governance, and character building, graduating with an <strong>Excellent (Baik Sekali)</strong> predicate.",

            contact_title: "Contact Me",
            contact_sub: "Let's Connect",
            contact_desc: "Feel free to reach out to me via the form beside or through the following contact details:",
            form_name: "Full Name",
            form_name_ph: "Enter your name",
            form_email: "Email Address",
            form_email_ph: "name@email.com",
            form_msg: "Message",
            form_msg_ph: "Write your message for Melanie...",
            form_send: "Send Message",

            footer_text: "© 2026 Portfolio of Melanie Gustania Nur Hapsari",
            btn_view_detail: "View Details",
            btn_view_web: "Visit Website",
            btn_view_report: "View Report",
            btn_figma: "Figma Prototype",
            btn_view_cert: "View Certificates",
            modal_open_tab: "Open in New Tab",
            modal_empty: "No image attachment available to display.",
            slider_of: "of",
            doc_label: "Documentation"
        }
    };

    const modalTranslations = {
        cvPreviewBtn: {
            id: {
                title: "Curriculum Vitae | Melanie Gustania Nur Hapsari",
                desc: "Geser ke kiri atau kanan untuk melihat halaman CV, atau klik tombol di bawah untuk membuka/mengunduh versi penuh.",
                captions: "Curriculum Vitae - Halaman 1, Curriculum Vitae - Halaman 2",
                linkText: "Buka / Unduh CV"
            },
            en: {
                title: "Curriculum Vitae | Melanie Gustania Nur Hapsari",
                desc: "Swipe or click arrows to browse CV pages, or click the button below to open/download the full PDF version.",
                captions: "Curriculum Vitae - Page 1, Curriculum Vitae - Page 2",
                linkText: "Open / Download CV"
            }
        },
        exp1Trigger: {
            id: {
                title: "Peserta Latihan Kader XX • HIMAFORKA UTDI (9–10 November 2024)",
                desc: "Berpartisipasi aktif dalam kegiatan pengkaderan mahasiswa bertema 'Diversity to Unity, Unity to Family' di Yogyakarta. | Fokus Kegiatan: Pelatihan dasar kepemimpinan, manajemen organisasi mahasiswa, dan komunikasi efektif. | Tujuan: Membangun karakter kepemimpinan serta menumbuhkan solidaritas dan kerja sama antaranggota himpunan."
            },
            en: {
                title: "Participant of Latihan Kader XX • HIMAFORKA UTDI (November 9–10, 2024)",
                desc: "Actively participated in the student leadership training themed 'Diversity to Unity, Unity to Family' in Yogyakarta. | Activity Focus: Basic leadership training, student organization management, and effective communication. | Objective: Building leadership character and fostering solidarity and teamwork among association members."
            }
        },
        exp2Trigger: {
            id: {
                title: "Panitia Kuliah Umum • HIMAFORKA UTDI (2025)",
                desc: "Berpartisipasi aktif sebagai panitia pelaksana kegiatan Kuliah Umum HIMAFORKA UTDI. | Peran & Tugas: Mengoordinasikan persiapan logistik acara, mengatur alur registrasi, serta mendampingi peserta selama acara berlangsung. | Tujuan: Memastikan seluruh rangkaian kuliah umum berjalan tertib, kondusif, dan memberikan wawasan teknologi bagi mahasiswa."
            },
            en: {
                title: "Public Lecture Committee • HIMAFORKA UTDI (2025)",
                desc: "Actively served as an organizing committee member for the HIMAFORKA UTDI Public Lecture. | Role & Duties: Coordinated event logistics, managed participant registration flow, and assisted attendees throughout the event. | Objective: Ensuring the public lecture ran smoothly, conducively, and delivered valuable tech insights to students."
            }
        },
        exp3Trigger: {
            id: {
                title: "Aksi Penggalangan Dana Bencana Sumatra • HIMAFORKA UTDI × Asar Humanity (7 Desember 2025)",
                desc: "Berpartisipasi aktif dalam kolaborasi aksi kemanusiaan bersama lembaga Asar Humanity. | Peran & Tugas: Melakukan kampanye donasi dan penggalangan dana secara langsung di lapangan untuk membantu korban musibah banjir dan tanah longsor di wilayah Sumatra (Aceh, Sumatra Utara, dan Sumatra Barat). | Tujuan: Meringankan beban masyarakat terdampak, menyalurkan bantuan darurat secara tepat sasaran, serta menumbuhkan kepedulian sosial mahasiswa."
            },
            en: {
                title: "Sumatra Disaster Fundraising Action • HIMAFORKA UTDI × Asar Humanity (December 7, 2025)",
                desc: "Actively participated in a humanitarian collaboration with Asar Humanity. | Role & Duties: Conducted donation campaigns and on-field fundraising to assist victims of floods and landslides in Sumatra (Aceh, North Sumatra, and West Sumatra). | Objective: Relieving the burden of affected communities, distributing emergency aid accurately, and fostering student social empathy."
            }
        },
        exp4Trigger: {
            id: {
                title: "Konservasi Lingkungan Pantai Trisik • Kulon Progo (26 Oktober 2025)",
                desc: "Berpartisipasi aktif bersama Pemuda Desa setempat dalam aksi pelestarian pesisir di Pantai Trisik, Kulon Progo, Yogyakarta. | Rangkaian Kegiatan: Aksi bersih-bersih sampah pantai, penanaman bibit mangrove, serta pelepasan tukik/penyu ke habitat laut. | Tujuan: Menjaga kelestarian ekosistem pantai, mencegah abrasi, dan mendukung konservasi satwa laut yang dilindungi."
            },
            en: {
                title: "Environmental Conservation at Trisik Beach • Kulon Progo (October 26, 2025)",
                desc: "Actively collaborated with local village youth in coastal preservation efforts at Trisik Beach, Kulon Progo, Yogyakarta. | Activities: Beach clean-up drive, mangrove seedling planting, and releasing sea turtle hatchlings into their marine habitat. | Objective: Preserving coastal ecosystems, preventing abrasion, and supporting the conservation of protected marine wildlife."
            }
        },
        exp5Trigger: {
            id: {
                title: "Panitia Pelaksana Latihan Kader XXI • Ploso Kuning (29–30 November 2025)",
                desc: "Berpartisipasi aktif sebagai panitia pelaksana kegiatan pengkaderan di Ploso Kuning. | Peran & Tugas: Mengawal jalannya rangkaian acara, menjaga kedisiplinan peserta, serta berkoordinasi lintas divisi selama kegiatan berlangsung. | Tujuan: Membentuk karakter kepemimpinan, tanggung jawab, dan kesiapan berorganisasi bagi generasi baru mahasiswa Informatika."
            },
            en: {
                title: "Organizing Committee of Latihan Kader XXI • Ploso Kuning (November 29–30, 2025)",
                desc: "Actively served as an organizing committee member for the leadership camp in Ploso Kuning. | Role & Duties: Supervised event schedules, maintained participant discipline, and coordinated across divisions throughout the program. | Objective: Shaping leadership character, accountability, and organizational readiness for incoming Informatics students."
            }
        },
        exp6Trigger: {
            id: {
                title: "Anggota Divisi Jaringan • HIMAFORKA UTDI (2025–2026)",
                desc: "Berpartisipasi aktif sebagai pengurus Divisi Jaringan di HIMAFORKA UTDI. | Peran & Tugas: Menjadi penghubung (liaison) antara himpunan dengan mitra eksternal, menjalin komunikasi serta koordinasi kerja sama dengan lembaga kemanusiaan Asar Humanity dan Pemuda Desa Pantai Trisik (Kulon Progo), serta organisasi mahasiswa lainnya. | Tujuan: Memperluas jejaring kemitraan eksternal, membangun kolaborasi lintas komunitas, dan memastikan program kerja sosial maupun lingkungan himpunan berjalan lancar."
            },
            en: {
                title: "Networking Division Member • HIMAFORKA UTDI (2025–2026)",
                desc: "Actively served as an executive member of the Networking Division at HIMAFORKA UTDI. | Role & Duties: Acted as a liaison between the association and external partners, coordinating collaborations with Asar Humanity, Trisik Beach Youth (Kulon Progo), and other student organizations. | Objective: Expanding external partnership networks, building cross-community collaborations, and ensuring smooth execution of social and environmental programs."
            }
        },
        exp7Trigger: {
            id: {
                title: "Panitia Maroonday 2026 • HIMAFORKA UTDI (27 Juni 2026)",
                desc: "Berpartisipasi aktif sebagai panitia dalam penyelenggaraan webinar nasional bertema 'Peran AI, Cyber Security, dan Peluang Karir di Era Digital'. | Peran & Tugas: Mendukung koordinasi teknis acara, pengelolaan peserta, serta kelancaran sesi pemaparan materi. | Tujuan: Membekali peserta dengan pemahaman tren teknologi terkini serta kesiapan menghadapi peluang karier di industri digital."
            },
            en: {
                title: "Maroonday 2026 Committee • HIMAFORKA UTDI (June 27, 2026)",
                desc: "Actively served on the organizing committee for the national webinar themed 'The Role of AI, Cyber Security, and Career Opportunities in the Digital Era'. | Role & Duties: Supported technical event coordination, participant management, and smooth speaker sessions. | Objective: Equipping participants with insights into current tech trends and readiness for career opportunities in the digital industry."
            }
        },
        exp8Trigger: {
            id: {
                title: "Wakil Bendahara Muda-Mudi Trash One • Desa SonoPakis Lor RT 01 (2022 – Sekarang)",
                desc: "Berpartisipasi aktif sejak tahun 2022 dan dipercaya menjabat sebagai Wakil Bendahara di organisasi kepemudaan Muda-Mudi Trash One, Desa SonoPakis Lor RT 01. | Peran & Tugas: Membantu pengelolaan kas organisasi, melakukan pencatatan pemasukan dan pengeluaran dana kegiatan secara transparan, serta ikut merencanakan dan melaksanakan berbagai program sosial, kemasyarakatan, hingga peringatan hari besar lingkungan. | Tujuan: Menjaga akuntabilitas keuangan organisasi, mempererat solidaritas antar-pemuda dusun, serta mendorong kontribusi aktif generasi muda dalam membangun lingkungan RT 01 yang rukun dan produktif."
            },
            en: {
                title: "Vice Treasurer of Trash One Youth Organization • Sonopakis Lor RT 01 (2022 – Present)",
                desc: "Actively involved since 2022 and entrusted as Vice Treasurer of the Trash One youth organization in Sonopakis Lor RT 01. | Role & Duties: Assisted in managing organizational funds, transparently recording income and expenses for events, and planning community, social, and local holiday programs. | Objective: Maintaining financial accountability, strengthening youth solidarity, and encouraging active youth contributions to build a harmonious and productive neighborhood."
            }
        },
        proj1Trigger: {
            id: {
                title: "Implementasi Metode Newton-Raphson Berbasis Web • Mata Kuliah Metode Numerik (2026)",
                desc: "Proyek Mata Kuliah Metode Numerik yang berfokus pada implementasi algoritma komputasi ke dalam aplikasi web interaktif. | Masalah yang Dipecahkan: Mengatasi kerumitan dan risiko kesalahan hitung saat menyelesaikan iterasi akar persamaan non-linear secara manual. | Peran & Kontribusi: Berperan aktif bersama tim dalam merancang antarmuka web, mengimplementasikan logika perhitungan iterasi metode Newton-Raphson, serta melakukan pengujian akurasi sistem. | Teknologi: HTML, CSS, JavaScript, dan Chart.js. | Hasil & Pembelajaran: Menghasilkan aplikasi yang mampu menghitung akar persamaan secara otomatis, menampilkan rincian langkah pada tabel iterasi, serta memvisualisasikan perubahan error dan nilai x melalui grafik interaktif."
            },
            en: {
                title: "Web-Based Newton-Raphson Method Implementation • Numerical Methods Course (2026)",
                desc: "A Numerical Methods course project focused on implementing computational algorithms into an interactive web application. | Problem Solved: Overcoming the complexity and risk of calculation errors when manually solving non-linear equation root iterations. | Role & Contribution: Collaborated with the team in designing the web interface, implementing Newton-Raphson iteration logic, and testing system accuracy. | Technologies: HTML, CSS, JavaScript, and Chart.js. | Outcome & Learning: Built an app capable of automatically computing equation roots, displaying step-by-step iteration tables, and visualizing error and x-value changes via interactive charts."
            }
        },
        proj2Trigger: {
            id: {
                title: "UI/UX Designer – Aplikasi KantinKu (2026)",
                desc: "Merancang desain antarmuka dan pengalaman pengguna (UI/UX) aplikasi pemesanan makanan kantin kampus bernama KantinKu untuk mempermudah mahasiswa memesan makanan tanpa harus mengantre lama. | Masalah yang Ingin Dipecahkan: Antrean kantin yang panjang dan proses pemesanan makanan yang kurang praktis bagi mahasiswa. | Peran Saya: Berkontribusi dalam perancangan UI/UX aplikasi, mulai dari pembuatan user flow, wireframe, desain visual, hingga prototipe interaktif. | Tools yang Digunakan: Figma. | Hasil atau Pembelajaran: Menghasilkan desain prototipe aplikasi pemesanan makanan yang mudah digunakan serta memperoleh pengalaman dalam merancang antarmuka dan memahami kebutuhan pengguna."
            },
            en: {
                title: "UI/UX Designer – KantinKu App (2026)",
                desc: "Designed the UI/UX for KantinKu, a campus canteen food-ordering app aimed at helping students order food without waiting in long lines. | Problem Solved: Long canteen queues and inefficient food ordering processes for students. | My Role: Contributed to UI/UX design, including user flows, wireframes, visual design, and interactive prototyping. | Tools Used: Figma. | Outcome & Learning: Produced a user-friendly food-ordering app prototype and gained hands-on experience in interface design and understanding user needs."
            }
        },
        proj3Trigger: {
            id: {
                title: "UI/UX Design Competition – NutriLacta (2026)",
                desc: "Merancang desain aplikasi mobile NutriLacta sebagai pendamping ibu dalam menyusui dan memantau perkembangan gizi bayi. | Masalah yang Ingin Dipecahkan: Membantu ibu memperoleh panduan menyusui, rekomendasi MPASI, serta memantau pertumbuhan dan perkembangan bayi dengan lebih praktis. | Peran Saya: Berkontribusi dalam perancangan UI/UX aplikasi, pembuatan user flow, wireframe, desain antarmuka, dan prototipe interaktif. | Tools yang Digunakan: Figma. | Hasil atau Pembelajaran: Menghasilkan desain prototipe aplikasi dengan fitur panduan menyusui, jadwal menyusui, rekomendasi MPASI, dan grafik pertumbuhan bayi. Memperoleh pengalaman dalam merancang solusi digital berdasarkan kebutuhan pengguna serta mengikuti kompetisi desain UI/UX."
            },
            en: {
                title: "UI/UX Design Competition – NutriLacta (2026)",
                desc: "Designed the NutriLacta mobile application as a companion for mothers in breastfeeding and monitoring infant nutritional growth. | Problem Solved: Helping mothers access breastfeeding guides, complementary feeding (MPASI) recommendations, and baby growth tracking more conveniently. | My Role: Contributed to UI/UX design, creating user flows, wireframes, interface screens, and interactive prototypes. | Tools Used: Figma. | Outcome & Learning: Delivered a prototype featuring breastfeeding guides, feeding schedules, MPASI recommendations, and growth charts, while gaining experience in user-centered design competitions."
            }
        },
        proj4Trigger: {
            id: {
                title: "Restaurant Nusantara Website Project • Mata Kuliah Pemrograman Sisi Back End (2026)",
                desc: "Mengembangkan website sistem informasi dan pemesanan kuliner khas nusantara yang interaktif dan mudah dikelola. | Masalah yang Dipecahkan: Mempermudah pelanggan menelusuri menu daerah dan memesan makanan secara online tanpa harus mengantre. | Peran & Kontribusi: Merancang tata letak antarmuka halaman pengguna, membangun fitur katalog menu, serta menyusun struktur halaman admin. | Teknologi: PHP, MySQL, HTML, CSS, dan JavaScript. | Hasil & Pembelajaran: Menghasilkan website kuliner dengan alur pemesanan online yang jelas serta manajemen menu yang terstruktur (terdokumentasi lengkap dalam laporan proyek)."
            },
            en: {
                title: "Restaurant Nusantara Website Project • Back-End Programming Course (2026)",
                desc: "Developed an interactive and manageable traditional Indonesian culinary information and ordering website. | Problem Solved: Making it easier for customers to browse regional menus and order food online without queuing. | Role & Contribution: Designed user-facing page layouts, built menu catalog features, and structured the admin dashboard. | Technologies: PHP, MySQL, HTML, CSS, and JavaScript. | Outcome & Learning: Created a culinary website with a clear online ordering flow and structured menu management (fully documented in the project report)."
            }
        },
        cert1Trigger: {
            id: {
                title: "Sertifikat Kepanitiaan HIMAFORKA (2024 – 2026)",
                desc: "Geser ke kiri atau kanan untuk melihat dokumentasi dan sertifikat kepanitiaan HIMAFORKA UTDI.",
                captions: "Panitia Kuliah Umum 2024, Panitia Latihan Kader XXI (2025), Panitia Maroonday (2026), Peserta Latihan Kader XX (2024), Sertifikat Kepanitiaan HIMAFORKA"
            },
            en: {
                title: "HIMAFORKA Committee Certificates (2024 – 2026)",
                desc: "Swipe or click arrows to browse HIMAFORKA UTDI committee certificates and documentation.",
                captions: "Public Lecture Committee 2024, Latihan Kader XXI Committee (2025), Maroonday Committee (2026), Latihan Kader XX Participant (2024), HIMAFORKA Committee Certificate"
            }
        },
        cert2Trigger: {
            id: {
                title: "Sertifikat Seminar dan Webinar",
                desc: "Kumpulan sertifikat peserta seminar dan webinar di bidang teknologi dan pengembangan diri.",
                captions: "Sertifikat Webinar 1, Sertifikat Webinar 2, Sertifikat Webinar 3, Sertifikat Seminar 4, Sertifikat Webinar 5, Sertifikat Webinar 6"
            },
            en: {
                title: "Seminar and Webinar Certificates",
                desc: "A collection of participation certificates from seminars and webinars in technology and personal development.",
                captions: "Webinar Certificate 1, Webinar Certificate 2, Webinar Certificate 3, Seminar Certificate 4, Webinar Certificate 5, Webinar Certificate 6"
            }
        },
        cert3Trigger: {
            id: {
                title: "Sertifikat Kompetensi & Lomba UI/UX (2026)",
                desc: "Sertifikat keikutsertaan dalam kompetensi UI/UX Design dengan karya prototipe aplikasi pendamping ibu menyusui dan MPASI.",
                captions: "Sertifikat Kompetensi UI/UX NutriLacta, Desain Antarmuka NutriLacta"
            },
            en: {
                title: "UI/UX Competency & Competition Certificates (2026)",
                desc: "Certificate of participation in the UI/UX Design competition featuring the NutriLacta breastfeeding and MPASI companion app prototype.",
                captions: "UI/UX NutriLacta Competency Certificate, NutriLacta Interface Design"
            }
        },
        cert4Trigger: {
            id: {
                title: "Sertifikat PESONA UTDI 2024 • Universitas Teknologi Digital Indonesia",
                desc: "Program orientasi akademik wajib bagi mahasiswa baru Universitas Teknologi Digital Indonesia yang diselenggarakan pada 17–19 September 2024. | Fokus Kegiatan: Pengenalan budaya akademik perguruan tinggi, etika mahasiswa, penguatan kerja sama tim, dan adaptasi lingkungan kampus. | Hasil & Capaian: Dinyatakan LULUS dengan kriteria Baik Sekali.",
                captions: "Sertifikat Kelulusan PESONA UTDI 2024 (Predikat Baik Sekali), Dokumentasi Kegiatan PESONA 1, Dokumentasi Kegiatan PESONA 2, Dokumentasi Kegiatan PESONA 3"
            },
            en: {
                title: "PESONA UTDI 2024 Certificate • Universitas Teknologi Digital Indonesia",
                desc: "Mandatory academic orientation program for incoming freshmen at Universitas Teknologi Digital Indonesia held on September 17–19, 2024. | Activity Focus: Introduction to university academic culture, student ethics, teamwork building, and campus adaptation. | Result & Achievement: Declared PASSED with an Excellent (Baik Sekali) predicate.",
                captions: "PESONA UTDI 2024 Graduation Certificate (Excellent Predicate), PESONA Activity Documentation 1, PESONA Activity Documentation 2, PESONA Activity Documentation 3"
            }
        }
    };

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("portfolio_lang", lang);
        document.documentElement.setAttribute("lang", lang);

        const dict = translations[lang] || translations.id;
        document.title = dict.page_title;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.getAttribute("data-i18n-html");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (dict[key] !== undefined) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        Object.keys(modalTranslations).forEach((id) => {
            const el = document.getElementById(id);
            const data = modalTranslations[id][lang];
            if (el && data) {
                if (data.title) el.setAttribute("data-title", data.title);
                if (data.desc) el.setAttribute("data-desc", data.desc);
                if (data.captions) el.setAttribute("data-captions", data.captions);
                if (data.linkText) el.setAttribute("data-link-text", data.linkText);
            }
        });

        document.querySelectorAll(".lang-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedLang = btn.getAttribute("data-lang");
            applyLanguage(selectedLang);
        });
    });

    // =========================================================
    // PENGATURAN TEMA GELAP & TERANG (DARK / LIGHT MODE)
    // =========================================================
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    let currentTheme = localStorage.getItem("portfolio_theme") || "light";

    function applyTheme(theme) {
        currentTheme = theme;
        localStorage.setItem("portfolio_theme", theme);
        document.documentElement.setAttribute("data-theme", theme);

        if (themeIcon) {
            themeIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = currentTheme === "light" ? "dark" : "light";
            applyTheme(nextTheme);
        });
    }

    applyLanguage(currentLang);
    applyTheme(currentTheme);

    // =========================================================
    // 1. Navigasi Mobile (Hamburger)
    // =========================================================
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // =========================================================
    // 2. Fungsi Perpindahan Tab & Staggered Entrance Animation
    // =========================================================
    function switchTab(targetId) {
        tabSections.forEach((section) => {
            section.classList.remove("active");
        });

        tabLinks.forEach((btn) => {
            btn.classList.remove("active");
            if (btn.getAttribute("data-target") === targetId) {
                btn.classList.add("active");
            }
        });

        const activeSection = document.getElementById(targetId);
        if (activeSection) {
            void activeSection.offsetWidth;
            activeSection.classList.add("active");

            const animatedItems = activeSection.querySelectorAll(
                ".section-header, .hero-text, .hero-image, .about-photo-frame, .about-text, .info-item, .edu-box, .skill-box, .skill-app-card, .exp-card, .org-showcase-card, .portfolio-card:not(.hide), .contact-info, .contact-form"
            );

            animatedItems.forEach((el, idx) => {
                const delay = Math.min(idx * 55, 550);
                el.style.setProperty("--stagger-delay", `${delay}ms`);
            });
        }

        if (navLinks && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    tabLinks.forEach((button) => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");
            switchTab(targetId);
        });
    });

    navTriggers.forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute("data-target");
            switchTab(targetId);
        });
    });

    switchTab("beranda");

    // =========================================================
    // 3. Modal & Slider Pratinjau Sertifikat, Proyek, CV & Pengalaman
    // =========================================================
    const previewModal = document.getElementById("previewModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const closeModalBackdrop = document.getElementById("closeModalBackdrop");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalMedia = document.querySelector(".preview-modal-media");
    const modalActions = document.getElementById("modalActions");
    const modalExternalLink = document.getElementById("modalExternalLink");

    let currentImages = [];
    let currentCaptions = [];
    let currentSlideIndex = 0;

    function formatModalDescription(rawDesc) {
        if (!rawDesc) {
            modalDesc.style.display = "none";
            modalDesc.innerHTML = "";
            return;
        }

        modalDesc.style.display = "block";
        const parts = rawDesc.split("|").map((item) => item.trim()).filter(Boolean);

        if (parts.length <= 1) {
            modalDesc.textContent = rawDesc;
            return;
        }

        const intro = parts[0];
        const bullets = parts.slice(1);
        let html = `<p>${intro}</p><ul>`;

        bullets.forEach((bullet) => {
            const colonIndex = bullet.indexOf(":");
            if (colonIndex > -1) {
                const label = bullet.substring(0, colonIndex).trim();
                const content = bullet.substring(colonIndex + 1).trim();
                html += `<li><strong>${label}:</strong> ${content}</li>`;
            } else {
                html += `<li>${bullet}</li>`;
            }
        });

        html += `</ul>`;
        modalDesc.innerHTML = html;
    }

    function renderSlider() {
        if (!modalMedia || currentImages.length === 0) return;

        const dict = translations[currentLang] || translations.id;
        const imgSrc = currentImages[currentSlideIndex];
        const caption = currentCaptions[currentSlideIndex] || `${dict.doc_label} ${currentSlideIndex + 1}`;
        const total = currentImages.length;

        let dotsHtml = "";
        if (total > 1) {
            dotsHtml = `<div class="slider-dots">` +
                currentImages.map((_, idx) =>
                    `<button type="button" class="slider-dot ${idx === currentSlideIndex ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
                ).join("") +
                `</div>`;
        }

        modalMedia.innerHTML = `
            <div class="slider-wrapper">
                ${total > 1 ? `<button type="button" class="slider-btn prev" id="sliderPrevBtn" aria-label="Sebelumnya"><i class="fas fa-chevron-left"></i></button>` : ""}
                <div class="slider-img-box">
                    <img src="${imgSrc}" alt="${caption}" onerror="this.onerror=null; this.src='sertifikat.png';">
                </div>
                ${total > 1 ? `<button type="button" class="slider-btn next" id="sliderNextBtn" aria-label="Berikutnya"><i class="fas fa-chevron-right"></i></button>` : ""}
                <div class="slider-footer">
                    <div class="slider-caption">${caption}</div>
                    ${total > 1 ? `<div class="slider-counter">Slide ${currentSlideIndex + 1} ${dict.slider_of} ${total}</div>` : ""}
                    ${dotsHtml}
                </div>
            </div>
        `;

        if (total > 1) {
            const prevBtn = document.getElementById("sliderPrevBtn");
            const nextBtn = document.getElementById("sliderNextBtn");
            const dotBtns = modalMedia.querySelectorAll(".slider-dot");

            if (prevBtn) {
                prevBtn.addEventListener("click", () => {
                    currentSlideIndex = (currentSlideIndex - 1 + total) % total;
                    renderSlider();
                });
            }
            if (nextBtn) {
                nextBtn.addEventListener("click", () => {
                    currentSlideIndex = (currentSlideIndex + 1) % total;
                    renderSlider();
                });
            }
            dotBtns.forEach((dot) => {
                dot.addEventListener("click", () => {
                    currentSlideIndex = parseInt(dot.getAttribute("data-slide"), 10);
                    renderSlider();
                });
            });
        }
    }

    function openPreviewModal(trigger) {
        if (!previewModal) return;

        const dict = translations[currentLang] || translations.id;
        const title = trigger.getAttribute("data-title") || "Pratinjau";
        const desc = trigger.getAttribute("data-desc") || "";
        const imagesAttr = trigger.getAttribute("data-images");
        const captionsAttr = trigger.getAttribute("data-captions");
        const singlePreview = trigger.getAttribute("data-preview");
        const href = trigger.getAttribute("href") || trigger.getAttribute("data-link");
        const linkText = trigger.getAttribute("data-link-text");

        modalTitle.textContent = title;
        formatModalDescription(desc);

        if (imagesAttr && imagesAttr.trim() !== "") {
            currentImages = imagesAttr.split(",").map((s) => s.trim()).filter(Boolean);
            currentCaptions = captionsAttr
                ? captionsAttr.split(",").map((s) => s.trim())
                : [];
            currentSlideIndex = 0;
            renderSlider();
        } else if (singlePreview && singlePreview.trim() !== "") {
            currentImages = [singlePreview.trim()];
            currentCaptions = [title];
            currentSlideIndex = 0;
            renderSlider();
        } else {
            currentImages = [];
            modalMedia.innerHTML = `<div class="preview-modal-empty">${dict.modal_empty}</div>`;
        }

        if (href && href !== "#" && !href.startsWith("javascript:")) {
            modalActions.style.display = "flex";
            modalExternalLink.setAttribute("href", href);
            modalExternalLink.innerHTML = linkText
                ? `${linkText} <i class="fas fa-external-link-alt"></i>`
                : `${dict.modal_open_tab} <i class="fas fa-external-link-alt"></i>`;
        } else {
            modalActions.style.display = "none";
        }

        previewModal.classList.add("open");
        previewModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closePreviewModal() {
        if (!previewModal) return;
        previewModal.classList.remove("open");
        previewModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".preview-trigger").forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            openPreviewModal(trigger);
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener("click", closePreviewModal);
    if (closeModalBackdrop) closeModalBackdrop.addEventListener("click", closePreviewModal);

    document.addEventListener("keydown", (e) => {
        if (!previewModal || !previewModal.classList.contains("open")) return;

        if (e.key === "Escape") {
            closePreviewModal();
        } else if (e.key === "ArrowRight" && currentImages.length > 1) {
            currentSlideIndex = (currentSlideIndex + 1) % currentImages.length;
            renderSlider();
        } else if (e.key === "ArrowLeft" && currentImages.length > 1) {
            currentSlideIndex = (currentSlideIndex - 1 + currentImages.length) % currentImages.length;
            renderSlider();
        }
    });

    // =========================================================
    // 4. Formulir Kontak (Simulasi Pengiriman)
    // =========================================================
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const senderName = document.getElementById("name").value.trim();
            formFeedback.textContent = currentLang === "en"
                ? `Thank you, ${senderName}! Your message has been recorded.`
                : `Terima kasih, ${senderName}! Pesan Anda telah berhasil dicatat.`;
            contactForm.reset();

            setTimeout(() => {
                formFeedback.textContent = "";
            }, 5000);
        });
    }

    // =========================================================
    // 5. Efek Mengetik Otomatis (Typing Animation) di Beranda
    // =========================================================
    const typingEl = document.getElementById("typingText");
    if (typingEl) {
        const roles = [
            "Web Development Enthusiast",
            "UI/UX Designer",
            "Creative Problem Solver",
            "Tech Learner"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentWord = roles[roleIndex];
            if (isDeleting) {
                typingEl.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingEl.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 45 : 85;

            if (!isDeleting && charIndex === currentWord.length) {
                speed = 1600;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 350;
            }

            setTimeout(typeLoop, speed);
        }

        typeLoop();
    }

    // =========================================================
    // 6. Universal Card Slider (Pengalaman 3-3, Proyek 2-2, Sertifikat 2-2)
    // =========================================================
    document.querySelectorAll(".card-slider-wrapper").forEach((wrapper) => {
        const track = wrapper.querySelector(".card-slider-track");
        const prevBtn = wrapper.querySelector(".card-nav-btn.prev");
        const nextBtn = wrapper.querySelector(".card-nav-btn.next");
        const dotsContainer = wrapper.parentElement.querySelector(".card-slider-dots");
        const desktopPerPage = parseInt(wrapper.getAttribute("data-per-page") || "2", 10);

        if (!track) return;

        const cards = Array.from(track.children);
        let currentPage = 0;

        function getCardsPerPage() {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 1024 && desktopPerPage > 2) return 2;
            return desktopPerPage;
        }

        function getTotalPages() {
            return Math.ceil(cards.length / getCardsPerPage());
        }

        function goToPage(pageIndex) {
            const totalPages = getTotalPages();
            currentPage = ((pageIndex % totalPages) + totalPages) % totalPages;

            const perPage = getCardsPerPage();
            const targetCard = cards[currentPage * perPage];

            if (targetCard) {
                track.scrollTo({
                    left: targetCard.offsetLeft - track.offsetLeft,
                    behavior: "smooth"
                });
            }

            if (dotsContainer) {
                dotsContainer.querySelectorAll(".card-slider-dot").forEach((dot, idx) => {
                    dot.classList.toggle("active", idx === currentPage);
                });
            }
        }

        function buildDots() {
            if (!dotsContainer) return;
            const totalPages = getTotalPages();
            dotsContainer.innerHTML = Array.from({ length: totalPages })
                .map((_, idx) => `<button type="button" class="card-slider-dot ${idx === currentPage ? "active" : ""}" data-page="${idx}" aria-label="Halaman ${idx + 1}"></button>`)
                .join("");

            dotsContainer.querySelectorAll(".card-slider-dot").forEach((dot) => {
                dot.addEventListener("click", () => {
                    const page = parseInt(dot.getAttribute("data-page"), 10);
                    goToPage(page);
                });
            });
        }

        buildDots();

        if (prevBtn) {
            prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
        }

        window.addEventListener("resize", () => {
            buildDots();
            goToPage(0);
        });
    });
});