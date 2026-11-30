import type { Locale, SiteContent } from '../types/content';

export const ASSETS = {
  heroDesktop: '/src/assets/images/hero_desktop_1795573391141.jpg',
  heroMobile: '/src/assets/images/hero_mobile_1795573391646.jpg',
  menuStore: '/src/assets/images/menu_store_1795573391999.jpg',
  menuCatering: '/src/assets/images/menu_catering_1795573392948.jpg',
  menuVisit: '/src/assets/images/menu_visit_1795573392916.jpg',
  card1: '/src/assets/images/card_one_1795573393206.jpg',
  card2: '/src/assets/images/card_two_1795573393565.jpg',
  card3: '/src/assets/images/card_three_1795573394037.jpg',
  card4: '/src/assets/images/card_four_1795573394274.jpg',
  cateringBg: '/src/assets/images/catering_bg_1795573396113.jpg',
  ig1: '/src/assets/images/ig_one_1795573396970.jpg',
  ig2: '/src/assets/images/ig_two_1795573524256.jpg',
  ig3: '/src/assets/images/ig_three_1795573506971.jpg',
  ig4: '/src/assets/images/ig_four_1795573525146.jpg',
  ig5: '/src/assets/images/ig_five_1795573525057.jpg',
  ig6: '/src/assets/images/ig_six_1795573397746.jpg',
  prodVanilla: '/src/assets/images/prod_madeleine_vanilla_1795573526511.jpg',
  prodChoco: '/src/assets/images/prod_madeleine_choco_1795573506439.jpg',
  prodPistachio: '/src/assets/images/prod_madeleine_pistachio_1795573446566.jpg',
  prodRose: '/src/assets/images/prod_madeleine_rose_1795573525333.jpg',
  prodMatcha: '/src/assets/images/prod_madeleine_matcha_1795573525875.jpg',
  prodBlue: '/src/assets/images/prod_madeleine_blue_1795573526808.jpg',
  prodLemon: '/src/assets/images/prod_madeleine_lemon_1795573446705.jpg',
  prodBerry: '/src/assets/images/prod_madeleine_berry_1795573527339.jpg',
  prodLatte: '/src/assets/images/prod_drink_latte_1795573506013.jpg',
  prodUbeMatcha: '/src/assets/images/prod_drink_ube_matcha_1795573527458.jpg',
  prodPackBox: '/src/assets/images/prod_pack_box_1795573527710.jpg',
};

export const CONTENT: Record<Locale, SiteContent> = {
  ar: {
    langLabel: 'AR',
    meta: {
      title: 'مييت ديمو — قالب مخبز فرنسي افتراضي للتعلم',
      description:
        'موقع تجريبي وتعليمي لعلامة مخبز افتراضية متخصصة في المادلين الفرنسي والقهوة المختصة في مدينة التجربة.',
    },
    nav: {
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      logoAlt: 'مييت ديمو',
    },
    menuOverlay: {
      eyebrow: 'التصفح · تجريبي',
      links: [
        {
          id: 'store',
          label: 'القائمة',
          href: '#menu',
          caption: 'كتالوج تجريبي · الحي الخيالي',
          image: ASSETS.menuStore,
        },
        {
          id: 'catering',
          label: 'الضيافة',
          href: '#catering',
          caption: 'نموذج تفاعلي لتجربة الطلبات',
          image: ASSETS.menuCatering,
        },
        {
          id: 'visit',
          label: 'زرنا',
          href: '#contacto',
          caption: '٤٢ شارع المثال (عنوان خيالي)',
          image: ASSETS.menuVisit,
        },
      ],
      contactLabel: 'تواصل تجريبي',
      findUsLabel: 'عنوان افتراضي',
      hoursLabel: 'ساعات تجريبية',
      hoursLines: [
        'الإثنين – الأربعاء: 08:30 – 20:00 (تجريبي)',
        'الخميس: 08:30 – 20:30 (تجريبي)',
        'الجمعة: 08:30 – 21:00 (تجريبي)',
        'السبت: 09:30 – 21:00 (تجريبي)',
        'الأحد: 09:30 – 19:30 (تجريبي)',
      ],
      address: '42 شارع المثال، الحي الخيالي، 00000 مدينة التجربة',
      phone: '+00 000 000 000',
      email: 'hello@miette-demo.example',
      timePrefix: 'ساعة التجربة',
      credit: 'قالب تعليمي · مختبر التصميم',
      copyright: '© 2026 مييت ديمو — قالب تجريبي',
    },
    hero: {
      ratingAria: 'تقييم تجريبي افتراضي: 4.9 من 99 مراجعة تجريبية',
      ratingScore: '4,9',
      ratingCount: '99 مراجعة (تجريبي)',
      h1Line1: 'مادلين تجريبي.',
      h1Line2: 'قالب للتعلم.',
      paragraphMobile:
        'مشروع تعليمي وعنوان خيالي في الحي الخيالي. معجنات افتراضية وتجارب واجهة تفاعلية.',
      paragraphDesktopPrefix: 'قالب ويب تعليمي في مدينة التجربة، حيث ',
      paragraphDesktopStrong: 'يقدم مخبز افتراضي عينات مادلين تجريبية',
      paragraphDesktopSuffix:
        ' مع مشروبات مصممة للعرض وحركات تمرير لدراسة تصميم الواجهات الحديثة.',
      ctaPrimary: 'استكشف القائمة التجريبية',
      ctaSecondary: 'القصة الافتراضية',
      scrollBadgeText: 'قالب · تجريبي · للتعلم · ',
      scrollBadgeAria: 'تابع التمرير',
    },
    story: {
      eyebrow: 'قصة افتراضية',
      h2Line1: 'علامة خيالية',
      h2Line2Italic: 'للتعلم والتجربة',
      paragraphs: [
        'يوضح هذا القسم كيف يمكن لنص تحريري موجز أن يقدم مخبزًا حرفيًا متخيلاً.',
        'مييت ديمو علامة غير موجودة في الواقع: كل النكهات والمواعيد وأسماء الشوارع على الخريطة والأرقام هنا هي بيانات تجريبية لدراسة التنسيق والتوقيت البصري.',
        'هكذا تبدأ تجربة مييت ديمو.',
      ],
      brandEnding: 'مييت ديمو.',
    },
    gallery: {
      dragHint: 'اسحب البطاقة',
      prevLabel: 'البطاقة السابقة',
      nextLabel: 'البطاقة التالية',
      cards: [
        {
          id: 'card-4',
          type: 'image',
          src: ASSETS.card4,
          alt: 'صواني مادلين فرنسي تجريبي بنكهات ملونة',
          strongPart: 'لأن مييت ديمو مساحة اختبار بصرية',
          description:
            '— ركن متخيل في الحي الخيالي صُمم لتجربة تكديس البطاقات القابلة للسحب والتدرجات اللونية.',
        },
        {
          id: 'card-1',
          type: 'image',
          src: ASSETS.card1,
          alt: 'مشروبا ماتشا وأوبي مثلجان على رخام',
          strongPart: 'مشروبات افتراضية للعرض:',
          description:
            'ماتشا تجريبي وكريمة أوبي أرجوانية وإسبريسو للعرض لإكمال قائمة المشروبات.',
        },
        {
          id: 'card-2',
          type: 'image',
          src: ASSETS.card2,
          alt: 'مشروب أوبي مثلج بجانب مادلين الورد',
          strongPart: 'من الفانيليا الكلاسيكية',
          description:
            'إلى نكهات الفستق وبتلات الورد التجريبية: كل بطاقة تمثل محتوى نموذجياً لهذا الموقع التعليمي.',
        },
        {
          id: 'card-3',
          type: 'video-sim',
          src: ASSETS.card3,
          alt: 'مشهد طاولة مع مادلين ومشروب بارد',
          strongPart: 'بيانات وهمية وتفاعل سلس',
          description:
            'في شارع المثال الخيالي. اسحب البطاقات أو استخدم الأزرار لاختبار حركة النصوص.',
        },
      ],
    },
    menu: {
      eyebrow: 'القائمة التجريبية',
      h2Line1Italic: 'نكهات',
      h2Line2: 'العرض التجريبي',
      intro:
        'كتالوج افتراضي أُنشئ لعرض التبويبات المنزلقة والارتفاع المتحرك وبطاقات المنتجات فوق المناديل الورقية.',
      bestSellerLabel: 'مفضل تجريبي',
      tabs: [
        {
          id: 'madeleines',
          label: 'مادلين',
          mobileLabel: 'مادلين',
          groups: [
            {
              id: 'clasicos',
              title: 'الكلاسيكيات (تجريبي)',
              count: '03',
              items: [
                {
                  id: 'vainilla',
                  name: 'فانيليا',
                  description:
                    'وصفة كلاسيكية تجريبية بنكهة الفانيليا وحواف ذهبية لعرض الكتالوج.',
                  image: ASSETS.prodVanilla,
                },
                {
                  id: 'chocolate',
                  name: 'شوكولاتة',
                  description:
                    'كعكة زبدة افتراضية مغموسة في تغليفة شوكولاتة داكنة للعرض.',
                  image: ASSETS.prodChoco,
                },
                {
                  id: 'marmoleada',
                  name: 'رخامية',
                  description:
                    'مزيج تجريبي يجمع بين عجين الفانيليا والكاكاو لتوضيح الأصناف المزدوجة.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'sepia(0.18) brightness(1.06)',
                },
              ],
            },
            {
              id: 'especiales',
              title: 'نكهات خاصة (تجريبي)',
              count: '11',
              items: [
                {
                  id: 'white-pistacho',
                  name: 'فستق أبيض',
                  bestSeller: true,
                  allergen: 'مكسرات',
                  description:
                    'تغليفة شوكولاتة بيضاء تجريبية مزينة بالفستق الأخضر كمثال على شارة التمييز.',
                  image: ASSETS.prodPistachio,
                },
                {
                  id: 'rosa',
                  name: 'الورد',
                  description:
                    'تغليفة وردية ناعمة افتراضية مع بتلات مجففة لإثراء التنوع البصري.',
                  image: ASSETS.prodRose,
                },
                {
                  id: 'matcha',
                  name: 'ماتشا',
                  bestSeller: true,
                  description:
                    'نكهة شاي أخضر تجريبية بالشوكولاتة البيضاء فوق قشرة ذهبية.',
                  image: ASSETS.prodMatcha,
                },
                {
                  id: 'arandanos',
                  name: 'توت أزرق',
                  description:
                    'عنصر عرض بنكهة التوت البري وتغليفة أرجوانية.',
                  image: ASSETS.prodBerry,
                },
                {
                  id: 'limon',
                  name: 'ليمون',
                  description:
                    'تغليفة حمضيات صفراء للعرض مع برش الليمون لإضافة تباين لوني.',
                  image: ASSETS.prodLemon,
                },
                {
                  id: 'coco-carbon',
                  name: 'جوز الهند والفحم النشط',
                  allergen: 'مكسرات',
                  description:
                    'صنف افتراضي داكن يوضح طريقة عرض شارات مسببات الحساسية.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'grayscale(1) contrast(1.45) brightness(0.65)',
                },
                {
                  id: 'chai',
                  name: 'شاي متبل',
                  description:
                    'عينة تجريبية بنكهات الهيل والقرفة والزنجبيل.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.25) saturate(1.18)',
                },
                {
                  id: 'fresa',
                  name: 'فراولة',
                  description:
                    'تغليفة فراولة تجريبية وردية فوق عجين الزبدة الكلاسيكي.',
                  image: ASSETS.prodRose,
                  imageFilter: 'saturate(1.25) hue-rotate(-8deg)',
                },
                {
                  id: 'naranja',
                  name: 'برتقال',
                  description:
                    'خيار حمضيات متخيل بعبق البرتقال وزهر الليمون.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-24deg) saturate(1.25)',
                },
                {
                  id: 'mango',
                  name: 'مانجو',
                  description:
                    'تغليفة مانجو استوائية تجريبية مع لمسة ليمون خفيفة.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-14deg) saturate(1.15)',
                },
                {
                  id: 'spirulina-azul',
                  name: 'سبيرولينا زرقاء',
                  description:
                    'عينة عرض باللون الأزرق السماوي ولمسة فانيليا ناعمة.',
                  image: ASSETS.prodBlue,
                },
              ],
            },
          ],
        },
        {
          id: 'cafe',
          label: 'قهوة',
          mobileLabel: 'قهوة',
          groups: [
            {
              id: 'especialidad',
              title: 'قهوة مختصة (تجريبي)',
              count: '04',
              items: [
                {
                  id: 'latte',
                  name: 'لاتيه',
                  description:
                    'مشروب تجريبي من إسبريسو مزدوج مع حليب مبخر أو شوفان، ساخن أو مثلج.',
                  image: ASSETS.prodLatte,
                },
                {
                  id: 'capuchino',
                  name: 'كابتشينو',
                  description:
                    'عينة قائمة مقهى برغوة كثيفة ونكهات كاكاو محمص.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'brightness(0.95) sepia(0.12)',
                },
                {
                  id: 'expresso',
                  name: 'إسبريسو',
                  description:
                    'جرعة مزدوجة للعرض بكريمة غنية ونهاية متوازنة.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.15) brightness(0.88)',
                },
                {
                  id: 'americano',
                  name: 'أمريكانو',
                  description:
                    'قهوة سوداء خفيفة للعرض مع ماء مفلتر.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.08)',
                },
              ],
            },
            {
              id: 'premium',
              title: 'مشروبات مميزة (تجريبي)',
              count: '06',
              items: [
                {
                  id: 'coco-matcha',
                  name: 'كوكو ماتشا',
                  description:
                    'رغوة ماتشا خضراء تجريبية فوق ماء جوز الهند المبرد.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(-15deg) saturate(1.1)',
                },
                {
                  id: 'chai-latte',
                  name: 'شاي لاتيه',
                  description:
                    'منقوع توابل افتراضي مع حليب كريمي وعسل.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.2) saturate(1.15)',
                },
                {
                  id: 'ube-matcha-latte',
                  name: 'أوبي ماتشا لاتيه',
                  description:
                    'مشروب عرض بطبقات من كريمة الأوبي البنفسجية والماتشا.',
                  image: ASSETS.prodUbeMatcha,
                },
                {
                  id: 'matcha-drink',
                  name: 'ماتشا',
                  description:
                    'شاي أخضر تجريبي مخفوق بسلاسة مع الثلج أو الحليب.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'saturate(1.15)',
                },
                {
                  id: 'thai-tea-latte',
                  name: 'تاي تي لاتيه',
                  description:
                    'شاي أسود متبل للعرض يقدم مع الثلج والحليب.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'hue-rotate(-18deg) saturate(1.35)',
                },
                {
                  id: 'ube-latte',
                  name: 'أوبي لاتيه',
                  description:
                    'مشروب بنفسجي تجريبي بلمسات الفانيليا وجوز الهند.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(25deg) saturate(1.1)',
                },
              ],
            },
          ],
        },
        {
          id: 'takeaway',
          label: 'للسفري',
          mobileLabel: 'للسفري',
          groups: [
            {
              id: 'packs',
              title: 'علب مييت (تجريبي)',
              count: '06',
              items: [
                {
                  id: 'pack-clasico-6',
                  name: 'علبة كلاسيك (6 قطع)',
                  description:
                    'علبة افتراضية من ست قطع لتجربة عرض باقات المنتجات.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-especial-6',
                  name: 'علبة نكهة واحدة (6 قطع)',
                  description:
                    'نصف دزينة للعرض بنكهة واحدة مختارة.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'saturate(1.08)',
                },
                {
                  id: 'pack-mix-6',
                  name: 'علبة مشكلة تجريبية (6 قطع)',
                  description:
                    'تشكيلة اختبار تجمع بين نكهتين كلاسيكيتين وأربع نكهات خاصة.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-mix-12',
                  name: 'علبة تذوق (12 قطعة)',
                  description:
                    'تشكيلة افتراضية من اثنتي عشرة قطعة لأغراض العرض.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'contrast(1.05)',
                },
                {
                  id: 'caja-regalo',
                  name: 'صندوق هدايا مييت',
                  description:
                    'صندوق عنابي افتراضي بشريط حريري لتجربة علب الهدايا.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'dog-treats',
                  name: 'مكافآت الكلاب (4 قطع)',
                  description:
                    'بسكويت صغير خالٍ من السكر للعرض ضمن تنوع القائمة.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.15)',
                },
              ],
            },
            {
              id: 'bolsa',
              title: 'قهوة وشاي معبأ (تجريبي)',
              count: '01',
              items: [
                {
                  id: 'blend-casa',
                  name: 'خلطة مييت 250 جم',
                  description:
                    'عبوة بن افتراضية للعرض توضح ترتيب القسم الثاني في القائمة.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.25) contrast(1.1)',
                },
              ],
            },
          ],
        },
      ],
    },
    catering: {
      eyebrow: 'الضيافة · تجريبي',
      h2Line1: 'مناسبات افتراضية،',
      h2Line2: 'تُجرّب مع مييت ديمو',
      paragraphPrefix: 'شريط بخلفية متحركة ونافذة نموذج تفاعلية. جرّب ',
      paragraphStrong: 'علب الضيافة الخيالية وطلبات التجربة',
      paragraphSuffix: ' دون إرسال أي بيانات إلى خادم حقيقي.',
      cta: 'جرب النموذج',
      modalTitle: 'نموذج الضيافة (تجريبي)',
      modalSubtitle: 'تحاكي هذه النافذة طلب ضيافة لأغراض التعلم فقط. لا يتم إرسال أي بريد حقيقي.',
      nameLabel: 'الاسم أو الفريق (تجريبي)',
      emailLabel: 'بريد إلكتروني للعرض',
      guestsLabel: 'عدد الضيوف التقديري',
      dateLabel: 'تاريخ افتراضي',
      notesLabel: 'ملاحظات تجريبية',
      submitLabel: 'محاكاة الإرسال',
      successTitle: 'تمت المحاكاة بنجاح',
      successBody: 'هذا تأكيد محلي تجريبي فقط. لم يتم حفظ أو إرسال أي بيانات.',
      closeLabel: 'إغلاق',
    },
    instagram: {
      eyebrow: 'معرض تجريبي',
      h2Line1: 'شاهد ما يتم',
      h2Line2: 'اختباره الآن',
      h2Line3: 'في هذا القالب.',
      prefixText: 'انضم إلى',
      suffixText: 'متابع افتراضي في هذا العداد المتحرك التجريبي لمعرض الصور.',
      initialCount: 1365,
      liveCount: 1432,
      handleCta: '@miette.demo (مثال)',
      swipeHint: 'اسحب',
      tiles: [
        { src: ASSETS.ig1, alt: 'صورة تجريبية: فتح مادلين بالفانيليا' },
        { src: ASSETS.ig2, alt: 'صورة تجريبية: كوكو ماتشا مثلج' },
        { src: ASSETS.ig3, alt: 'صورة تجريبية: علبة من ست قطع مادلين' },
        { src: ASSETS.ig4, alt: 'صورة تجريبية: سكب لاتيه آرت في كوب عنابي' },
        { src: ASSETS.ig5, alt: 'صورة تجريبية: قطعتا مادلين على منديل أبيض' },
        { src: ASSETS.ig6, alt: 'صورة تجريبية: طاولة مشمسة بجانب النافذة' },
      ],
    },
    contact: {
      eyebrow: 'خريطة ومعلومات افتراضية',
      h2Line1: 'تجدنا في',
      h2Line2Italic: 'مدينة التجربة.',
      mapAria: 'خريطة تفاعلية افتراضية في الحي الخيالي، مدينة التجربة',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      resetView: 'توسيط الخريطة',
      addressPill: '42 شارع المثال (تجريبي)',
      openInMaps: 'إعادة ضبط الخريطة',
      addressLabel: 'العنوان الافتراضي',
      addressValue: '42 شارع المثال · 00000 مدينة التجربة',
      hoursLabel: 'ساعات العمل التجريبية',
      hoursLines: [
        'الإثنين – الأربعاء · 08:30 – 20:00 (تجريبي)',
        'الخميس · 08:30 – 20:30 (تجريبي)',
        'الجمعة · 08:30 – 21:00 (تجريبي)',
        'السبت · 09:30 – 21:00 (تجريبي)',
        'الأحد · 09:30 – 19:30 (تجريبي)',
      ],
      phoneLabel: 'هاتف وهمي',
      phoneValue: '+00 000 000 000',
      emailLabel: 'بريد تجريبي',
      emailValue: 'hello@miette-demo.example',
      ordersLabel: 'طلبات الضيافة التجريبية',
      ordersValue: 'catering@miette-demo.example',
      followLabel: 'حسابات افتراضية',
    },
    footer: {
      copyright: '© 2026 مييت ديمو — قالب تعليمي لعلامة تجارية افتراضية',
      privacy: 'الخصوصية (تجريبي)',
      terms: 'الشروط (تجريبي)',
    },
    legal: {
      backHome: 'العودة إلى القالب',
      privacyTitle: 'الخصوصية (صفحة تجريبية)',
      privacySections: [
        {
          heading: '1. مشروع تعليمي وافتراضي',
          body: 'مييت ديمو علامة تجارية غير حقيقية أُنشئت كقالب ويب للتجربة والتعلم فقط. جميع أسماء الشوارع والأرقام والبيانات متخيلة بالكامل.',
        },
        {
          heading: '2. تشغيل محلي فقط',
          body: 'تعمل جميع النماذج والتفاعلات محلياً في المتصفح لأغراض العرض ولا تجمع أو ترسل أي بيانات شخصية.',
        },
      ],
      termsTitle: 'الشروط والأحكام (صفحة تجريبية)',
      termsSections: [
        {
          heading: '1. استخدام القالب التعليمي',
          body: 'المنتجات والمواعيد والخرائط والأرقام المعروضة في مييت ديمو هي محتوى تجريبي لدراسة تصميم الواجهات الأمامية.',
        },
        {
          heading: '2. شارات توضيحية',
          body: 'ملصقات الحساسية وأوصاف الوصفات هي أمثلة واجهة توضح كيفية تنظيم قوائم المخبوزات.',
        },
      ],
    },
  },
  en: {
    langLabel: 'EN',
    meta: {
      title: 'Miette Demo — Fictional Bakery Learning Template',
      description:
        'Educational demo website for a fictional French madeleine bakery and specialty café in Demo City.',
    },
    nav: {
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      logoAlt: 'Miette Demo',
    },
    menuOverlay: {
      eyebrow: 'Navigate · Demo',
      links: [
        {
          id: 'store',
          label: 'Menu',
          href: '#menu',
          caption: 'Sample catalog · Sandbox District',
          image: ASSETS.menuStore,
        },
        {
          id: 'catering',
          label: 'Catering',
          href: '#catering',
          caption: 'Interactive demo inquiry form',
          image: ASSETS.menuCatering,
        },
        {
          id: 'visit',
          label: 'Visit us',
          href: '#contacto',
          caption: '42 Example Street (Fictional)',
          image: ASSETS.menuVisit,
        },
      ],
      contactLabel: 'Demo Contact',
      findUsLabel: 'Fictional Address',
      hoursLabel: 'Sample Hours',
      hoursLines: [
        'Mon – Wed: 08:30 – 20:00 (demo)',
        'Thursday: 08:30 – 20:30 (demo)',
        'Friday: 08:30 – 21:00 (demo)',
        'Saturday: 09:30 – 21:00 (demo)',
        'Sunday: 09:30 – 19:30 (demo)',
      ],
      address: '42 Example Street, Sandbox District, 00000 Demo City',
      phone: '+00 000 000 000',
      email: 'hello@miette-demo.example',
      timePrefix: 'Demo Clock',
      credit: 'Learning Template · Sandbox',
      copyright: '© 2026 Miette Demo — Test Template',
    },
    hero: {
      ratingAria: 'Sample placeholder rating: 4.9 across 99 demo reviews',
      ratingScore: '4.9',
      ratingCount: '99 demo reviews',
      h1Line1: 'SAMPLE MADELEINES.',
      h1Line2: 'LEARNING TEMPLATE.',
      paragraphMobile:
        'A fictional bakehouse template in Sandbox District. Sample pastries and UI interactions.',
      paragraphDesktopPrefix: 'An interactive learning template set in Demo City, where ',
      paragraphDesktopStrong: 'a fictional bakery showcases sample madeleines',
      paragraphDesktopSuffix:
        ' alongside mock specialty drinks, scroll motion, and editorial CSS typography.',
      ctaPrimary: 'Explore demo menu',
      ctaSecondary: 'Fictional story',
      scrollBadgeText: 'SAMPLE · TEST · TEMPLATE · ',
      scrollBadgeAria: 'Keep scrolling',
    },
    story: {
      eyebrow: 'Sample story',
      h2Line1: 'A FICTIONAL BRAND',
      h2Line2Italic: 'built to learn',
      paragraphs: [
        'This section demonstrates how short editorial copy frames a fictional artisan bakehouse.',
        'Miette Demo does not exist in real life: every flavor, schedule, map street, and review counter on this page is placeholder data designed for studying layout, motion timing, and responsive architecture.',
        'That is how Miette Demo works.',
      ],
      brandEnding: 'Miette Demo.',
    },
    gallery: {
      dragHint: 'Drag me',
      prevLabel: 'Previous card',
      nextLabel: 'Next card',
      cards: [
        {
          id: 'card-4',
          type: 'image',
          src: ASSETS.card4,
          alt: 'Trays of sample glazed French madeleines in a demo kitchen',
          strongPart: 'Because Miette Demo is a UI sandbox',
          description:
            '— an imaginary corner in Sandbox District built for experimenting with draggable card stacks, blurs, and editorial pacing.',
        },
        {
          id: 'card-1',
          type: 'image',
          src: ASSETS.card1,
          alt: 'Iced matcha and ube sample drinks on marble',
          strongPart: 'Sample drinks for layout testing:',
          description:
            'placeholder ceremonial matcha, purple ube cream, and espresso entries to populate a realistic beverage lineup.',
        },
        {
          id: 'card-2',
          type: 'image',
          src: ASSETS.card2,
          alt: 'Iced ube drink beside a rose-glazed madeleine',
          strongPart: 'From classic vanilla shells',
          description:
            'to sample pistachio and rose petal glazes: every card serves as realistic placeholder content for this learning website.',
        },
        {
          id: 'card-3',
          type: 'video-sim',
          src: ASSETS.card3,
          alt: 'Overhead table of sample madeleines and iced drink',
          strongPart: 'Mock data meets tactile motion',
          description:
            'on imaginary Example Street. Drag the cards or click the arrow controls to test the animated text transitions.',
        },
      ],
    },
    menu: {
      eyebrow: 'Demo Menu',
      h2Line1Italic: 'Sample',
      h2Line2: 'SELECTION',
      intro:
        'A fictional catalog built to demonstrate sliding horizontal tabs, dynamic height transitions, and napkin-backed product cards.',
      bestSellerLabel: 'Demo favorite',
      tabs: [
        {
          id: 'madeleines',
          label: 'Madeleines',
          mobileLabel: 'Miettes',
          groups: [
            {
              id: 'clasicos',
              title: 'Classics (Demo)',
              count: '03',
              items: [
                {
                  id: 'vainilla',
                  name: 'Vanilla',
                  description:
                    'Sample classic shell recipe with golden edges and tender crumb for catalog testing.',
                  image: ASSETS.prodVanilla,
                },
                {
                  id: 'chocolate',
                  name: 'Chocolate',
                  description:
                    'Fictional butter sponge dipped in glossy dark chocolate couverture for layout preview.',
                  image: ASSETS.prodChoco,
                },
                {
                  id: 'marmoleada',
                  name: 'Marbled',
                  description:
                    'Sample swirl combining vanilla and cocoa batters to illustrate multi-flavor items.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'sepia(0.18) brightness(1.06)',
                },
              ],
            },
            {
              id: 'especiales',
              title: 'Specials (Demo)',
              count: '11',
              items: [
                {
                  id: 'white-pistacho',
                  name: 'White Pistachio',
                  bestSeller: true,
                  allergen: 'Tree nuts',
                  description:
                    'Sample white chocolate glaze topped with crushed green pistachios as a featured badge demo.',
                  image: ASSETS.prodPistachio,
                },
                {
                  id: 'rosa',
                  name: 'Rose',
                  description:
                    'Fictional pastel pink floral glaze finished with dried rose petals for visual variety.',
                  image: ASSETS.prodRose,
                },
                {
                  id: 'matcha',
                  name: 'Matcha',
                  bestSeller: true,
                  description:
                    'Sample green tea white-chocolate glaze over a warm golden shell.',
                  image: ASSETS.prodMatcha,
                },
                {
                  id: 'arandanos',
                  name: 'Blueberry',
                  description:
                    'Demo wild-berry flavor entry featuring a rich purple fruit glaze.',
                  image: ASSETS.prodBerry,
                },
                {
                  id: 'limon',
                  name: 'Lemon',
                  description:
                    'Sample citrus icing with fine lemon zest to add bright contrast to the menu grid.',
                  image: ASSETS.prodLemon,
                },
                {
                  id: 'coco-carbon',
                  name: 'Activated Charcoal Coconut',
                  allergen: 'Tree nuts',
                  description:
                    'Fictional dark charcoal-coconut entry demonstrating allergen chip formatting.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'grayscale(1) contrast(1.45) brightness(0.65)',
                },
                {
                  id: 'chai',
                  name: 'Chai',
                  description:
                    'Sample spiced tea glaze blending cardamom, cinnamon, and ginger notes.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.25) saturate(1.18)',
                },
                {
                  id: 'fresa',
                  name: 'Strawberry',
                  description:
                    'Demo berry glaze with crisp fruit notes over classic sponge.',
                  image: ASSETS.prodRose,
                  imageFilter: 'saturate(1.25) hue-rotate(-8deg)',
                },
                {
                  id: 'naranja',
                  name: 'Orange',
                  description:
                    'Fictional citrus glaze entry inspired by blood orange and blossom notes.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-24deg) saturate(1.25)',
                },
                {
                  id: 'mango',
                  name: 'Mango',
                  description:
                    'Sample tropical mango glaze brightened with a hint of lime.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-14deg) saturate(1.15)',
                },
                {
                  id: 'spirulina-azul',
                  name: 'Blue Spirulina',
                  description:
                    'Sky-blue spirulina white chocolate glaze used as a colorful demo item.',
                  image: ASSETS.prodBlue,
                },
              ],
            },
          ],
        },
        {
          id: 'cafe',
          label: 'Coffee',
          mobileLabel: 'Coffee',
          groups: [
            {
              id: 'especialidad',
              title: 'Specialty Coffee (Demo)',
              count: '04',
              items: [
                {
                  id: 'latte',
                  name: 'Latte',
                  description:
                    'Sample double espresso with steamed dairy or oat milk, hot or iced.',
                  image: ASSETS.prodLatte,
                },
                {
                  id: 'capuchino',
                  name: 'Cappuccino',
                  description:
                    'Fictional café menu entry with dense microfoam and toasted cocoa notes.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'brightness(0.95) sepia(0.12)',
                },
                {
                  id: 'expresso',
                  name: 'Espresso',
                  description:
                    'Sample double shot placeholder with rich crema and bright finish.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.15) brightness(0.88)',
                },
                {
                  id: 'americano',
                  name: 'Americano',
                  description:
                    'Demo long black coffee poured over filtered water.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.08)',
                },
              ],
            },
            {
              id: 'premium',
              title: 'Signature Drinks (Demo)',
              count: '06',
              items: [
                {
                  id: 'coco-matcha',
                  name: 'Coco Matcha',
                  description:
                    'Sample whipped matcha cloud floating over chilled coconut water.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(-15deg) saturate(1.1)',
                },
                {
                  id: 'chai-latte',
                  name: 'Chai Latte',
                  description:
                    'Fictional spiced tea infusion with steamed milk and honey.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.2) saturate(1.15)',
                },
                {
                  id: 'ube-matcha-latte',
                  name: 'Ube Matcha Latte',
                  description:
                    'Layered purple ube cream and green matcha demo drink.',
                  image: ASSETS.prodUbeMatcha,
                },
                {
                  id: 'matcha-drink',
                  name: 'Matcha',
                  description:
                    'Sample ceremonial green tea whisked smoothly over ice or steamed milk.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'saturate(1.15)',
                },
                {
                  id: 'thai-tea-latte',
                  name: 'Thai Tea Latte',
                  description:
                    'Fictional spiced black tea poured over ice and sweet cream.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'hue-rotate(-18deg) saturate(1.35)',
                },
                {
                  id: 'ube-latte',
                  name: 'Ube Latte',
                  description:
                    'Sample purple yam latte with vanilla and coconut undertones.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(25deg) saturate(1.1)',
                },
              ],
            },
          ],
        },
        {
          id: 'takeaway',
          label: 'Takeaway',
          mobileLabel: 'Takeaway',
          groups: [
            {
              id: 'packs',
              title: 'Miette Packs (Demo)',
              count: '06',
              items: [
                {
                  id: 'pack-clasico-6',
                  name: 'Classic Box (6 pcs)',
                  description:
                    'Fictional six-piece box item to test multi-pack menu layouts.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-especial-6',
                  name: 'Single-Flavor Box (6 pcs)',
                  description:
                    'Sample half-dozen box featuring one selected glaze.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'saturate(1.08)',
                },
                {
                  id: 'pack-mix-6',
                  name: 'Demo Mix Box (6 pcs)',
                  description:
                    'Assorted sample pack combining two classics and four specials.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-mix-12',
                  name: 'Tasting Box (12 pcs)',
                  description:
                    'Fictional twelve-piece tasting assortment for demo purposes.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'contrast(1.05)',
                },
                {
                  id: 'caja-regalo',
                  name: 'Miette Gift Box',
                  description:
                    'Placeholder burgundy keepsake box with ribbon for gift catalog demos.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'dog-treats',
                  name: 'Miette Dog Treats (4 pcs)',
                  description:
                    'Sample pet-friendly mini biscuits included for menu variety.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.15)',
                },
              ],
            },
            {
              id: 'bolsa',
              title: 'Bagged Coffee & Tea (Demo)',
              count: '01',
              items: [
                {
                  id: 'blend-casa',
                  name: 'Miette House Blend 250g',
                  description:
                    'Fictional bagged roast entry showing how retail items sit in the second group.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.25) contrast(1.1)',
                },
              ],
            },
          ],
        },
      ],
    },
    catering: {
      eyebrow: 'Catering · Demo',
      h2Line1: 'FICTIONAL EVENTS,',
      h2Line2: 'POWERED BY MIETTE DEMO',
      paragraphPrefix: 'Parallax banner and interactive form demo. Preview ',
      paragraphStrong: 'mock catering boxes and custom inquiries',
      paragraphSuffix: ' without sending anything to a live backend.',
      cta: 'Try demo form',
      modalTitle: 'Catering Form (Demo)',
      modalSubtitle: 'This modal simulates a catering inquiry for learning purposes. No real email is sent.',
      nameLabel: 'Sample name or team',
      emailLabel: 'Demo email',
      guestsLabel: 'Estimated guests',
      dateLabel: 'Sample date',
      notesLabel: 'Test notes',
      submitLabel: 'Simulate submit',
      successTitle: 'Demo submitted',
      successBody: 'This is a local test confirmation. No personal data was transmitted or stored.',
      closeLabel: 'Close',
    },
    instagram: {
      eyebrow: 'Demo Social Feed',
      h2Line1: 'SEE WHAT IS',
      h2Line2: 'BEING TESTED',
      h2Line3: 'IN THIS TEMPLATE.',
      prefixText: 'Join the',
      suffixText: 'fictional followers in this animated counter demo for social gallery grids.',
      initialCount: 1365,
      liveCount: 1432,
      handleCta: '@miette.demo (sample)',
      swipeHint: 'Swipe',
      tiles: [
        { src: ASSETS.ig1, alt: 'Sample photo: hands opening a vanilla madeleine' },
        { src: ASSETS.ig2, alt: 'Sample photo: iced coconut matcha swirl' },
        { src: ASSETS.ig3, alt: 'Sample photo: box of six glazed madeleines' },
        { src: ASSETS.ig4, alt: 'Sample photo: barista pouring oat milk latte art' },
        { src: ASSETS.ig5, alt: 'Sample photo: two madeleines on a pleated napkin' },
        { src: ASSETS.ig6, alt: 'Sample photo: sunlit window table in a demo café' },
      ],
    },
    contact: {
      eyebrow: 'Fictional Map & Info',
      h2Line1: 'FIND US IN',
      h2Line2Italic: 'Demo City.',
      mapAria: 'Interactive fictional vector map in Sandbox District, Demo City',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Center map',
      addressPill: '42 Example Street (Demo)',
      openInMaps: 'Reset demo map',
      addressLabel: 'Sample address',
      addressValue: '42 Example Street · 00000 Demo City',
      hoursLabel: 'Sample hours',
      hoursLines: [
        'Mon – Wed · 08:30 – 20:00 (demo)',
        'Thursday · 08:30 – 20:30 (demo)',
        'Friday · 08:30 – 21:00 (demo)',
        'Saturday · 09:30 – 21:00 (demo)',
        'Sunday · 09:30 – 19:30 (demo)',
      ],
      phoneLabel: 'Placeholder phone',
      phoneValue: '+00 000 000 000',
      emailLabel: 'Demo email',
      emailValue: 'hello@miette-demo.example',
      ordersLabel: 'Sample catering',
      ordersValue: 'catering@miette-demo.example',
      followLabel: 'Fictional socials',
    },
    footer: {
      copyright: '© 2026 Miette Demo — Fictional brand learning template',
      privacy: 'Privacy (Demo)',
      terms: 'Terms (Demo)',
    },
    legal: {
      backHome: 'Back to template',
      privacyTitle: 'Privacy Policy (Sample Page)',
      privacySections: [
        {
          heading: '1. Fictional Learning Project',
          body: 'Miette Demo is a non-existent brand created strictly as a test and learning template. All street names, phone numbers, and company details are entirely fictional.',
        },
        {
          heading: '2. Client-Side Only',
          body: 'All forms and interactive controls run locally in the browser for demonstration purposes and do not collect or transmit real user data.',
        },
      ],
      termsTitle: 'Terms & Conditions (Sample Page)',
      termsSections: [
        {
          heading: '1. Educational Template Usage',
          body: 'Products, schedules, interactive maps, and review figures shown in Miette Demo are sample placeholder data for studying frontend craft.',
        },
        {
          heading: '2. Sample Allergen Labels',
          body: 'Allergen chips and recipe notes are fictional UI examples showing how bakery menus communicate dietary information.',
        },
      ],
    },
  },
  fr: {
    langLabel: 'FR',
    meta: {
      title: 'Miette Demo — Modèle de Pâtisserie Fictive (Learning Template)',
      description:
        'Site vitrine de test et d’apprentissage pour une pâtisserie fictive imaginaire de madeleines et café de spécialité.',
    },
    nav: {
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      logoAlt: 'Miette Demo',
    },
    menuOverlay: {
      eyebrow: 'Navigation · Démo',
      links: [
        {
          id: 'store',
          label: 'La Carte',
          href: '#menu',
          caption: 'Catalogue fictif · Quartier Imaginaire',
          image: ASSETS.menuStore,
        },
        {
          id: 'catering',
          label: 'Traiteur',
          href: '#catering',
          caption: 'Formulaire de test interactif',
          image: ASSETS.menuCatering,
        },
        {
          id: 'visit',
          label: 'Nous voir',
          href: '#contacto',
          caption: '42 Rue de l’Exemple (Fictif)',
          image: ASSETS.menuVisit,
        },
      ],
      contactLabel: 'Contact Démo',
      findUsLabel: 'Adresse Fictive',
      hoursLabel: 'Horaires de Test',
      hoursLines: [
        'Lun – Mer : 08:30 – 20:00 (démo)',
        'Jeudi : 08:30 – 20:30 (démo)',
        'Vendredi : 08:30 – 21:00 (démo)',
        'Samedi : 09:30 – 21:00 (démo)',
        'Dimanche : 09:30 – 19:30 (démo)',
      ],
      address: '42 Rue de l’Exemple, Quartier Imaginaire, 00000 Ville-Test',
      phone: '+00 000 000 000',
      email: 'hello@miette-demo.example',
      timePrefix: 'Heure Démo',
      credit: 'Modèle d’Apprentissage · Sandbox',
      copyright: '© 2026 Miette Demo — Test Template',
    },
    hero: {
      ratingAria: 'Note fictive d’exemple : 4,9 sur 99 avis de démonstration',
      ratingScore: '4,9',
      ratingCount: '99 avis (démo)',
      h1Line1: 'MADELEINES D’ESSAI.',
      h1Line2: 'MODÈLE D’ÉTUDE.',
      paragraphMobile:
        'Adresse imaginaire dans le Quartier Imaginaire. Modèle éducatif de pâtisserie fictive.',
      paragraphDesktopPrefix: 'Un modèle de site d’apprentissage situé à Ville-Test, où ',
      paragraphDesktopStrong: 'une maison fictive présente des madeleines d’exemple',
      paragraphDesktopSuffix:
        ' avec des boissons de démonstration pour explorer la typographie et les animations CSS.',
      ctaPrimary: 'Explorer la carte démo',
      ctaSecondary: 'Histoire fictive',
      scrollBadgeText: 'MODÈLE · DE · TEST · ',
      scrollBadgeAria: 'Continuer de défiler',
    },
    story: {
      eyebrow: 'Histoire fictive',
      h2Line1: 'UNE MARQUE IMAGINAIRE',
      h2Line2Italic: 'pour apprendre',
      paragraphs: [
        'Ce bloc illustre comment une courte narration présente une pâtisserie artisanale fictive.',
        'Miette Demo n’existe pas dans la réalité : chaque parfum, horaire, nom de rue sur la carte et compteur sert de donnée factice pour étudier la mise en page et le rythme visuel.',
        'Ainsi commence Miette Demo.',
      ],
      brandEnding: 'Miette Demo.',
    },
    gallery: {
      dragHint: 'Glissez-moi',
      prevLabel: 'Carte précédente',
      nextLabel: 'Carte suivante',
      cards: [
        {
          id: 'card-4',
          type: 'image',
          src: ASSETS.card4,
          alt: 'Plateaux de madeleines d’exemple aux glaçages colorés',
          strongPart: 'Parce que Miette Demo est un terrain de jeu',
          description:
            '— un lieu imaginaire du Quartier Imaginaire conçu pour tester les piles de cartes glissables et la composition éditoriale.',
        },
        {
          id: 'card-1',
          type: 'image',
          src: ASSETS.card1,
          alt: 'Deux lattes glacés au matcha et à l’ube d’exemple',
          strongPart: 'Boissons factices de démonstration :',
          description:
            'matcha cérémoniel d’exemple, crème d’ube violette et espresso fictif pour illustrer une carte réaliste.',
        },
        {
          id: 'card-2',
          type: 'image',
          src: ASSETS.card2,
          alt: 'Ube latte glacé et madeleine à la rose',
          strongPart: 'De la coquille vanille classique',
          description:
            'aux glaçages pistache ou pétales de rose : chaque fiche sert de contenu factice soigné pour ce site de test.',
        },
        {
          id: 'card-3',
          type: 'video-sim',
          src: ASSETS.card3,
          alt: 'Madeleines glacées et boisson fraîche sur table en bois',
          strongPart: 'Données fictives et fluidité visuelle',
          description:
            'dans la rue imaginaire de l’Exemple. Faites glisser les cartes ou cliquez sur les flèches pour tester l’animation.',
        },
      ],
    },
    menu: {
      eyebrow: 'Carte Démo',
      h2Line1Italic: 'Saveurs',
      h2Line2: 'D’EXEMPLE',
      intro:
        'Catalogue fictif conçu pour démontrer les onglets coulissants, la hauteur animée et les fiches produits sur serviette.',
      bestSellerLabel: 'Favori démo',
      tabs: [
        {
          id: 'madeleines',
          label: 'Madeleines',
          mobileLabel: 'Miettes',
          groups: [
            {
              id: 'clasicos',
              title: 'Classiques (Démo)',
              count: '03',
              items: [
                {
                  id: 'vainilla',
                  name: 'Vanille',
                  description:
                    'Recette classique d’exemple à la vanille avec bords dorés pour démonstration de catalogue.',
                  image: ASSETS.prodVanilla,
                },
                {
                  id: 'chocolate',
                  name: 'Chocolat',
                  description:
                    'Biscuit fictif pur beurre trempé dans une couverture noire d’illustration.',
                  image: ASSETS.prodChoco,
                },
                {
                  id: 'marmoleada',
                  name: 'Marbrée',
                  description:
                    'Tourbillon de test mêlant vanille et cacao pour montrer des variantes bicolores.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'sepia(0.18) brightness(1.06)',
                },
              ],
            },
            {
              id: 'especiales',
              title: 'Spéciales (Démo)',
              count: '11',
              items: [
                {
                  id: 'white-pistacho',
                  name: 'Pistache Blanche',
                  bestSeller: true,
                  allergen: 'Fruits à coque',
                  description:
                    'Glaçage blanc d’exemple parsemé de pistaches vertes pour illustrer le badge favori.',
                  image: ASSETS.prodPistachio,
                },
                {
                  id: 'rosa',
                  name: 'Rose',
                  description:
                    'Nappage floral fictif rose pastel avec pétales séchés pour la diversité du catalogue.',
                  image: ASSETS.prodRose,
                },
                {
                  id: 'matcha',
                  name: 'Matcha',
                  bestSeller: true,
                  description:
                    'Glaçage d’exemple au thé vert matcha sur biscuit doré.',
                  image: ASSETS.prodMatcha,
                },
                {
                  id: 'arandanos',
                  name: 'Myrtille',
                  description:
                    'Parfum démonstratif aux baies sauvages et glaçage violet fruité.',
                  image: ASSETS.prodBerry,
                },
                {
                  id: 'limon',
                  name: 'Citron',
                  description:
                    'Glaçage jaune citron d’exemple avec zeste finement râpé.',
                  image: ASSETS.prodLemon,
                },
                {
                  id: 'coco-carbon',
                  name: 'Coco & Charbon Actif',
                  allergen: 'Fruits à coque',
                  description:
                    'Option fictive sombre au charbon végétal illustrant la pastille allergène.',
                  image: ASSETS.prodChoco,
                  imageFilter: 'grayscale(1) contrast(1.45) brightness(0.65)',
                },
                {
                  id: 'chai',
                  name: 'Chai',
                  description:
                    'Fiche de test aux notes épicées de cardamome, cannelle et gingembre.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.25) saturate(1.18)',
                },
                {
                  id: 'fresa',
                  name: 'Fraise',
                  description:
                    'Glaçage rose fruité de démonstration sur pâte classique.',
                  image: ASSETS.prodRose,
                  imageFilter: 'saturate(1.25) hue-rotate(-8deg)',
                },
                {
                  id: 'naranja',
                  name: 'Orange',
                  description:
                    'Variante fictive aux agrumes et fleur d’oranger.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-24deg) saturate(1.25)',
                },
                {
                  id: 'mango',
                  name: 'Mangue',
                  description:
                    'Glaçage exotique d’exemple à la mangue et touche de citron vert.',
                  image: ASSETS.prodLemon,
                  imageFilter: 'hue-rotate(-14deg) saturate(1.15)',
                },
                {
                  id: 'spirulina-azul',
                  name: 'Spiruline Bleue',
                  description:
                    'Exemple visuel bleu ciel à la spiruline végétale et vanille douce.',
                  image: ASSETS.prodBlue,
                },
              ],
            },
          ],
        },
        {
          id: 'cafe',
          label: 'Café',
          mobileLabel: 'Café',
          groups: [
            {
              id: 'especialidad',
              title: 'Café de spécialité (Démo)',
              count: '04',
              items: [
                {
                  id: 'latte',
                  name: 'Latte',
                  description:
                    'Boisson fictive double espresso avec lait mousseux ou avoine, chaud ou glacé.',
                  image: ASSETS.prodLatte,
                },
                {
                  id: 'capuchino',
                  name: 'Cappuccino',
                  description:
                    'Exemple de café court coiffé d’une mousse dense pour carte de salon de thé.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'brightness(0.95) sepia(0.12)',
                },
                {
                  id: 'expresso',
                  name: 'Espresso',
                  description:
                    'Double shot de démonstration à la crème dense et belle longueur.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.15) brightness(0.88)',
                },
                {
                  id: 'americano',
                  name: 'Americano',
                  description:
                    'Café allongé d’exemple à l’eau filtrée.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'contrast(1.08)',
                },
              ],
            },
            {
              id: 'premium',
              title: 'Boissons signatures (Démo)',
              count: '06',
              items: [
                {
                  id: 'coco-matcha',
                  name: 'Coco Matcha',
                  description:
                    'Nuage de matcha d’exemple sur eau de coco fraîche glacée.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(-15deg) saturate(1.1)',
                },
                {
                  id: 'chai-latte',
                  name: 'Chai Latte',
                  description:
                    'Infusion fictive d’épices entières avec lait mousseux et miel.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.2) saturate(1.15)',
                },
                {
                  id: 'ube-matcha-latte',
                  name: 'Ube Matcha Latte',
                  description:
                    'Boisson bicolore d’exemple en couches d’ube violet et matcha vert.',
                  image: ASSETS.prodUbeMatcha,
                },
                {
                  id: 'matcha-drink',
                  name: 'Matcha',
                  description:
                    'Thé vert cérémoniel factice fouetté au chasen.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'saturate(1.15)',
                },
                {
                  id: 'thai-tea-latte',
                  name: 'Thai Tea Latte',
                  description:
                    'Thé noir épicé de démonstration servi sur glace.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'hue-rotate(-18deg) saturate(1.35)',
                },
                {
                  id: 'ube-latte',
                  name: 'Ube Latte',
                  description:
                    'Boisson violette de test aux notes de vanille et coco.',
                  image: ASSETS.prodUbeMatcha,
                  imageFilter: 'hue-rotate(25deg) saturate(1.1)',
                },
              ],
            },
          ],
        },
        {
          id: 'takeaway',
          label: 'À emporter',
          mobileLabel: 'Emporter',
          groups: [
            {
              id: 'packs',
              title: 'Coffrets Miette (Démo)',
              count: '06',
              items: [
                {
                  id: 'pack-clasico-6',
                  name: 'Coffret Classique (6 pcs)',
                  description:
                    'Boîte fictive de six pièces pour tester l’affichage des coffrets.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-especial-6',
                  name: 'Coffret Mono-Saveur (6 pcs)',
                  description:
                    'Six pièces d’exemple dans un seul glaçage.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'saturate(1.08)',
                },
                {
                  id: 'pack-mix-6',
                  name: 'Coffret Assorti Démo (6 pcs)',
                  description:
                    'Assortiment test de deux classiques et quatre spéciales fictives.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'pack-mix-12',
                  name: 'Grand Coffret Dégustation (12 pcs)',
                  description:
                    'Douze madeleines d’exemple réunissant nos parfums de test.',
                  image: ASSETS.prodPackBox,
                  imageFilter: 'contrast(1.05)',
                },
                {
                  id: 'caja-regalo',
                  name: 'Écrin Cadeau Miette',
                  description:
                    'Boîte bordeaux factice avec ruban pour démontrer un article cadeau.',
                  image: ASSETS.prodPackBox,
                },
                {
                  id: 'dog-treats',
                  name: 'Miette Dog Treats (4 pcs)',
                  description:
                    'Mini biscuits fictifs sans sucre pour animaux dans le catalogue démo.',
                  image: ASSETS.prodVanilla,
                  imageFilter: 'sepia(0.15)',
                },
              ],
            },
            {
              id: 'bolsa',
              title: 'Café & thé en sachet (Démo)',
              count: '01',
              items: [
                {
                  id: 'blend-casa',
                  name: 'Blend Maison Miette 250g',
                  description:
                    'Sachet fictif de café d’exemple pour illustrer la seconde section.',
                  image: ASSETS.prodLatte,
                  imageFilter: 'sepia(0.25) contrast(1.1)',
                },
              ],
            },
          ],
        },
      ],
    },
    catering: {
      eyebrow: 'Traiteur · Démo',
      h2Line1: 'ÉVÉNEMENTS FICTIFS,',
      h2Line2: 'SIMULÉS AVEC MIETTE DEMO',
      paragraphPrefix: 'Bannière parallax et fenêtre modale de test. Configurez ',
      paragraphStrong: 'des coffrets imaginaires et demandes d’exemple',
      paragraphSuffix: ' sans aucun envoi réel.',
      cta: 'Tester le formulaire',
      modalTitle: 'Formulaire Traiteur (Démo)',
      modalSubtitle: 'Cette fenêtre simule une demande de devis à des fins d’apprentissage. Aucun e-mail n’est envoyé.',
      nameLabel: 'Nom ou équipe (test)',
      emailLabel: 'E-mail d’exemple',
      guestsLabel: 'Nombre d’invités',
      dateLabel: 'Date fictive',
      notesLabel: 'Notes de test',
      submitLabel: 'Simuler l’envoi',
      successTitle: 'Simulation réussie',
      successBody: 'Ceci est une confirmation locale de démonstration. Aucune donnée n’a été transmise.',
      closeLabel: 'Fermer',
    },
    instagram: {
      eyebrow: 'Galerie Sociale Démo',
      h2Line1: 'DÉCOUVREZ CE QUI',
      h2Line2: 'EST TESTÉ ICI',
      h2Line3: 'DANS CE MODÈLE.',
      prefixText: 'Rejoignez les',
      suffixText: 'abonnés fictifs de ce compteur animé de démonstration pour galerie sociale.',
      initialCount: 1365,
      liveCount: 1432,
      handleCta: '@miette.demo (exemple)',
      swipeHint: 'Glisser',
      tiles: [
        { src: ASSETS.ig1, alt: 'Photo d’exemple : madeleine dorée ouverte' },
        { src: ASSETS.ig2, alt: 'Photo d’exemple : coco matcha glacé' },
        { src: ASSETS.ig3, alt: 'Photo d’exemple : coffret de six madeleines' },
        { src: ASSETS.ig4, alt: 'Photo d’exemple : latte art dans tasse bordeaux' },
        { src: ASSETS.ig5, alt: 'Photo d’exemple : deux madeleines sur serviette' },
        { src: ASSETS.ig6, alt: 'Photo d’exemple : table ensoleillée de café' },
      ],
    },
    contact: {
      eyebrow: 'Carte & Infos Fictives',
      h2Line1: 'RETROUVEZ-NOUS À',
      h2Line2Italic: 'Ville-Test.',
      mapAria: 'Carte vectorielle interactive fictive dans Quartier Imaginaire, Ville-Test',
      zoomIn: 'Zoomer',
      zoomOut: 'Dézoomer',
      resetView: 'Recentrer',
      addressPill: '42 Rue de l’Exemple (Démo)',
      openInMaps: 'Recentrer la carte démo',
      addressLabel: 'Adresse fictive',
      addressValue: '42 Rue de l’Exemple · 00000 Ville-Test',
      hoursLabel: 'Horaires d’exemple',
      hoursLines: [
        'Lun – Mer · 08:30 – 20:00 (démo)',
        'Jeudi · 08:30 – 20:30 (démo)',
        'Vendredi · 08:30 – 21:00 (démo)',
        'Samedi · 09:30 – 21:00 (démo)',
        'Dimanche · 09:30 – 19:30 (démo)',
      ],
      phoneLabel: 'Téléphone fictif',
      phoneValue: '+00 000 000 000',
      emailLabel: 'E-mail de test',
      emailValue: 'hello@miette-demo.example',
      ordersLabel: 'Traiteur démo',
      ordersValue: 'catering@miette-demo.example',
      followLabel: 'Réseaux fictifs',
    },
    footer: {
      copyright: '© 2026 Miette Demo — Modèle d’apprentissage à marque fictive',
      privacy: 'Confidentialité (Démo)',
      terms: 'Conditions (Démo)',
    },
    legal: {
      backHome: 'Retour au modèle',
      privacyTitle: 'Confidentialité (Page d’Exemple)',
      privacySections: [
        {
          heading: '1. Projet éducatif et fictif',
          body: 'Miette Demo est une marque inexistante créée uniquement comme modèle web de test et d’apprentissage. Toutes les adresses, rues et coordonnées sont imaginaires.',
        },
        {
          heading: '2. Fonctionnement 100% local',
          body: 'Les formulaires et interactions de cette maquette s’exécutent uniquement dans votre navigateur sans collecter ni transmettre de données personnelles.',
        },
      ],
      termsTitle: 'Conditions générales (Page d’Exemple)',
      termsSections: [
        {
          heading: '1. Usage comme modèle d’étude',
          body: 'Les produits, horaires, cartes et chiffres présentés sur Miette Demo sont des données factices destinées à l’apprentissage du design front-end.',
        },
        {
          heading: '2. Allergènes illustratifs',
          body: 'Les mentions d’allergènes et recettes sont des exemples d’interface montrant comment structurer une carte de pâtisserie.',
        },
      ],
    },
  },
};
