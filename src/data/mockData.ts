import { ServiceItem, PortfolioProject, PricingPlan, Testimonial, PrinterStatus } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fdm-printing',
    titleKu: 'پرینتی خێرا بە FDM (PLA / PETG / ABS)',
    titleEn: 'FDM High-Speed Printing',
    descriptionKu: 'پرینتکردنی پارچەی بەهێز، مۆدێلی ئەندازیاری و پرۆتۆتایپ بە بەکارهێنانی ماددەی PLA, PETG, ABS, TPU و Carbon Fiber.',
    descriptionEn: 'High-speed filament 3D printing for functional prototypes, mechanical parts, and durable brackets using industrial materials.',
    iconName: 'Printer',
    badgeKu: 'پڕداواکارترین',
    badgeEn: 'Most Popular',
    featuresKu: [
      'رووبەری پرینت تا 350x350x400 mm',
      'بەرگەگری پلەی گەرمی و زەبر (ABS/PETG/Carbon)',
      'تەواوکردنی زوو لە ماوەی ٢٤ کاتژمێردا',
      'بژارەی رەنگی جۆراوجۆر (Multi-color Bambu AMS)'
    ],
    featuresEn: [
      'Large Build Volume up to 350x350x400 mm',
      'High-impact & temperature resistance (ABS/Carbon)',
      'Rapid 24-Hour Express turnaround',
      'Multi-color & multi-material capability'
    ],
    techStack: ['Bambu Lab X1-C', 'Prusa MK4', 'PLA+', 'PETG-CF', 'ABS/ASA']
  },
  {
    id: 'sla-resin',
    titleKu: 'پرینتی زۆر وردی ڕێزین (SLA Resin)',
    titleEn: 'SLA Ultra-Precision Resin Printing',
    descriptionKu: 'پرینتکردنی زۆر زیخ و ورد بە ڕێزین بۆ فیگەری کارەکتەر، کاری زێڕنگەری و پزیشکی بە ڕووی تەواو لووس.',
    descriptionEn: 'Ultra-high resolution SLA resin printing down to 25-micron layers for miniatures, dental models, and jewelry.',
    iconName: 'Sparkles',
    badgeKu: 'وردبینی 25 Micron',
    badgeEn: '25-Micron Precision',
    featuresKu: [
      'رووی تەواو لووس بە بێ هێڵی لایەر',
      'گونجاو بۆ فیگەری زۆر بچووک و ددان و زێڕ',
      'ڕێزینی بەهێز و ڕێزینی نەرم (Flexible/Tough)',
      'پاککردنەوە و Curing بە ئامێری پیشەسازی'
    ],
    featuresEn: [
      'Microscopic smooth surface with invisible layers',
      'Ideal for jewelry, dental casts, miniatures',
      'Tough, flexible, and bio-compatible resins',
      'Automated washing & UV curing station'
    ],
    techStack: ['Formlabs Form 3+', 'Elegoo Saturn 3', '8K/12K Resin', 'UV Curer']
  },
  {
    id: 'cad-design',
    titleKu: 'دیزاینی 3D CAD و مۆدێلسازی',
    titleEn: 'Custom 3D CAD Modeling & Engineering',
    descriptionKu: 'گۆڕینی بیرۆکە، وێنە، یان پێوانەی دەستی بۆ فایلی 3D (STL/STEP) بۆ پرینتکردن یان دروستکردنی پارچە.',
    descriptionEn: 'Transform sketches or physical specs into production-ready 3D CAD models optimized for additive manufacturing.',
    iconName: 'Box',
    badgeKu: 'دیزاینی ئەندازیاری',
    badgeEn: 'CAD Engineering',
    featuresKu: [
      'گۆڕینی بیرۆکە بۆ فایلی STL / STEP / OBJ',
      'پێوانەکردنی وردی پارچەی شکاو (Reverse Engineering)',
      'گونجاندن بۆ پرینت (3D Print Optimization)',
      'شیکاری فشاری پارچە (FEA Mechanical Stress)'
    ],
    featuresEn: [
      'Idea-to-3D CAD file creation (STL/STEP/OBJ)',
      'Reverse engineering broken machine parts',
      'Design for Additive Manufacturing (DfAM)',
      'Tolerance checks & mechanical assembly fit'
    ],
    techStack: ['SolidWorks', 'Fusion 360', 'Blender', '3D Scanner']
  },
  {
    id: 'arch-models',
    titleKu: 'مۆدێلی تەلارسازی و بیناسازی',
    titleEn: 'Architectural & Urban Scale Models',
    descriptionKu: 'دروستکردنی ماکێتی پڕۆژەی تەلارسازی، تاوەر، و گوندەکان بە شێوازی پرینتی سێ ڕەهەندی و ڕووناكی LED.',
    descriptionEn: 'Physical scale models for architectural firms, real estate developments, and urban engineering projects.',
    iconName: 'Layers',
    badgeKu: 'ماکێتی تەلارسازی',
    badgeEn: 'Architectural Scale',
    featuresKu: [
      'ماکێتی زۆر وردی بیناو تاوەرەکان',
      'دروستکردنی بەش بە بەش بۆ گواستنەوەی ئاسان',
      'زیادکردنی ڕووناكی LED و داری ماکێت',
      'شۆکەیس و شووشەی پاراستن'
    ],
    featuresEn: [
      'Detailed building facade & floor plan models',
      'Modular assembly for easy transport',
      'Integrated micro-LED lighting systems',
      'Custom acrylic display cases'
    ],
    techStack: ['FDM/SLA Hybrid', 'Laser Cutting', 'LED Wiring', 'PLA']
  },
  {
    id: 'reverse-engineering',
    titleKu: 'دروستکردنەوەی پارچەی شکاو و دەگمەن',
    titleEn: 'Spare Part Replication & Scanning',
    descriptionKu: 'پێوانەکردن و سکانکردنی 3D بۆ ئەو پارچە میکانیکی و ئۆتۆمبێلانەی لە بازاڕدا دەستناکەون.',
    descriptionEn: 'Recreate discontinued or broken automotive and industrial components using 3D scanning and carbon-fiber printing.',
    iconName: 'Cpu',
    badgeKu: 'پارچەی دەگمەن',
    badgeEn: 'Reverse Engineer',
    featuresKu: [
      'سکانکردنی سێ ڕەهەندی بە 3D Scanner',
      'پرینتکردن بە ماددەی زۆر بەهێزی Nylon / Carbon',
      'تەواو گونجاو لەگەڵ ژمارەی ئۆریجیناڵ',
      'تەقە و گێڕی میکانیکی قورس'
    ],
    featuresEn: [
      'High-resolution handheld 3D laser scan',
      'Re-manufacture with Carbon Fiber Nylon',
      '100% Dimensional accuracy match',
      'Custom gears, brackets, and clips'
    ],
    techStack: ['Revopoint 3D Scan', 'PA12-CF', 'Polycarbonate', 'Micrometer']
  },
  {
    id: 'post-processing',
    titleKu: 'تەواوکردن، لێدان و بۆیاخکردن',
    titleEn: 'Post-Processing, Sanding & Painting',
    descriptionKu: 'لووسکردنی رووی پارچەکان، بۆیاخکردنی پرۆفێشۆناڵ بە ئایربراش، و بەستنی ڕەنگی درەوشاوە یان مات.',
    descriptionEn: 'Professional post-processing including chemical vapor smoothing, airbrush custom painting, and metallic coating.',
    iconName: 'Wrench',
    badgeKu: 'کاری دەستی و بۆیاخ',
    badgeEn: 'Custom Finish',
    featuresKu: [
      'لووسکردنی بە ئۆتۆماتیک یان Acetone Vapor',
      'بۆیاخی ئایربراش و ڕەنگی پیشەسازی',
      'تێکەڵکردنی پارچەی فلزی و دروستکردنی داغ',
      'پاراستن بە Clear Coat UV'
    ],
    featuresEn: [
      'Chemical & hand sanding vapor smoothing',
      'Custom airbrushing & industrial color matching',
      'Brass threaded insert heat-set installation',
      'UV protective clear coat finishing'
    ],
    techStack: ['Airbrush Paint', 'Vapor Chamber', 'Heat Inserts', 'Primer']
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-1',
    titleKu: 'ماکێتی تەلارسازی تاوەری ئیمپایەر و شاری خەونەکان',
    titleEn: 'Empire World Architectural Complex Scale Model',
    category: 'architectural',
    categoryLabelKu: 'ماکێتی تەلارسازی',
    categoryLabelEn: 'Architectural Model',
    clientKu: 'کۆمپانیای ئەندازیاری زاخرۆس',
    clientEn: 'Zagros Engineering Group - Erbil',
    descriptionKu: 'دروستکردنی ماکێتێکی گەورەی 1:200ی تاوەرەکانی نیشتەجێبوون لە هەولێر بە پرینتی سێ ڕەهەندی FDM/SLA و رووناکی LED.',
    descriptionEn: 'Full 1:200 scale physical model of a multi-tower residential complex using SLA resin facades and integrated LED wiring.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    tags: ['Architecture', 'SLA Resin', '1:200 Scale', 'LED System'],
    metricsKu: '١٢٠ کاتژمێر پرینتی بەردەوام بە بێ هەڵە',
    metricsEn: '120 Hours Continuous Print Accuracy',
    detailsKu: [
      'زیاتر لە ٤٠ پارچەی سەربەخۆ کە بە وردی بەستراونەتەوە',
      'تایبەتمەندی ڕووناكی شەوانە لەناو جامی ئاوێنەیی',
      'دروستکردنی بنکە و داری دەوروبەر بە 3D Print'
    ],
    detailsEn: [
      'Over 40 modular interlocking printed sections',
      'Interactive internal night illumination',
      'Custom landscaping & micro vehicle miniatures'
    ]
  },
  {
    id: 'proj-2',
    titleKu: 'چوارچێوەی درۆنی Carbon Fiber بۆ کاری وێنەگری',
    titleEn: 'Custom Carbon-Fiber Carbon Drone Frame & Camera Rig',
    category: 'industrial',
    categoryLabelKu: 'پیشەسازی و میکانیک',
    categoryLabelEn: 'Industrial Component',
    clientKu: 'تیمی فڕۆکەوانی وێنەیی کوردستان',
    clientEn: 'Kurdish Aerial Tech Labs',
    descriptionKu: 'پرینتکردنی فڕۆکەی بێشۆفێری FPV بە ماددەی PETG-CF (Carbon Fiber) کە بەرگەی بەربوونەوە و خێرایی ١٤٠ کلم/س دەگرێت.',
    descriptionEn: 'High-strength Carbon Fiber composite printed frame engineered for high-speed cinema drones and impact absorption.',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
    tags: ['Carbon Fiber', 'Drone Tech', 'PETG-CF', 'High Impact'],
    metricsKu: '٪٤٠ سووکتر لە چوارچێوەی ئالۆمینیۆم',
    metricsEn: '40% Lighter than Aluminum Alloy',
    detailsKu: [
      'بەرگەگری پلەی گەرمی و زەبری بەرز',
      'شێنیشینی تایبەت بۆ کامێرای 4K Cinema',
      'تاقیکردنەوەی لەرزین لە هێڵی هەوای توند'
    ],
    detailsEn: [
      'Tested against high-G acceleration vibratory load',
      'Integrated dampening mounts for 4K Cinema camera',
      'Modular quick-swap motor arms'
    ]
  },
  {
    id: 'proj-3',
    titleKu: 'پرۆتۆتایپی پزیشکی و ئێسکی کەللەسەر بۆ تاقیگەی نەشتەرگەری',
    titleEn: '3D Printed Anatomical Skull Model for Surgical Planning',
    category: 'prototypes',
    categoryLabelKu: 'پرۆتۆتایپی پێشکەوتوو',
    categoryLabelEn: 'Medical Prototype',
    clientKu: 'کۆلێژی پزیشکی زانکۆی سلێمانی',
    clientEn: 'Sulaimani Medical College & Teaching Hospital',
    descriptionKu: 'گۆڕینی داتای CT Scan ی نەخۆشێک بۆ فایلی 3D و پرینتکردنی بە ڕێزینی شەفاف بۆ ڕاهێنانی پێش نەشتەرگەری.',
    descriptionEn: '1:1 scale patient DICOM CT-scan conversion printed in clear resin to assist neurosurgeons in pre-operative trial.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    tags: ['Medical 3D', 'CT Scan Conversion', 'Clear Resin', 'Bio-Precision'],
    metricsKu: '١٠٠٪ گونجانی پێوانەیی لەگەڵ داتای CT Scan',
    metricsEn: '100% Dimensional Accuracy to Scan Data',
    detailsKu: [
      'ڕێزینی شەفاف بە ڕووی لووس',
      'دیاریکردنی دەمارەکان بە ڕەنگی جیاواز',
      'کەمکردنەوەی کاتی نەشتەرگەری بە بڕی ۲ کاتژمێر'
    ],
    detailsEn: [
      'Crystal-clear resin showing internal cranial cavity',
      'Color-highlighted nerve and vascular pathways',
      'Reduced actual OR surgery time by 2 hours'
    ]
  },
  {
    id: 'proj-4',
    titleKu: 'دروستکردنی گێڕی میکانیکی پیشەسازی (Reverse Engineering)',
    titleEn: 'Heavy Industrial Machinery Replacement Gear',
    category: 'industrial',
    categoryLabelKu: 'پیشەسازی و میکانیک',
    categoryLabelEn: 'Reverse Engineering',
    clientKu: 'کارگەی بەرهەمهێنانی چیمەنتۆ - کەرکووک',
    clientEn: 'Kirkuk Cement Production Works',
    descriptionKu: 'سکانکردنی 3D بۆ گێڕێکی شکاو لە هێڵی بەرهەمهێنان و پرینتکردنەوەی بە ماددەی Nylon PA12-CF لە جیاتی هاوردەکردنی بە گران.',
    descriptionEn: '3D scanned and remanufactured heavy-duty conveyor gear printed in Nylon-Carbon Fiber composite within 18 hours.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    tags: ['Nylon PA12', 'Industrial Gear', '3D Scanning', '24h Delivery'],
    metricsKu: 'ڕاگرتنی زیانی ۱۰,۰۰۰$ لە کارگەدا',
    metricsEn: 'Prevented $10,000 Production Line Downtime',
    detailsKu: [
      'پرینت و گەیاندن لە ماوەی ١٨ کاتژمێردا',
      'تەواو بەرگەگری لێكخشاندن و ڕۆنی پیشەسازی',
      'تاقیکردنەوەی بارستایی ١,٥٠٠ نیوتن'
    ],
    detailsEn: [
      'Print & installation inside 18 hours total',
      'High resistance to friction and oil/grease',
      'Torque tested up to 1,500 N-m load'
    ]
  },
  {
    id: 'proj-5',
    titleKu: 'فیگەری کارەکتەری دەستی بە بۆیاخی ئایربراش',
    titleEn: 'Hand-Painted Anime & Collector Statue',
    category: 'figures',
    categoryLabelKu: 'فیگەر و هونەری',
    categoryLabelEn: 'Art & Figures',
    clientKu: 'خاوەن کۆڵێکشن و گەلەری دهۆک',
    clientEn: 'Duhok Collectors Gallery',
    descriptionKu: 'پرینتکردنی فیگەرێکی 40cm بە ڕێزینی 12K SLA، پاشان لووسکردن و بۆیاخکردنی دەستی بە ڕەنگی ئایربراش.',
    descriptionEn: '40cm high-detail custom resin sculpture printed at 25 microns, hand-sanded, primed, and airbrush painted.',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    tags: ['Anime Figure', 'SLA 12K', 'Hand Painted', 'Airbrush'],
    metricsKu: 'پلەی بەرزی وردبینی لە دێتاڵە بچووکەکاندا',
    metricsEn: 'Masterpiece Grade Collector Detail',
    detailsKu: [
      'پرینتی زۆر وردی قژ و جلوبەرگ',
      'بۆیاخ بە ڕەنگی Acrylic metallic',
      'بۆکس و پەکەیجی تایبەت بە دیاگرام'
    ],
    detailsEn: [
      'Zero layer line micro-texturing on garments',
      'Custom metallic multi-layer lacquer paint',
      'Custom padded wooden collector box'
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter-print',
    nameKu: 'پەکەیج پرۆتۆتایپ (Maker & Hobbyist)',
    nameEn: 'Maker & Hobby Prototype Package',
    taglineKu: 'بۆ خوێندکاران، داهێنەران و پرۆتۆتایپی ئاسایی',
    taglineEn: 'Perfect for students, hobbyists, and quick single-part tests',
    priceUSD: 25,
    featuresKu: [
      'پرینتکردن تا 200 گرام ماددەی PLA/PETG',
      'دابینکردنی فایلی STL یان وەرگرتنی لە بەکارهێنەر',
      'کوالێتی Standard (0.2mm Layer Height)',
      'پاککردنەوەی Support بەخۆڕایی',
      'گەیاندن بۆ هەولێر، سلێمانی و دهۆک'
    ],
    featuresEn: [
      'Up to 200g of high-grade PLA/PETG filament',
      'Free STL file inspection & slicing check',
      'Standard 0.2mm resolution printing',
      'Free support material removal & cleanup',
      'Doorstep delivery in Erbil, Sulaimani & Duhok'
    ]
  },
  {
    id: 'pro-engineering',
    nameKu: 'پەکەیج ئەندازیاری و پیشەسازی (Pro Engineering)',
    nameEn: 'Pro Engineering & Resin Suite',
    taglineKu: 'بۆ کۆمپانیاکان، نوسینگەکانی تەلارسازی و کاری زۆر ورد',
    taglineEn: 'Ideal for architectural scale models, SLA resin & Carbon Fiber',
    priceUSD: 120,
    popular: true,
    featuresKu: [
      'پرینت تا 1,000 گرام (PLA/PETG/ABS/Resin/Carbon)',
      'چاکسازی فایلی 3D CAD و پشکنینی Tolerance',
      'کوالێتی High Detail (0.1mm - 25 Micron Resin)',
      'پرینتی خێرا لە ماوەی ٢٤ کاتژمێردا (Express Priority)',
      'لووسکردن و Primer ی سەرەتایی'
    ],
    featuresEn: [
      'Up to 1,000g high-grade Carbon Fiber/SLA Resin',
      '3D CAD File repair & mechanical tolerance fit',
      'Ultra Fine 0.1mm / 25-micron layer detail',
      '24-Hour Express printer queue priority',
      'Surface sanding & smooth primer coat included'
    ]
  },
  {
    id: 'industrial-batch',
    nameKu: 'پەکەیجی بەرهەمهێنانی گشتگیر (Industrial Batch)',
    nameEn: 'Industrial Series & Batch Production',
    taglineKu: 'بۆ دروستکردنی زنجیرەیی یان ماکێتی گەورەی شار و تاوەرەکان',
    taglineEn: 'For series manufacturing, custom enclosures, and urban scale models',
    priceUSD: 450,
    featuresKu: [
      'پرینتی دەستەیی (Batch Printing) تا 50+ پارچە',
      'دیزاینی کامل لە سەرەتاوە بە SolidWorks/Fusion360',
      'بۆیاخی ئایربراش و تەواوکردنی ڕەنگی تایبەت',
      'تێستکردنی فیزیكی و بڕوانامەی کوالێتی ماددە',
      'پشتیوانی ڕاوێژکاری ئەندازیاری ڕاستەوخۆ'
    ],
    featuresEn: [
      'Batch production runs up to 50+ identical units',
      'Full custom 3D CAD design service included',
      'Airbrush custom painting & metallic coat finish',
      'Stress test verification & material certificate',
      'Dedicated engineering consultant on-call'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    nameKu: 'ئەندازیار ڕێباز ئەحمەد',
    nameEn: 'Eng. Rebaz Ahmed',
    roleKu: 'بەڕێوەبەری پڕۆژە لە تاوەری جیهان',
    roleEn: 'Lead Project Architect',
    companyKu: 'نوسینگەی ئەندازیاری هەولێر',
    companyEn: 'Erbil Architectural Bureau',
    contentKu: 'ماکێتی تەلارسازی پڕۆژەکەی ئێمەیان لە ماوەی ٤ ڕۆژدا بە بەرزترین کوالێتی و رووناکی LED دروستکرد. کڕیارەکانمان زۆر سه‌رسام ببوون بە خزمەتگوزارییان.',
    contentEn: 'They delivered our complex building scale model with embedded LED lighting in just 4 days. Exceptional precision and speed in Erbil.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-2',
    nameKu: 'دکتۆرە بێریڤان سەباح',
    nameEn: 'Dr. Berivan Sabah',
    roleKu: 'پزیشکی نەشتەرگەری',
    roleEn: 'Consultant Neurosurgeon',
    companyKu: 'نەخۆشخانەی فێرکاری سلێمانی',
    companyEn: 'Sulaymaniyah Surgical Center',
    contentKu: 'پرینتکردنی مۆدێلی کەللەسەری نەخۆش بە ڕێزینی شەفاف یارمەتی داین نەشتەرگەرییەکی قورس بە سەرکەوتوویی بکەین. سوپاس بۆ کاتپێوەبوونیان.',
    contentEn: 'The transparent SLA resin 3D print of our patient skull CT-scan allowed us to plan a crucial surgery flawlessly. Highly recommended.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-3',
    nameKu: 'کاک بڵند مستەفا',
    nameEn: 'Bland Mustafa',
    roleKu: 'خاوەن کارگەی ڕێناس',
    roleEn: 'Factory Manager',
    companyKu: 'تۆڕی پیشەسازی دهۆک',
    companyEn: 'Duhok Industrial Zone',
    contentKu: 'گێڕی کارگەکەم شقابوو و هێڵی بەرهەمهێنان وەستابوو. لە ماوەی کەمتر لە ۲٤ کاتژمێردا پارچەکەیان بۆ پرینتکردم بە Carbon Fiber و کارگەکە دەستیپێکردەوە!',
    contentEn: 'When our production gear snapped, Kurd3D reverse engineered and 3D printed a Carbon-Fiber replacement within 24 hours. Saved our factory thousands.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5
  }
];

export const MOCK_PRINTER_FARM: PrinterStatus[] = [
  {
    id: 'p-1',
    name: 'Bambu Lab X1-Carbon #1',
    type: 'FDM High-Speed',
    status: 'printing',
    currentJobName: 'Drone_Arm_PA12_CF.stl',
    progressPercent: 78,
    nozzleTemp: 280,
    bedTemp: 90,
    timeRemainingMinutes: 34,
    material: 'PETG-Carbon Fiber'
  },
  {
    id: 'p-2',
    name: 'Formlabs Form 3+ #1',
    type: 'SLA Ultra Resin',
    status: 'printing',
    currentJobName: 'Medical_Jaw_Surgical_Guide.form',
    progressPercent: 62,
    nozzleTemp: 35,
    bedTemp: 0,
    timeRemainingMinutes: 110,
    material: 'BioClear Dental Resin'
  },
  {
    id: 'p-3',
    name: 'Prusa MK4 Workhorse',
    type: 'FDM Precision',
    status: 'printing',
    currentJobName: 'Arch_Facade_Module_A.gcode',
    progressPercent: 91,
    nozzleTemp: 215,
    bedTemp: 60,
    timeRemainingMinutes: 12,
    material: 'PLA+ Matt Black'
  },
  {
    id: 'p-4',
    name: 'Elegoo Saturn 3 Ultra (12K)',
    type: 'SLA Resin Large',
    status: 'idle',
    currentJobName: 'Awaiting_Queue',
    progressPercent: 100,
    nozzleTemp: 25,
    bedTemp: 0,
    timeRemainingMinutes: 0,
    material: 'ABS-Like Grey Resin'
  }
];

export const MOCK_DASHBOARD_STATS = {
  totalPrintedGrams: 148500,
  activeJobsInQueue: 14,
  completedProjectsCount: 520,
  printerFarmUptimePercent: 99.4,
  recentOrders: [
    { id: '3DP-8801', client: 'کۆمپانیای ئاسۆ', material: 'PLA+ Black', weight: '340g', status: 'پرینتکرا (Completed)', time: 'ئەمڕۆ' },
    { id: '3DP-8802', client: 'د. ئارام عوسمان', material: 'Bio Resin', weight: '120g', status: 'لە پرینتدایە (Printing)', time: 'ئەمڕۆ' },
    { id: '3DP-8803', client: 'نوسینگەی تەلارسازی', material: 'PETG White', weight: '850g', status: 'لە کاردایە (Processing)', time: 'دوێنێ' },
    { id: '3DP-8804', client: 'کارگەی جیهان', material: 'Carbon Fiber', weight: '420g', status: 'چاوەڕوانکراو (Queued)', time: '٢ ڕۆژ پێشتر' }
  ]
};
