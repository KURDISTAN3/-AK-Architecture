import { ServiceItem, PortfolioProject, PricingPlan, Testimonial, PrinterStatus } from '../types';
import mechanicalPartImg from '../assets/images/mechanical_part_1786002770177.jpg';
import archCadMonitorImg from '../assets/images/arch_cad_monitor_1785658482903.jpg';
import archCityModelsImg from '../assets/images/arch_city_models_1786002903946.jpg';
import medicalDentalResinImg from '../assets/images/medical_dental_resin_1786003281904.jpg';
import printerCarModelImg from '../assets/images/printer_car_model_1786003801568.jpg';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fdm-printing',
    titleKu: 'پرینتی پیشەسازی و میکانیکی زۆر ورد (Industrial & Mechanical)',
    titleAr: 'طباعة ثلاثية الأبعاد صناعية وميكانيكية عالية الدقة',
    titleEn: 'Industrial & Mechanical High-Precision 3D Printing',
    descriptionKu: 'پرینتکردنی پارچەی میکانیکی پیشەسازی، پرۆتۆتایپ، گێڕ و برێکێت بە ماددەی زۆر بەهێزی PLA, PETG, ABS, TPU و Carbon Fiber.',
    descriptionAr: 'طباعة الأجزاء الميكانيكية الصناعية، النماذج الأولية، التروس والحوامل باستخدام مواد عالية القوة مثل PLA و PETG و ABS و Carbon Fiber.',
    descriptionEn: 'Industrial-grade additive manufacturing for high-precision mechanical components, engineering prototypes, gears, and durable brackets.',
    iconName: 'Printer',
    badgeKu: 'پیشەسازی و میکانیک',
    badgeAr: 'صناعي وميكانيكي',
    badgeEn: 'Industrial Mechanical',
    image: mechanicalPartImg,
    featuresKu: [
      'رووبەری پرینت تا 350x350x400 mm بە وردبینی بەرز',
      'بەرگەگری زەبر و پلەی گەرمی لەرادەبەدەر (Nylon/Carbon/ABS)',
      'تەواوکردنی زوو لە ماوەی ٢٤ کاتژمێردا بۆ هەموو بڕێک',
      'پرینتی فرەڕەنگ و چەند ماددەیی پیشەسازی (Bambu AMS)'
    ],
    featuresAr: [
      'حجم طباعة كبير يصل إلى 350x350x400 مم بدقة عالية',
      'مقاومة ممتازة للصدمات ودرجات الحرارة العالية (Nylon/Carbon/ABS)',
      'تسليم سريع خلال 24 ساعة للطلبات العاجلة',
      'طباعة متعددة الألوان والمواد الصناعية (Bambu AMS)'
    ],
    featuresEn: [
      'Large Build Volume up to 350x350x400 mm',
      'High-impact & temperature resistance (Nylon/Carbon/ABS)',
      'Rapid 24-Hour Express turnaround for batch orders',
      'Multi-color & multi-material capability'
    ],
    techStack: ['Bambu Lab X1-C', 'Prusa MK4', 'PLA+', 'PETG-CF', 'PA12-CF', 'ABS/ASA']
  },
  {
    id: 'sla-resin',
    titleKu: 'پرینتی زۆر وردی پزیشکی و ددان (Medical & Dental)',
    titleAr: 'طباعة طبية وللأسنان فائقة الدقة (SLA Resin)',
    titleEn: 'Medical & Dental High-Precision 3D Printing',
    descriptionKu: 'پرینتکردنی زۆر وردی مۆدێلی ددان، ڕێنمای نەشتەرگەری (Surgical Guide)، قالب و پرۆستێتیک بە ڕێزینی پزیشکی و گونجاو لەگەڵ جەستە (Biocompatible Resin).',
    descriptionAr: 'طباعة عالية الدقة لنماذج الفك والأسنان، أدلة الجراحة، والقوالب باستخدام راتنج طبي حيوي معتمد (Biocompatible Resin).',
    descriptionEn: 'Medical-grade ultra-precision SLA 3D printing for dental jaw models, surgical guides, clear aligners, and biocompatible prosthetics.',
    iconName: 'Sparkles',
    badgeKu: 'کاری پزیشکی و ددان',
    badgeAr: 'طبي وطب أسنان',
    badgeEn: 'Medical & Dental Grade',
    image: medicalDentalResinImg,
    featuresKu: [
      'پرینتکردنی مۆدێلی ددان و فەک بە وردبینی 8K / 12K',
      'ڕێزینی گونجاو لەگەڵ جەستە (Biocompatible Medical Resin)',
      'دروستکردنی ڕێنمای نەشتەرگەری (Surgical Guides) و قالب',
      'تەواوکردنی خێرا بۆ تاقیگە و کلینیکەکانی ددان'
    ],
    featuresAr: [
      'طباعة نماذج الأسنان والفك بدقة 8K / 12K',
      'راتنج طبي معتمد متوافق مع الجسم البشري',
      'صناعة الأدلة الجراحية (Surgical Guides) والقوالب',
      'تسليم سريع لعيادات ومختبرات الأسنان'
    ],
    featuresEn: [
      'Ultra-precise 8K/12K dental jaw and arch models',
      'Biocompatible medical-grade certified resin materials',
      'High-accuracy surgical guides and aligner molds',
      'Express turnaround for dental labs and clinics'
    ],
    techStack: ['Dental 8K SLA Printer', 'Biocompatible Resin', 'Formlabs Form 3B+', 'UV Curing Lab']
  },
  {
    id: 'cad-design',
    titleKu: 'دیزاینی 3D CAD و مۆدێلسازی ئەندازیاری',
    titleAr: 'تصميم 3D CAD والنمذجة الهندسيّة',
    titleEn: 'Custom 3D CAD Modeling & Engineering',
    descriptionKu: 'گۆڕینی بیرۆکە، وێنە، یان پێوانەی دەستی بۆ فایلی 3D (STL/STEP) بۆ پرینتکردن یان دروستکردنی پارچە.',
    descriptionAr: 'تحويل الأفكار والمخططات اليدوية أو الأجزاء المكسورة إلى ملفات 3D قابلة للطباعة والتصنيع (STL/STEP).',
    descriptionEn: 'Transform sketches or physical specs into production-ready 3D CAD models optimized for additive manufacturing.',
    iconName: 'Box',
    badgeKu: 'دیزاینی ئەندازیاری',
    badgeAr: 'تصميم هندسي',
    badgeEn: 'CAD Engineering',
    image: archCadMonitorImg,
    featuresKu: [
      'گۆڕینی بیرۆکە بۆ فایلی STL / STEP / OBJ',
      'پێوانەکردنی وردی پارچەی شکاو (Reverse Engineering)',
      'گونجاندن بۆ پرینت (3D Print Optimization)',
      'شیکاری فشاری پارچە (FEA Mechanical Stress)'
    ],
    featuresAr: [
      'تحويل الأفكار إلى ملفات STL / STEP / OBJ',
      'الهندسة العكسية وقياس الأجزاء المكسورة بدقة',
      'تحسين التصميم للطباعة ثلاثية الأبعاد',
      'تحليل الإجهاد الميكانيكي (FEA)'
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
    titleAr: 'النماذج والمجسمات المعمارية (Scale Models)',
    titleEn: 'Architectural & Urban Scale Models',
    descriptionKu: 'دروستکردنی ماکێتی پڕۆژەی تەلارسازی، تاوەر، و گوندەکان بە شێوازی پرینتی سێ ڕەهەندی و ڕووناكی LED.',
    descriptionAr: 'صناعة مجسمات معمارية دقيقة للمباني، الأبراج والمشاريع السكنية مع إضاءة LED مدمجة.',
    descriptionEn: 'Physical scale models for architectural firms, real estate developments, and urban engineering projects.',
    iconName: 'Layers',
    badgeKu: 'ماکێتی تەلارسازی',
    badgeAr: 'مجسمات معمارية',
    badgeEn: 'Architectural Scale',
    image: archCityModelsImg,
    featuresKu: [
      'ماکێتی زۆر وردی بیناو تاوەرەکان',
      'دروستکردنی بەش بە بەش بۆ گواستنەوەی ئاسان',
      'زیادکردنی ڕووناكی LED و داری ماکێت',
      'شۆکەیس و شووشەی پاراستن'
    ],
    featuresAr: [
      'مجسمات دقيقة للمباني والأبراج والمعالم',
      'تجميع معياري يسهل عملية النقل والتجميع',
      'أنظمة إضاءة LED مدمجة وأشجار مصغرة',
      'صناديق عرض أكريليك مخصصة للحماية'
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
    titleAr: 'إعادة تصنيع القطع المكسورة والنادرة',
    titleEn: 'Spare Part Replication & Scanning',
    descriptionKu: 'پێوانەکردن و سکانکردنی 3D بۆ ئەو پارچە میکانیکی و ئۆتۆمبێلانەی لە بازاڕدا دەستناکەون.',
    descriptionAr: 'مسح ثلاثي الأبعاد وإعادة تصنيع أجزاء السيارات والآلات النادرة أو المفقودة من السوق.',
    descriptionEn: 'Recreate discontinued or broken automotive and industrial components using 3D scanning and carbon-fiber printing.',
    iconName: 'Cpu',
    badgeKu: 'پارچەی دەگمەن',
    badgeAr: 'قطع نادرة ومكسورة',
    badgeEn: 'Reverse Engineer',
    image: printerCarModelImg,
    featuresKu: [
      'سکانکردنی سێ ڕەهەندی بە 3D Scanner',
      'پرینتکردن بە ماددەی زۆر بەهێزی Nylon / Carbon',
      'تەواو گونجاو لەگەڵ ژمارەی ئۆریجیناڵ',
      'تەقە و گێڕی میکانیکی قورس'
    ],
    featuresAr: [
      'مسح ضوئي ثلاثي الأبعاد عالي الدقة (3D Scan)',
      'طباعة بألياف الكربون والنايلون القوي',
      'تطابق أبعاد بنسبة 100% مع القطعة الأصلية',
      'تصنيع التروس والمقابض والمحولات الصناعية'
    ],
    featuresEn: [
      'High-resolution handheld 3D laser scan',
      'Re-manufacture with Carbon Fiber Nylon',
      '100% Dimensional accuracy match',
      'Custom gears, brackets, and clips'
    ],
    techStack: ['Revopoint 3D Scan', 'PA12-CF', 'Polycarbonate', 'Micrometer']
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-1',
    titleKu: 'ماکێتی تەلارسازی تاوەری ئیمپایەر و شاری خەونەکان',
    titleAr: 'مجسم معمارية لأبراج إمباير ومدينة الأحلام',
    titleEn: 'Empire World Architectural Complex Scale Model',
    category: 'architectural',
    categoryLabelKu: 'ماکێتی تەلارسازی',
    categoryLabelAr: 'مجسم معماري',
    categoryLabelEn: 'Architectural Model',
    clientKu: 'کۆمپانیای ئەندازیاری زاخرۆس',
    clientAr: 'مجموعة زاگروس الهندسية - أربيل',
    clientEn: 'Zagros Engineering Group - Erbil',
    descriptionKu: 'دروستکردنی ماکێتێکی گەورەی 1:200ی تاوەرەکانی نیشتەجێبوون لە هەولێر بە پرینتی سێ ڕەهەندی FDM/SLA و رووناکی LED.',
    descriptionAr: 'صناعة مجسم معماري مقياس 1:200 لمجمع أبراج سكنية في أربيل باستخدام طباعة 3D وإضاءة LED مدمجة.',
    descriptionEn: 'Full 1:200 scale physical model of a multi-tower residential complex using SLA resin facades and integrated LED wiring.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    tags: ['Architecture', 'SLA Resin', '1:200 Scale', 'LED System'],
    metricsKu: '١٢٠ کاتژمێر پرینتی بەردەوام بە بێ هەڵە',
    metricsAr: '120 ساعة طباعة مستمرة بدقة متناهية',
    metricsEn: '120 Hours Continuous Print Accuracy',
    detailsKu: [
      'زیاتر لە ٤٠ پارچەی سەربەخۆ کە بە وردی بەستراونەتەوە',
      'تایبەتمەندی ڕووناكی شەوانە لەناو جامی ئاوێنەیی',
      'دروستکردنی بنکە و داری دەوروبەر بە 3D Print'
    ],
    detailsAr: [
      'أكثر من 40 قطعة معيارية مطبوعة ومجمعة بدقة',
      'نظام إضاءة ليلي داخلي مدمج',
      'تصميم المساحات الخضراء والسيارات المصغرة'
    ],
    detailsEn: [
      'Over 40 modular interlocking printed sections',
      'Interactive internal night illumination',
      'Custom landscaping & micro vehicle miniatures'
    ]
  },
  {
    id: 'proj-2',
    titleKu: 'چوارچێوە و پێکهاتەی Carbon Fiber بۆ ئامێری پیشەسازی',
    titleAr: 'هيكل وقاعدة من ألياف الكربون للآلات الصناعية',
    titleEn: 'Custom Carbon-Fiber Industrial Robot Chassis & Frame',
    category: 'industrial',
    categoryLabelKu: 'پیشەسازی و میکانیک',
    categoryLabelAr: 'عنصر صناعي',
    categoryLabelEn: 'Industrial Component',
    clientKu: 'تیمی ئەندازیاری و پیشەسازی کوردستان',
    clientAr: 'مختبرات التكنولوجيا الصناعية في كوردستان',
    clientEn: 'Kurdish Industrial Tech Labs',
    descriptionKu: 'پرینتکردنی چوارچێوە و پارچەی میکانیکی ئامێر بە ماددەی PETG-CF (Carbon Fiber) کە بەرگەی بەربوونەوە، زەبر و هێزی زۆر دەگرێت.',
    descriptionAr: 'طباعة هيكل ميكانيكي عالي القوة بمادة PETG-CF (ألياف الكربون) المقاومة للصدمات والإجهاد الميكانيكي.',
    descriptionEn: 'High-strength Carbon Fiber composite printed frame engineered for heavy industrial machinery and impact absorption.',
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
    tags: ['Carbon Fiber', 'Industrial Tech', 'PETG-CF', 'High Impact'],
    metricsKu: '٪٤٠ سووکتر لە چوارچێوەی ئالۆمینیۆم',
    metricsAr: 'أخف بنسبة 40% من سبيكة الألومنيوم',
    metricsEn: '40% Lighter than Aluminum Alloy',
    detailsKu: [
      'بەرگەگری پلەی گەرمی و زەبری بەرز',
      'شێنیشینی تایبەت بۆ پارچە میکانیکییە خێراکان',
      'تاقیکردنەوەی لەرزین لە هێڵی کارکردنی قورس'
    ],
    detailsAr: [
      'مقاومة ممتازة للحرارة والاهتزازات العالية',
      'قواعد تثبيت مدمجة للأجزاء الميكانيكية السريعة',
      'اختبار الصلابة والمقاومة في بيئة صناعية شاقة'
    ],
    detailsEn: [
      'Tested against high-G acceleration vibratory load',
      'Integrated dampening mounts for high-speed components',
      'Modular quick-swap structural arms'
    ]
  },
  {
    id: 'proj-3',
    titleKu: 'پرۆتۆتایپی پزیشکی و ئێسکی کەللەسەر بۆ تاقیگەی نەشتەرگەری',
    titleAr: 'نموذج جمجمة طبي ثلاثي الأبعاد لتخطيط العمليات الجراحية',
    titleEn: '3D Printed Anatomical Skull Model for Surgical Planning',
    category: 'prototypes',
    categoryLabelKu: 'پرۆتۆتایپی پێشکەوتوو',
    categoryLabelAr: 'نموذج طبي أولي',
    categoryLabelEn: 'Medical Prototype',
    clientKu: 'کۆلێژی پزیشکی زانکۆی سلێمانی',
    clientAr: 'كلية الطب ومستشفى السليمانية التعليمي',
    clientEn: 'Sulaimani Medical College & Teaching Hospital',
    descriptionKu: 'گۆڕینی داتای CT Scan ی نەخۆشێک بۆ فایلی 3D و پرینتکردنی بە ڕێزینی شەفاف بۆ ڕاهێنانی پێش نەشتەرگەری.',
    descriptionAr: 'تحويل المفراس الحلزوني (CT Scan) للمريض إلى نموذج ثلاثي الأبعاد براتنج شفاف لمساعدة جراحي الأعصاب قبل العملية.',
    descriptionEn: '1:1 scale patient DICOM CT-scan conversion printed in clear resin to assist neurosurgeons in pre-operative trial.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    tags: ['Medical 3D', 'CT Scan Conversion', 'Clear Resin', 'Bio-Precision'],
    metricsKu: '١٠٠٪ گونجانی پێوانەیی لەگەڵ داتای CT Scan',
    metricsAr: 'تطابق أبعاد بنسبة 100% مع بيانات المفراس',
    metricsEn: '100% Dimensional Accuracy to Scan Data',
    detailsKu: [
      'ڕێزینی شەفاف بە ڕووی لووس',
      'دیاریکردنی دەمارەکان بە ڕەنگی جیاواز',
      'کەمکردنەوەی کاتی نەشتەرگەری بە بڕی ۲ کاتژمێر'
    ],
    detailsAr: [
      'راتنج كريستالي شفاف يوضح التجويف الداخلي للجمجمة',
      'تحديد المسارات العصبية والدموية بألوان مميزة',
      'تقليل زمن الجراحة الفعلية بمقدار ساعتين'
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
    titleAr: 'تصنيع تروس ميكانيكية صناعية ثقيلة (هندسة عكسية)',
    titleEn: 'Heavy Industrial Machinery Replacement Gear',
    category: 'industrial',
    categoryLabelKu: 'پیشەسازی و میکانیک',
    categoryLabelAr: 'هندسة عكسية',
    categoryLabelEn: 'Reverse Engineering',
    clientKu: 'کارگەی بەرهەمهێنانی چیمەنتۆ - کەرکووک',
    clientAr: 'معمل إنتاج الأسمنت - كركوك',
    clientEn: 'Kirkuk Cement Production Works',
    descriptionKu: 'سکانکردنی 3D بۆ گێڕێکی شکاو لە هێڵی بەرهەمهێنان و پرینتکردنەوەی بە ماددەی Nylon PA12-CF لە جیاتی هاوردەکردنی بە گران.',
    descriptionAr: 'مسح ضوئي 3D وترس مكسور وإعادة طباعته بمادة النايلون مع ألياف الكربون خلال 18 ساعة فقط.',
    descriptionEn: '3D scanned and remanufactured heavy-duty conveyor gear printed in Nylon-Carbon Fiber composite within 18 hours.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    tags: ['Nylon PA12', 'Industrial Gear', '3D Scanning', '24h Delivery'],
    metricsKu: 'ڕاگرتنی زیانی ۱۰,۰۰۰$ لە کارگەدا',
    metricsAr: 'توفير خسارة 10,000$ ناتجة عن توقف خط الإنتاج',
    metricsEn: 'Prevented $10,000 Production Line Downtime',
    detailsKu: [
      'پرینت و گەیاندن لە ماوەی ١٨ کاتژمێردا',
      'تەواو بەرگەگری لێكخشاندن و ڕۆنی پیشەسازی',
      'تاقیکردنەوەی بارستایی ١,٥٠٠ نیوتن'
    ],
    detailsAr: [
      'الطباعة والتركيب في غضون 18 ساعة فقط',
      'مقاومة فائقة للاحتكاك والزيوت الصناعية',
      'اختبار عزم الدوران حتى 1,500 نيوتن متر'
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
    titleAr: 'مجسم شخصية فنية ملونة يدوياً بتقنية الإيربرش',
    titleEn: 'Hand-Painted Anime & Collector Statue',
    category: 'figures',
    categoryLabelKu: 'فیگەر و هونەری',
    categoryLabelAr: 'فنون ومجسمات',
    categoryLabelEn: 'Art & Figures',
    clientKu: 'خاوەن کۆڵێکشن و گەلەری دهۆک',
    clientAr: 'معرض دهوك للمقتنيات الفنية',
    clientEn: 'Duhok Collectors Gallery',
    descriptionKu: 'پرینتکردنی فیگەرێکی 40cm بە ڕێزینی 12K SLA، پاشان لووسکردن و بۆیاخکردنی دەستی بە ڕەنگی ئایربراش.',
    descriptionAr: 'طباعة تمثال بطول 40 سم بدقة 12K SLA، ثم التنعيم والتلوين اليدوي الاحترافي.',
    descriptionEn: '40cm high-detail custom resin sculpture printed at 25 microns, hand-sanded, primed, and airbrush painted.',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    tags: ['Anime Figure', 'SLA 12K', 'Hand Painted', 'Airbrush'],
    metricsKu: 'پلەی بەرزی وردبینی لە دێتاڵە بچووکەکاندا',
    metricsAr: 'تفاصيل فائقة الدقة لعشاق المقتنيات الفاخرة',
    metricsEn: 'Masterpiece Grade Collector Detail',
    detailsKu: [
      'پرینتی زۆر وردی قژ و جلوبەرگ',
      'بۆیاخ بە ڕەنگی Acrylic metallic',
      'بۆکس و پەکەیجی تایبەت بە دیاگرام'
    ],
    detailsAr: [
      'طباعة فائقة الدقة لتفاصيل الشعر والملابس',
      'طلاء ميتاليك متعدد الطبقات بألوان الأكريليك',
      'صندوق خشبي مخصص لحفظ المجسم'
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
    nameKu: 'پەکەیج پرۆتۆتایپی بچووک (50 Gram PLA)',
    nameAr: 'باقة النماذج الصغيرة (50 غرام PLA)',
    nameEn: 'Small Prototype Package (50g PLA)',
    taglineKu: 'بۆ خوێندکاران، داهێنەران و پارچەی بچووک',
    taglineAr: 'مثالية للطلاب، الهواة، والقطع الصغيرة',
    taglineEn: 'Perfect for students, hobbyists, and small test parts',
    priceUSD: 25,
    featuresKu: [
      'پرینتکردن تا 50 گرام ماددەی Premium PLA ($0.50/g)',
      'پشکنینی فایلی STL و دابینکردنی سەلامەتی پرینت',
      'کوالێتی High Precision (0.2mm - 0.1mm)',
      'پاککردنەوەی Support بەخۆڕایی',
      'گەیاندن بۆ هەولێر، سلێمانی و دهۆک'
    ],
    featuresAr: [
      'طباعة حتى 50 غرام من مادة PLA الممتازة (بسعر $0.50/غرام)',
      'فحص ملف STL مجاناً وضمان سلامة الطباعة',
      'دقة طباعة عالية (0.2 مم - 0.1 مم)',
      'إزالة الدعامات (Support) مجاناً',
      'توصيل إلى أربيل، السليمانية ودهوك'
    ],
    featuresEn: [
      'Up to 50g of premium PLA filament ($0.50/gram rate)',
      'Free STL file inspection & slicing check',
      'High Precision 0.2mm / 0.1mm layer height',
      'Free support material removal & cleanup',
      'Doorstep delivery in Erbil, Sulaimani & Duhok'
    ]
  },
  {
    id: 'pro-engineering',
    nameKu: 'پەکەیج ناوەند (200 Gram PLA)',
    nameAr: 'الباقة القياسية (200 غرام PLA)',
    nameEn: 'Standard Model Package (200g PLA)',
    taglineKu: 'بۆ کۆمپانیاکان، نوسینگەکانی تەلارسازی و ماکێت',
    taglineAr: 'مثالية للمكاتب المعمارية والمشاريع الهندسية',
    taglineEn: 'Ideal for architectural scale models and engineering parts',
    priceUSD: 100,
    popular: true,
    featuresKu: [
      'پرینت تا 200 گرام ماددەی Premium PLA ($0.50/g)',
      'چاکسازی فایلی 3D CAD و پشکنینی Tolerance',
      'کوالێتی Ultra High Detail (0.1mm Layer)',
      'پرینتی خێرا لە ماوەی ٢٤ کاتژمێردا (Express Priority)',
      'لووسکردن و تەواوکردنی ڕووکار'
    ],
    featuresAr: [
      'طباعة حتى 200 غرام من مادة PLA الممتازة (بسعر $0.50/غرام)',
      'إصلاح ملفات 3D CAD وفحص التوافق الميكانيكي',
      'دقة عالية جداً (0.1 مم)',
      'أولوية طباعة سريعة خلال 24 ساعة (Express)',
      'تنعيم وصنفرة السطح مجاناً'
    ],
    featuresEn: [
      'Up to 200g of premium PLA filament ($0.50/gram rate)',
      '3D CAD File repair & mechanical tolerance fit',
      'Ultra Fine 0.1mm layer detail',
      '24-Hour Express printer queue priority',
      'Surface sanding & finishing included'
    ]
  },
  {
    id: 'industrial-batch',
    nameKu: 'پەکەیجی گەورە (1,000 Gram PLA Batch)',
    nameAr: 'الباقة الكبيرة (1,000 غرام PLA)',
    nameEn: 'Large Batch Package (1,000g PLA)',
    taglineKu: 'بۆ دروستکردنی دەستەیی یان ماکێتی گەورەی شار و تاوەرەکان',
    taglineAr: 'للتصنيع بالكميات أو المجسمات المعمارية الكبيرة',
    taglineEn: 'For series manufacturing, custom enclosures, and large architectural models',
    priceUSD: 500,
    featuresKu: [
      'پرینت تا 1,000 گرام (1 KG) ماددەی PLA ($0.50/g)',
      'دیزاینی کامل لە سەرەتاوە بە SolidWorks/Fusion360',
      'بۆیاخی دەستی و تەواوکردنی ڕەنگی تایبەت',
      'تێستکردنی فیزیكی و بڕوانامەی کوالێتی ماددە',
      'پشتیوانی ڕاوێژکاری ئەندازیاری ڕاستەوخۆ'
    ],
    featuresAr: [
      'طباعة حتى 1,000 غرام (1 كغم) من مادة PLA ($0.50/غرام)',
      'خدمة تصميم 3D CAD كاملة بواسطة SolidWorks / Fusion360',
      'تنعيم وتلوين يدوية حسب الطلب',
      'اختبارات الجودة والمتانة الميكانيكية',
      'استشارة هندسية مباشرة ومتابعة فورية'
    ],
    featuresEn: [
      'Up to 1,000g (1 KG) premium PLA filament ($0.50/gram rate)',
      'Full custom 3D CAD design service included',
      'Custom finishing & airbrush paint available',
      'Dimensional accuracy verification',
      'Dedicated engineering consultant on-call'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    nameKu: 'ئەندازیار ڕێباز ئەحمەد',
    nameAr: 'المهندس ريباز أحمد',
    nameEn: 'Eng. Rebaz Ahmed',
    roleKu: 'بەڕێوەبەری پڕۆژە لە تاوەری جیهان',
    roleAr: 'مدير المشاريع المعمارية',
    roleEn: 'Lead Project Architect',
    companyKu: 'نوسینگەی ئەندازیاری هەولێر',
    companyAr: 'المكتب الهندسي في أربيل',
    companyEn: 'Erbil Architectural Bureau',
    contentKu: 'ماکێتی تەلارسازی پڕۆژەکەی ئێمەیان لە ماوەی ٤ ڕۆژدا بە بەرزترین کوالێتی و رووناکی LED دروستکرد. کڕیارەکانمان زۆر سه‌رسام ببوون بە خزمەتگوزارییان.',
    contentAr: 'قاموا بتسليم مجسم مشروعنا المعماري مع إضاءة LED مدمجة خلال 4 أيام فقط وبأعلى جودة. دقة واحترافية عالية في أربيل.',
    contentEn: 'They delivered our complex building scale model with embedded LED lighting in just 4 days. Exceptional precision and speed in Erbil.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-2',
    nameKu: 'دکتۆرە بێریڤان سەباح',
    nameAr: 'الدكتورة بيريڤان صباح',
    nameEn: 'Dr. Berivan Sabah',
    roleKu: 'پزیشکی نەشتەرگەری',
    roleAr: 'استشارية جراحة الأعصاب',
    roleEn: 'Consultant Neurosurgeon',
    companyKu: 'نەخۆشخانەی فێرکاری سلێمانی',
    companyAr: 'مستشفى السليمانية التعليمي',
    companyEn: 'Sulaymaniyah Surgical Center',
    contentKu: 'پرینتکردنی مۆدێلی کەللەسەری نەخۆش بە ڕێزینی شەفاف یارمەتی داین نەشتەرگەرییەکی قورس بە سەرکەوتوویی بکەین. سوپاس بۆ کاتپێوەبوونیان.',
    contentAr: 'طباعة نموذج جمجمة المريض بالراتنج الشفاف ساعدتنا في التخطيط لعملية معقدة ونجاحها بنسبة 100%. شكراً لالتزامهم.',
    contentEn: 'The transparent SLA resin 3D print of our patient skull CT-scan allowed us to plan a crucial surgery flawlessly. Highly recommended.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-3',
    nameKu: 'کاک بڵند مستەفا',
    nameAr: 'السيد بلند مصطفى',
    nameEn: 'Bland Mustafa',
    roleKu: 'خاوەن کارگەی ڕێناس',
    roleAr: 'مدير المصنع',
    roleEn: 'Factory Manager',
    companyKu: 'تۆڕی پیشەسازی دهۆک',
    companyAr: 'المنطقة الصناعية في دهوك',
    companyEn: 'Duhok Industrial Zone',
    contentKu: 'گێڕی کارگەکەم شقابوو و هێڵی بەرهەمهێنان وەستابوو. لە ماوەی کەمتر لە ۲٤ کاتژمێردا پارچەکەیان بۆ پرینتکردم بە Carbon Fiber و کارگەکە دەستیپێکردەوە!',
    contentAr: 'انكسر ترس آلة خط الإنتاج وتوقفت المصنع. في أقل من 24 ساعة أعادوا تصنيعه وطباعته بألياف الكربون وعادت المصنع للعمل!',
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
    currentJobName: 'Industrial_Arm_PA12_CF.stl',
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
