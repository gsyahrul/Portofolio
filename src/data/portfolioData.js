export const CONTENT = {
  en: {
    nav: {
      links: [
        { id: 'about', label: 'About' },
        { id: 'capabilities', label: 'Capabilities' },
        { id: 'projects', label: 'Projects' },
        { id: 'experience', label: 'Experience' },
        { id: 'credentials', label: 'Credentials' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Get in Touch',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      statusBadge: 'Open for Software Development, QA/UAT & Application Support Roles',
      headline:
        'Bridging Full-Stack Software Development, Quality Assurance, and Production Infrastructure.',
      subheadline:
        'Informatics Graduate (GPA 3.85) & BNSP Certified Web Developer based in Jakarta, Indonesia. Experienced in building end-to-end web applications, executing UAT and automated testing, and managing zero-downtime enterprise IT operations.',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Connect on LinkedIn',
      locationLabel: 'Jakarta, Indonesia',
      metrics: [
        {
          value: '3.85 / 4.00',
          label: 'B.Sc. Informatics GPA (Cumlaude)',
          icon: 'GraduationCap',
        },
        {
          value: '4+ Years',
          label: 'Hands-on IT & Systems Experience',
          icon: 'Clock',
        },
        {
          value: 'HKI Registered',
          label: 'Official Software Copyright Holder',
          icon: 'FileCheck2',
        },
        {
          value: '100+ Nodes',
          label: 'Enterprise Systems Deployed',
          icon: 'Cpu',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Core Capabilities',
      title: 'End-to-End Engineering & Operational Discipline',
      subtitle:
        'Combining software architecture, rigorous quality validation, and production infrastructure management into one cohesive skill set.',
      items: [
        {
          id: 'fullstack',
          icon: 'Code2',
          tag: '01 / Architecture',
          title: 'Full-Stack Web & ERP Development',
          description:
            'Building scalable web systems and custom enterprise modules using React, Node.js, Express.js, Python (Odoo 18), PHP, Directus Headless CMS, MySQL, and PostgreSQL.',
          highlights: ['React & Express.js', 'Odoo 18 (Python)', 'Directus & SQL'],
        },
        {
          id: 'qa',
          icon: 'ShieldCheck',
          tag: '02 / Reliability',
          title: 'Quality Assurance, UAT & Field Testing',
          description:
            'Validating payment APIs (ASPI SNAP), running automated performance tests with Selenium WebDriver, conducting security audits via OWASP ZAP, and executing real-time hardware-software field testing on SUNMI P2 smart devices.',
          highlights: ['ASPI SNAP UAT', 'Selenium & OWASP ZAP', 'SUNMI P2 Field QA'],
        },
        {
          id: 'infra',
          icon: 'Server',
          tag: '03 / Operations',
          title: 'Production Infrastructure & Linux Ops',
          description:
            'Deploying containerized apps with Docker and Nginx on Debian VPS, configuring MikroTik QoS routing and static IP networks, and delivering zero-downtime first-line incident triage.',
          highlights: ['Docker & Nginx', 'Debian VPS & MikroTik', 'Zero-Downtime Triage'],
        },
      ],
    },
    projects: {
      eyebrow: 'Featured Work',
      title: 'Projects & Technical Case Studies',
      subtitle:
        'Selected production deployments, enterprise integrations, and certified systems. Click any card to inspect the architecture, testing workflow, and verified outcomes.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'web', label: 'Web & Enterprise' },
        { key: 'qa', label: 'QA & Integration' },
        { key: 'infra', label: 'Infrastructure' },
      ],
      inspectButton: 'View Case Study',
      modalLabels: {
        category: 'Category',
        stack: 'Technology & Tooling',
        problem: 'Problem Statement',
        solution: 'Technical Solution',
        testing: 'Testing & Validation',
        outcomes: 'Key Outcomes',
        close: 'Close modal',
      },
      items: [
        {
          id: 'ppdb-annur',
          categoryKey: 'web',
          categoryLabel: 'Web & Enterprise',
          badge: 'HKI Copyright Registered (DJKI)',
          title: 'Sistem Informasi PPDB Online — Madrasah Aliyah Annur',
          summary:
            'End-to-end online student admissions and document verification platform deployed in Bekasi. Validated through automated load testing with Selenium WebDriver and security vulnerability auditing with OWASP ZAP, earning official Intellectual Property Rights (HKI) registration.',
          stack: [
            'React',
            'Express.js',
            'MySQL',
            'Docker',
            'Nginx',
            'Debian VPS',
            'Selenium WebDriver',
            'OWASP ZAP',
          ],
          caseStudy: {
            problem:
              'Manual paper-based admissions at Madrasah Aliyah Annur caused administrative bottlenecks, inconsistent applicant document verification, and limited real-time visibility for staff and prospective students.',
            solution:
              'Architected a full-stack web platform using React for the applicant and admin portal, Express.js REST APIs, and MySQL for structured records. Containerized services with Docker and served behind an Nginx reverse proxy on a Debian VPS.',
            testing:
              'Executed end-to-end automated regression and load testing with Selenium WebDriver alongside vulnerability scanning and OWASP Top 10 security auditing via OWASP ZAP prior to public launch.',
            outcomes: [
              'Streamlined digital registration and document verification workflow for admissions staff in Bekasi.',
              'Passed security and automated functional validation before production deployment.',
              'Officially registered for Intellectual Property Rights (HKI) with DJKI.',
            ],
          },
        },
        {
          id: 'seru-enterprise',
          categoryKey: 'qa',
          categoryLabel: 'QA & Integration',
          badge: 'Enterprise Production',
          title: 'Enterprise Insurance Modules & Payment API Integration (PT. SERU)',
          summary:
            'Developed custom Odoo 18 modules for Marine Hull and Marine Cargo insurance products, built custom Directus CMS backend endpoints (Trend Micro project), executed User Acceptance Testing (UAT) for ASPI SNAP payment APIs, and conducted live field testing of license plate scanning on SUNMI P2 devices at SPBU BP-AKR Bintaro Emerald.',
          stack: [
            'Python',
            'Odoo 18',
            'Directus CMS',
            'REST API',
            'ASPI SNAP',
            'SUNMI P2 EDC',
          ],
          caseStudy: {
            problem:
              'Enterprise clients required specialized insurance product workflows inside Odoo 18, headless content APIs for external portals, and strict verification of standardized ASPI SNAP payment and smart-EDC field workflows.',
            solution:
              'Developed custom Python modules in Odoo 18 tailored for Marine Hull and Marine Cargo underwriting logic, and engineered custom Directus Headless CMS backend endpoints for the Trend Micro project.',
            testing:
              'Conducted structured User Acceptance Testing (UAT) against ASPI SNAP payment API specifications and executed live on-site hardware-software field testing of license plate scanning on SUNMI P2 EDC devices at SPBU BP-AKR Bintaro Emerald.',
            outcomes: [
              'Delivered production-ready Marine Hull and Marine Cargo Odoo 18 modules.',
              'Verified ASPI SNAP payment API compliance through detailed UAT scenario execution.',
              'Validated real-world OCR/scanner telemetry on SUNMI P2 devices under live fuel station conditions.',
            ],
          },
        },
        {
          id: 'muslimah-ecommerce',
          categoryKey: 'web',
          categoryLabel: 'Web & Enterprise',
          badge: 'BNSP Certified Project',
          title: 'Muslimah Fashion E-Commerce Web Application',
          summary:
            'Full-stack e-commerce platform developed during intensive vocational training at PPKPI Jakarta featuring full admin CRUD inventory management, shopping cart, product size variants, and automated receipt printing.',
          stack: ['Native PHP', 'Tailwind CSS', 'JavaScript', 'MySQL'],
          caseStudy: {
            problem:
              'Boutique retail workflows needed an integrated online storefront paired with a reliable back-office inventory and order receipt system without heavy framework overhead.',
            solution:
              'Engineered a clean MVC-structured application in Native PHP and MySQL with responsive Tailwind CSS interfaces, JavaScript cart state interactions, dynamic size-variant selection, and full admin CRUD controls.',
            testing:
              'Validated through structured functional test cases covering cart calculation integrity, stock deduction rules, form sanitization, and print-ready receipt formatting during BNSP competency assessment.',
            outcomes: [
              'Delivered complete storefront, admin inventory CRUD, and automated receipt printing.',
              'Completed as a flagship project during 60-day intensive training at PPKPI Jakarta.',
              'Contributed to earning BNSP National Competency Certification in Web Development.',
            ],
          },
        },
        {
          id: 'jiexpo-infrastructure',
          categoryKey: 'infra',
          categoryLabel: 'Infrastructure',
          badge: 'Zero-Downtime Operations',
          title: 'Jakarta Fair Enterprise Ticketing & Smart Gate Deployment (PT. JIExpo)',
          summary:
            'Deployed, configured, and maintained over 100 ticketing PCs, 20+ Turnstile and Flap Smart Gates, and Loket.com mobile validation scanners during the Jakarta Fair event with rapid live incident resolution.',
          stack: [
            'Static IP LAN',
            'NUC Systems',
            'Honeywell Scanners',
            'Thermal Printers',
            'CCTV',
          ],
          caseStudy: {
            problem:
              'Large-scale exhibition entry requires simultaneous, uninterrupted synchronization between ticketing counters, smart turnstile gates, mobile barcode validators, and surveillance infrastructure under heavy visitor traffic.',
            solution:
              'Provisioned and networked 100+ ticketing PCs and NUC endpoints with static IP LAN addressing, calibrated 20+ Turnstile and Flap Smart Gates, configured thermal printer spoolers and UPS units, and deployed Loket.com Honeywell validation scanners alongside CCTV links.',
            testing:
              'Performed pre-opening end-to-end gate scan verification, print-spooler stress checks, power failover validation via UPS, and continuous live monitoring throughout event hours.',
            outcomes: [
              'Maintained zero operational downtime across 100+ ticketing nodes and 20+ Smart Gates.',
              'Delivered rapid first-level incident triage during peak Jakarta Fair visitor surges.',
              'Ensured seamless ticket validation sync across counters, gates, and mobile scanners.',
            ],
          },
        },
      ],
    },
    experience: {
      eyebrow: 'Career Timeline',
      title: 'Professional & Leadership Experience',
      subtitle:
        'Hands-on track record across enterprise IT infrastructure, full-stack & ERP development, quality assurance, and community AI mentorship.',
      items: [
        {
          role: 'IT Support',
          organization: 'PT. Jakarta International Expo (JIExpo)',
          period: 'May 2026 – Jul 2026',
          location: 'Kemayoran, Jakarta',
          type: 'Enterprise Operations',
          description:
            'Deployed 100+ ticketing PCs, 20+ Smart Gate systems, UPS units, thermal printers (print spooler), Honeywell mobile scanners, and CCTV networks; delivered fast-paced first-level support to guarantee zero operational downtime.',
          tags: ['100+ Nodes', 'Smart Gates', 'Static IP LAN', 'L1 Incident Triage'],
        },
        {
          role: 'Peer Facilitator ("Berinovasi dengan AI" Program)',
          organization: 'Plan Indonesia (Kita Kerja LMS)',
          period: '2026',
          location: 'Jakarta',
          type: 'Leadership & Mentorship',
          description:
            'Selected peer facilitator for the InnovAItion digital literacy initiative supported by Plan International and Google.org, mentoring participants on practical AI adoption for workplace productivity.',
          tags: ['Google.org Supported', 'AI Literacy', 'Peer Mentoring'],
        },
        {
          role: 'Junior IT Developer',
          organization: 'PT. Solusi Eksplorasi Rembulan Utama (SERU)',
          period: 'Sep 2025 – Jan 2026',
          location: 'Jakarta',
          type: 'Software & QA',
          description:
            'Built custom Odoo 18 Python modules, configured Directus CMS backend endpoints, executed UAT for ASPI SNAP payment integrations, and performed on-site SUNMI P2 hardware-software field testing.',
          tags: ['Odoo 18 Python', 'Directus CMS', 'ASPI SNAP UAT', 'SUNMI P2'],
        },
        {
          role: 'IT Support & Network Operator',
          organization: 'ILHAM@NET',
          period: 'Apr 2018 – Nov 2022',
          location: 'Jakarta',
          type: 'Systems & Networking',
          description:
            'Assembled and maintained 15+ PCs, architected local networks, managed MikroTik QoS bandwidth for "WARUNG WIFI" hotspot services, coordinated with ISPs, and resolved daily technical issues for 20–50 end users.',
          tags: ['MikroTik QoS', 'Hardware Assembly', 'ISP Coordination', 'End-User Support'],
        },
      ],
    },
    credentials: {
      eyebrow: 'Academic & Verified Credentials',
      title: 'Education, Vocational Training & Certifications',
      subtitle:
        'Formal informatics education complemented by national competency certifications, intensive bootcamps, and language proficiency credentials.',
      educationHeading: 'Education',
      trainingHeading: 'Intensive Vocational Training',
      certificationsHeading: 'Certifications',
      education: [
        {
          degree: "Bachelor's Degree in Informatics (S1)",
          institution: 'Universitas Nusa Mandiri',
          detail: 'GPA: 3.85 / 4.00 (Graduated 2026)',
        },
      ],
      training: [
        {
          title: 'Web Development with Node.js & React (60 Days)',
          provider: 'BBPVP Bekasi (Kemnaker RI)',
          detail:
            '30 days classroom training + 30 days On-the-Job Training (OJT) at PT. Solusi Eksplorasi Rembulan Utama.',
        },
        {
          title: 'Web Programming (60 Days)',
          provider: 'PPKPI Jakarta',
          detail: 'Responsive full-stack web development with PHP, JavaScript, and MySQL.',
        },
        {
          title: 'Junior Web Developer (30 Days)',
          provider: 'BBPVP Bekasi (Kemnaker RI)',
          detail: 'Structured web programming, algorithms, and clean code fundamentals.',
        },
        {
          title: 'Junior Network Administrator',
          provider: 'Digital Talent Scholarship (Komdigi)',
          detail: 'Network routing, IP addressing, and connectivity troubleshooting.',
        },
      ],
      certifications: [
        {
          title: 'BNSP National Competency Certification',
          issuer: 'Web Development / Web Programming (2025)',
          badge: 'BNSP Certified',
        },
        {
          title: 'TOEIC Listening & Reading',
          issuer: 'Score 555 / CEFR Level B1 (ITC Indonesia, May 2026)',
          badge: 'Score 555',
        },
        {
          title: 'Peer Facilitator Certificate',
          issuer: 'InnovAItion AI Literacy Program (Plan Indonesia, 2026)',
          badge: 'Facilitator',
        },
        {
          title: 'Working as an IT Support Technician',
          issuer: 'Alison.com',
          badge: 'IT Support',
        },
      ],
    },
    contact: {
      eyebrow: 'Available for Opportunities',
      title: 'Ready to Contribute to Your Engineering, QA, or IT Operations Team.',
      subtitle:
        'Inviting collaboration for Software Development, Quality Assurance / UAT, and Application Support roles across Jakarta and remote environments.',
      emailLabel: 'Email',
      copyButton: 'Copy Email',
      copiedButton: 'Copied',
      sendEmailButton: 'Send Email',
      whatsappLabel: 'WhatsApp',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Location',
      locationValue: 'Kemayoran, Central Jakarta, Indonesia',
      footerText: '© 2026 Syahrul Gunawan. Built with React & Tailwind CSS.',
    },
  },
  id: {
    nav: {
      links: [
        { id: 'about', label: 'Tentang' },
        { id: 'capabilities', label: 'Kapabilitas' },
        { id: 'projects', label: 'Proyek' },
        { id: 'experience', label: 'Pengalaman' },
        { id: 'credentials', label: 'Kredensial' },
        { id: 'contact', label: 'Kontak' },
      ],
      cta: 'Hubungi Saya',
      menuOpenLabel: 'Buka menu navigasi',
      menuCloseLabel: 'Tutup menu navigasi',
    },
    hero: {
      statusBadge: 'Terbuka untuk Peran Software Development, QA/UAT & Application Support',
      headline:
        'Menghubungkan Pengembangan Perangkat Lunak Full-Stack, Quality Assurance, dan Infrastruktur Produksi.',
      subheadline:
        'Lulusan Informatika (IPK 3.85) & Web Developer Tersertifikasi BNSP yang berdomisili di Jakarta, Indonesia. Berpengalaman membangun aplikasi web end-to-end, menjalankan UAT dan pengujian otomatis, serta mengelola operasional TI perusahaan tanpa downtime.',
      ctaPrimary: 'Jelajahi Proyek',
      ctaSecondary: 'Terhubung di LinkedIn',
      locationLabel: 'Jakarta, Indonesia',
      metrics: [
        {
          value: '3.85 / 4.00',
          label: 'IPK S1 Informatika (Cumlaude)',
          icon: 'GraduationCap',
        },
        {
          value: '4+ Tahun',
          label: 'Pengalaman Praktis TI & Sistem',
          icon: 'Clock',
        },
        {
          value: 'Terdaftar HKI',
          label: 'Pemegang Hak Cipta Resmi',
          icon: 'FileCheck2',
        },
        {
          value: '100+ Node',
          label: 'Sistem Enterprise Diterapkan',
          icon: 'Cpu',
        },
      ],
    },
    capabilities: {
      eyebrow: 'Kapabilitas Inti',
      title: 'Disiplin Rekayasa End-to-End & Operasional',
      subtitle:
        'Memadukan arsitektur perangkat lunak, validasi kualitas yang ketat, dan pengelolaan infrastruktur produksi dalam satu kesatuan keahlian.',
      items: [
        {
          id: 'fullstack',
          icon: 'Code2',
          tag: '01 / Arsitektur',
          title: 'Pengembangan Web Full-Stack & ERP',
          description:
            'Membangun sistem web yang skalabel dan modul enterprise kustom menggunakan React, Node.js, Express.js, Python (Odoo 18), PHP, Directus Headless CMS, MySQL, dan PostgreSQL.',
          highlights: ['React & Express.js', 'Odoo 18 (Python)', 'Directus & SQL'],
        },
        {
          id: 'qa',
          icon: 'ShieldCheck',
          tag: '02 / Keandalan',
          title: 'Quality Assurance, UAT & Pengujian Lapangan',
          description:
            'Memvalidasi API pembayaran (ASPI SNAP), menjalankan uji performa otomatis dengan Selenium WebDriver, melakukan audit keamanan melalui OWASP ZAP, serta pengujian lapangan perangkat lunak-keras secara real-time pada perangkat pintar SUNMI P2.',
          highlights: ['UAT ASPI SNAP', 'Selenium & OWASP ZAP', 'QA Lapangan SUNMI P2'],
        },
        {
          id: 'infra',
          icon: 'Server',
          tag: '03 / Operasional',
          title: 'Infrastruktur Produksi & Operasi Linux',
          description:
            'Men-deploy aplikasi terkontainerisasi dengan Docker dan Nginx pada VPS Debian, mengonfigurasi routing QoS MikroTik serta jaringan IP statis, dan menangani triase insiden lini pertama tanpa downtime.',
          highlights: ['Docker & Nginx', 'Debian VPS & MikroTik', 'Triase Zero-Downtime'],
        },
      ],
    },
    projects: {
      eyebrow: 'Karya Unggulan',
      title: 'Proyek & Studi Kasus Teknis',
      subtitle:
        'Pilihan implementasi produksi, integrasi enterprise, dan sistem tersertifikasi. Klik kartu mana saja untuk meninjau arsitektur, alur pengujian, dan hasil terukur.',
      filters: [
        { key: 'all', label: 'Semua' },
        { key: 'web', label: 'Web & Enterprise' },
        { key: 'qa', label: 'QA & Integrasi' },
        { key: 'infra', label: 'Infrastruktur' },
      ],
      inspectButton: 'Lihat Studi Kasus',
      modalLabels: {
        category: 'Kategori',
        stack: 'Teknologi & Perangkat',
        problem: 'Rumusan Masalah',
        solution: 'Solusi Teknis',
        testing: 'Pengujian & Validasi',
        outcomes: 'Hasil Utama',
        close: 'Tutup modal',
      },
      items: [
        {
          id: 'ppdb-annur',
          categoryKey: 'web',
          categoryLabel: 'Web & Enterprise',
          badge: 'Terdaftar Hak Cipta HKI (DJKI)',
          title: 'Sistem Informasi PPDB Online — Madrasah Aliyah Annur',
          summary:
            'Platform penerimaan peserta didik baru dan verifikasi dokumen secara online yang diterapkan di Bekasi. Divalidasi melalui uji beban otomatis dengan Selenium WebDriver serta audit kerentanan keamanan menggunakan OWASP ZAP hingga meraih pendaftaran resmi Hak Kekayaan Intelektual (HKI).',
          stack: [
            'React',
            'Express.js',
            'MySQL',
            'Docker',
            'Nginx',
            'Debian VPS',
            'Selenium WebDriver',
            'OWASP ZAP',
          ],
          caseStudy: {
            problem:
              'Proses pendaftaran manual berbasis kertas di Madrasah Aliyah Annur menimbulkan hambatan administrasi, ketidakkonsistenan verifikasi berkas pendaftar, dan minimnya visibilitas real-time bagi panitia maupun calon siswa.',
            solution:
              'Merancang platform web full-stack menggunakan React untuk portal pendaftar dan admin, REST API Express.js, serta MySQL untuk data terstruktur. Layanan dikemas dalam container Docker di balik reverse proxy Nginx pada VPS Debian.',
            testing:
              'Menjalankan pengujian regresi dan uji beban otomatis end-to-end dengan Selenium WebDriver serta pemindaian kerentanan dan audit keamanan OWASP Top 10 menggunakan OWASP ZAP sebelum peluncuran publik.',
            outcomes: [
              'Menyederhanakan alur pendaftaran digital dan verifikasi berkas bagi tim admisi di Bekasi.',
              'Lulus validasi keamanan dan fungsional otomatis sebelum deployment ke produksi.',
              'Resmi terdaftar sebagai pemegang Hak Kekayaan Intelektual (HKI) di DJKI.',
            ],
          },
        },
        {
          id: 'seru-enterprise',
          categoryKey: 'qa',
          categoryLabel: 'QA & Integrasi',
          badge: 'Produksi Enterprise',
          title: 'Modul Asuransi Enterprise & Integrasi Payment API (PT. SERU)',
          summary:
            'Mengembangkan modul kustom Odoo 18 untuk produk asuransi Marine Hull dan Marine Cargo, membangun endpoint backend kustom Directus CMS (proyek Trend Micro), menjalankan User Acceptance Testing (UAT) untuk API pembayaran ASPI SNAP, serta melakukan pengujian lapangan pemindaian pelat nomor secara langsung pada perangkat SUNMI P2 di SPBU BP-AKR Bintaro Emerald.',
          stack: [
            'Python',
            'Odoo 18',
            'Directus CMS',
            'REST API',
            'ASPI SNAP',
            'SUNMI P2 EDC',
          ],
          caseStudy: {
            problem:
              'Klien enterprise membutuhkan alur kerja produk asuransi khusus di dalam Odoo 18, API konten headless untuk portal eksternal, serta verifikasi ketat atas standar pembayaran ASPI SNAP dan alur lapangan perangkat pintar EDC.',
            solution:
              'Mengembangkan modul Python kustom pada Odoo 18 yang disesuaikan untuk logika underwriting Marine Hull dan Marine Cargo, serta membangun endpoint backend kustom Directus Headless CMS untuk proyek Trend Micro.',
            testing:
              'Melaksanakan User Acceptance Testing (UAT) terstruktur terhadap spesifikasi API pembayaran ASPI SNAP dan menjalankan pengujian lapangan perangkat keras-lunak secara langsung untuk pemindaian pelat nomor pada perangkat SUNMI P2 EDC di SPBU BP-AKR Bintaro Emerald.',
            outcomes: [
              'Menghadirkan modul Odoo 18 Marine Hull dan Marine Cargo yang siap digunakan di produksi.',
              'Memverifikasi kepatuhan API pembayaran ASPI SNAP melalui eksekusi skenario UAT terperinci.',
              'Memvalidasi telemetri pemindaian pada perangkat SUNMI P2 dalam kondisi operasional SPBU nyata.',
            ],
          },
        },
        {
          id: 'muslimah-ecommerce',
          categoryKey: 'web',
          categoryLabel: 'Web & Enterprise',
          badge: 'Proyek Tersertifikasi BNSP',
          title: 'Aplikasi Web E-Commerce Busana Muslimah',
          summary:
            'Platform e-commerce full-stack yang dikembangkan selama pelatihan vokasi intensif di PPKPI Jakarta dengan fitur manajemen inventaris CRUD admin lengkap, keranjang belanja, varian ukuran produk, dan cetak struk otomatis.',
          stack: ['Native PHP', 'Tailwind CSS', 'JavaScript', 'MySQL'],
          caseStudy: {
            problem:
              'Alur ritel butik membutuhkan etalase toko online terintegrasi yang dipadukan dengan sistem manajemen stok back-office dan pencetakan struk pesanan yang andal tanpa ketergantungan framework berat.',
            solution:
              'Membangun aplikasi berstruktur MVC bersih dengan Native PHP dan MySQL, antarmuka responsif berbasis Tailwind CSS, interaksi keranjang belanja JavaScript, pemilihan varian ukuran dinamis, dan kontrol CRUD admin penuh.',
            testing:
              'Divalidasi melalui skenario uji fungsional terstruktur mencakup akurasi kalkulasi keranjang, aturan pengurangan stok, sanitasi input formulir, dan format cetak struk selama asesmen kompetensi BNSP.',
            outcomes: [
              'Menghadirkan etalase online, CRUD inventaris admin, dan cetak struk transaksi otomatis.',
              'Diselesaikan sebagai proyek unggulan selama pelatihan intensif 60 hari di PPKPI Jakarta.',
              'Berkontribusi pada pencapaian Sertifikasi Kompetensi Nasional BNSP di bidang Pengembangan Web.',
            ],
          },
        },
        {
          id: 'jiexpo-infrastructure',
          categoryKey: 'infra',
          categoryLabel: 'Infrastruktur',
          badge: 'Operasional Zero-Downtime',
          title: 'Deployment Ticketing Enterprise & Smart Gate Jakarta Fair (PT. JIExpo)',
          summary:
            'Menerapkan, mengonfigurasi, dan memelihara lebih dari 100 PC ticketing, 20+ Turnstile dan Flap Smart Gate, serta pemindai validasi seluler Loket.com selama acara Jakarta Fair dengan penyelesaian insiden cepat secara langsung.',
          stack: [
            'Static IP LAN',
            'NUC Systems',
            'Honeywell Scanners',
            'Thermal Printers',
            'CCTV',
          ],
          caseStudy: {
            problem:
              'Akses masuk pameran berskala besar menuntut sinkronisasi serentak tanpa henti antara loket tiket, gerbang putar pintar, pemindai barcode seluler, dan infrastruktur pengawasan di tengah lonjakan pengunjung.',
            solution:
              'Menyiapkan dan menghubungkan 100+ PC ticketing dan unit NUC dengan pengalamatan LAN IP statis, mengkalibrasi 20+ Turnstile dan Flap Smart Gate, mengonfigurasi print spooler printer termal serta unit UPS, dan menyiapkan pemindai validasi Honeywell Loket.com beserta jaringan CCTV.',
            testing:
              'Melakukan verifikasi pemindaian gerbang end-to-end sebelum pembukaan, uji keandalan print-spooler, validasi failover daya melalui UPS, serta pemantauan aktif sepanjang jam operasional acara.',
            outcomes: [
              'Menjaga operasional tanpa downtime di lebih dari 100 node ticketing dan 20+ Smart Gate.',
              'Menjalankan triase insiden lini pertama secara cepat saat puncak kunjungan Jakarta Fair.',
              'Memastikan sinkronisasi validasi tiket berjalan mulus di loket, gerbang pintar, dan pemindai seluler.',
            ],
          },
        },
      ],
    },
    experience: {
      eyebrow: 'Linimasa Karier',
      title: 'Pengalaman Profesional & Kepemimpinan',
      subtitle:
        'Rekam jejak praktis di bidang infrastruktur TI enterprise, pengembangan full-stack & ERP, quality assurance, serta pendampingan literasi AI.',
      items: [
        {
          role: 'IT Support',
          organization: 'PT. Jakarta International Expo (JIExpo)',
          period: 'Mei 2026 – Jul 2026',
          location: 'Kemayoran, Jakarta',
          type: 'Operasional Enterprise',
          description:
            'Menerapkan 100+ PC ticketing, 20+ sistem Smart Gate, unit UPS, printer termal (print spooler), pemindai seluler Honeywell, dan jaringan CCTV; memberikan dukungan lini pertama secara sigap untuk menjamin nol downtime operasional.',
          tags: ['100+ Node', 'Smart Gate', 'LAN IP Statis', 'Triase Insiden L1'],
        },
        {
          role: 'Peer Facilitator (Program "Berinovasi dengan AI")',
          organization: 'Plan Indonesia (Kita Kerja LMS)',
          period: '2026',
          location: 'Jakarta',
          type: 'Kepemimpinan & Mentoring',
          description:
            'Fasilitator sebaya terpilih untuk inisiatif literasi digital InnovAItion yang didukung Plan International dan Google.org, membimbing peserta dalam adopsi AI praktis untuk produktivitas kerja.',
          tags: ['Didukung Google.org', 'Literasi AI', 'Mentoring Sebaya'],
        },
        {
          role: 'Junior IT Developer',
          organization: 'PT. Solusi Eksplorasi Rembulan Utama (SERU)',
          period: 'Sep 2025 – Jan 2026',
          location: 'Jakarta',
          type: 'Perangkat Lunak & QA',
          description:
            'Membangun modul Python Odoo 18 kustom, mengonfigurasi endpoint backend Directus CMS, melaksanakan UAT untuk integrasi pembayaran ASPI SNAP, serta melakukan pengujian lapangan perangkat keras-lunak SUNMI P2 di lokasi.',
          tags: ['Odoo 18 Python', 'Directus CMS', 'UAT ASPI SNAP', 'SUNMI P2'],
        },
        {
          role: 'IT Support & Operator Jaringan',
          organization: 'ILHAM@NET',
          period: 'Apr 2018 – Nov 2022',
          location: 'Jakarta',
          type: 'Sistem & Jaringan',
          description:
            'Merakit dan merawat 15+ unit PC, merancang jaringan lokal, mengelola bandwidth QoS MikroTik untuk layanan hotspot "WARUNG WIFI", berkoordinasi dengan ISP, dan menyelesaikan kendala teknis harian bagi 20–50 pengguna akhir.',
          tags: ['MikroTik QoS', 'Perakitan PC', 'Koordinasi ISP', 'Dukungan Pengguna'],
        },
      ],
    },
    credentials: {
      eyebrow: 'Akademik & Kredensial Terverifikasi',
      title: 'Pendidikan, Pelatihan Vokasi & Sertifikasi',
      subtitle:
        'Pendidikan formal bidang informatika yang dilengkapi sertifikasi kompetensi nasional, pelatihan intensif, dan kredensial kemahiran bahasa.',
      educationHeading: 'Pendidikan',
      trainingHeading: 'Pelatihan Vokasi Intensif',
      certificationsHeading: 'Sertifikasi',
      education: [
        {
          degree: 'Sarjana Informatika (S1)',
          institution: 'Universitas Nusa Mandiri',
          detail: 'IPK: 3.85 / 4.00 (Lulus 2026)',
        },
      ],
      training: [
        {
          title: 'Web Development with Node.js & React (60 Hari)',
          provider: 'BBPVP Bekasi (Kemnaker RI)',
          detail:
            '30 hari pelatihan kelas + 30 hari On-the-Job Training (OJT) di PT. Solusi Eksplorasi Rembulan Utama.',
        },
        {
          title: 'Web Programming (60 Hari)',
          provider: 'PPKPI Jakarta',
          detail: 'Pengembangan web full-stack responsif menggunakan PHP, JavaScript, dan MySQL.',
        },
        {
          title: 'Junior Web Developer (30 Hari)',
          provider: 'BBPVP Bekasi (Kemnaker RI)',
          detail: 'Pemrograman web terstruktur, algoritma, dan dasar-dasar clean code.',
        },
        {
          title: 'Junior Network Administrator',
          provider: 'Digital Talent Scholarship (Komdigi)',
          detail: 'Perutean jaringan, pengalamatan IP, dan pemecahan masalah konektivitas.',
        },
      ],
      certifications: [
        {
          title: 'Sertifikasi Kompetensi Nasional BNSP',
          issuer: 'Web Development / Web Programming (2025)',
          badge: 'Tersertifikasi BNSP',
        },
        {
          title: 'TOEIC Listening & Reading',
          issuer: 'Skor 555 / Level CEFR B1 (ITC Indonesia, Mei 2026)',
          badge: 'Skor 555',
        },
        {
          title: 'Sertifikat Peer Facilitator',
          issuer: 'Program Literasi AI InnovAItion (Plan Indonesia, 2026)',
          badge: 'Fasilitator',
        },
        {
          title: 'Working as an IT Support Technician',
          issuer: 'Alison.com',
          badge: 'IT Support',
        },
      ],
    },
    contact: {
      eyebrow: 'Terbuka untuk Peluang Kerja',
      title: 'Siap Berkontribusi di Tim Engineering, QA, maupun Operasional TI Anda.',
      subtitle:
        'Terbuka untuk kolaborasi di posisi Software Development, Quality Assurance / UAT, dan Application Support di area Jakarta maupun jarak jauh.',
      emailLabel: 'Email',
      copyButton: 'Salin Email',
      copiedButton: 'Tersalin',
      sendEmailButton: 'Kirim Email',
      whatsappLabel: 'WhatsApp',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Lokasi',
      locationValue: 'Kemayoran, Jakarta Pusat, Indonesia',
      footerText: '© 2026 Syahrul Gunawan. Dibangun dengan React & Tailwind CSS.',
    },
  },
};

export const CONTACT_LINKS = {
  email: 'gsyahrul0105@gmail.com',
  whatsappDisplay: '0821-1395-8988',
  whatsappUrl: 'https://wa.me/6282113958988',
  linkedinDisplay: 'linkedin.com/in/gsyahrul',
  linkedinUrl: 'https://linkedin.com/in/gsyahrul',
};
