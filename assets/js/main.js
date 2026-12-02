/**
 * Al-Dibo Brand (شركة الديبو للصناعة والتجارة)
 * Product catalog, filtering, modal quick-view, navigation, and inquiry actions.
 */

const COMPANY_INFO = {
  nameAr: 'شركة الديبو للصناعة والتجارة',
  brandEn: 'Al-Dibo Brand',
  phoneDisplay: '+963 932 985 555',
  whatsappNumber: '963932985555',
  email: 'aldebo.trade045@gmail.com',
  address: 'سوريا - اللاذقية، المنطقة الصناعية الجديدة'
};

const PRODUCTS = [
  {
    id: 8,
    image: 'images/8.jpeg',
    category: 'rice',
    categoryLabel: 'الأرز الفاخر',
    nameAr: 'أرز بسمتي هندي غولدن (الذهبي 1121)',
    nameEn: 'Indian Basmati Rice – Sella Golden',
    weight: '1 كغ (±2%)',
    badge: 'الذهبي 1121',
    badgeTone: 'gold',
    description:
      'أرز بسمتي هندي طويل الحبة (سيلا غولدن 1121)، منتج طبيعي عالي الجودة يتميز برائحته الزكية ونضجه المتوازن للمأكولات الشرقية والعزائم.',
    highlights: [
      'حبة طويلة ذهبية فاخرة (1121 Sella)',
      'الوزن الصافي: 1 كغ (±2%)',
      'منتج طبيعي عالي الجودة — كل الصحة كل الطعم'
    ],
    fitClass: 'object-contain p-4 bg-white'
  },
  {
    id: 2,
    image: 'images/2.jpeg',
    category: 'rice',
    categoryLabel: 'الأرز الفاخر',
    nameAr: 'أرز مصري فاخر – عبوة 10 كغ',
    nameEn: 'Premium Egyptian Rice',
    weight: '10 كغ',
    badge: 'نخب أول • 10 كغ',
    badgeTone: 'crimson',
    description:
      'أرز مصري فاخر نخب أول بعبوة عائلية سعة 10 كغ، معبأ بأحدث الآلات الإلكترونية ومصنّع وفق المواصفات القياسية السورية.',
    highlights: [
      'عبوة توفير عائلية سعة 10 كغ',
      'صلاحية لمدة عامين من تاريخ الإنتاج',
      'مناسب للمحاشي والأطباق الشامية التقليدية'
    ],
    fitClass: 'object-contain p-2 bg-white'
  },
  {
    id: 9,
    image: 'images/9.jpeg',
    category: 'rice',
    categoryLabel: 'الأرز الفاخر',
    nameAr: 'تشكيلة الأرز الفاخر (إسباني • حبة مصرية • صيني)',
    nameEn: 'Spanish Rice • Egyptian Rice • Chinese Rice',
    weight: '1 كغ (±2%)',
    badge: '3 أصناف عالمية',
    badgeTone: 'forest',
    description:
      'مجموعة متنوعة من أرقى أصناف الأرز المختارة بعناية: أرز إسباني، وأرز حبة مصرية، وأرز صيني، لتلبية كافة الأذواق والوصفات اليومية.',
    highlights: [
      'متوفر بثلاثة أصناف: إسباني، حبة مصرية، صيني',
      'الوزن الصافي: 1 كغ (±2%) لكل عبوة',
      'منتج طبيعي عالي الجودة من أرز الديبو الفاخر'
    ],
    fitClass: 'object-contain p-3 bg-white'
  },
  {
    id: 3,
    image: 'images/3.jpeg',
    category: 'oils',
    categoryLabel: 'الزيوت والسمن',
    nameAr: 'زيت دوار الشمس النقي',
    nameEn: 'Sun Flower Oil',
    weight: 'عبوة نقية',
    badge: 'خالٍ من الكوليسترول',
    badgeTone: 'gold',
    description:
      'زيت دوار الشمس النقي عالي الجودة، خفيف وصحي وخالٍ من الكوليسترول، يمنح أطباقك مذاقاً صافياً وقواماً مثالياً للطهي والقلي.',
    highlights: [
      'زيت دوار شمس نقي 100%',
      'خالٍ من الكوليسترول (No Cholesterol)',
      'حائز على معايير الجودة العالية والمنتج الطبيعي'
    ],
    fitClass: 'object-contain p-4 bg-white'
  },
  {
    id: 4,
    image: 'images/4.jpeg',
    category: 'oils',
    categoryLabel: 'الزيوت والسمن',
    nameAr: 'زيت دوار الشمس النقي (إصدار الطبيعة الذهبي)',
    nameEn: 'Pure Sun Flower Oil',
    weight: 'زيت نباتي نقي',
    badge: 'نقاء طبيعي',
    badgeTone: 'gold',
    description:
      'مستخلص من أجود بذور دوار الشمس الطبيعية ليجمع بين الصحة والطعم في كل وجبة، مثالي للاستخدام اليومي في المطبخ السوري.',
    highlights: [
      'لون ذهبي صافٍ ونكهة خفيفة',
      'مناسب للقلي والتحمير والسلطات',
      'كل الصحة .. كل الطعم — ماركة الديبو 1990'
    ],
    fitClass: 'object-cover object-center'
  },
  {
    id: 5,
    image: 'images/5.jpeg',
    category: 'oils',
    categoryLabel: 'الزيوت والسمن',
    nameAr: 'سمن نباتي نقي',
    nameEn: 'Pure Vegetable Ghee',
    weight: '1 كغ (±2%)',
    badge: 'منتج طبيعي',
    badgeTone: 'forest',
    description:
      'سمن نباتي نقي بتركيبة متوازنة وقوام كريمي غني يضفي نكهة أصيلة على الحلويات الشرقية والأطباق التقليدية.',
    highlights: [
      'الوزن الصافي: 1 كغ (±2%)',
      'سمن نباتي نقي عالي الجودة',
      'مثالي للطبخ والحلويات الشامية'
    ],
    fitClass: 'object-contain p-4 bg-white'
  },
  {
    id: 6,
    image: 'images/6.jpeg',
    category: 'grains',
    categoryLabel: 'الحبوب والبقوليات',
    nameAr: 'حبوب وبقوليات عالية الجودة',
    nameEn: 'Grains and Legumes',
    weight: '1 كغ (±2%)',
    badge: 'حبوب معقمة',
    badgeTone: 'forest',
    description:
      'تشكيلة متكاملة من الحبوب والبقوليات المعقمة عالية الجودة تشمل البرغل والعدس الأحمر والعدس البني والحمص، منتقاة بعناية فائقة.',
    highlights: [
      'حبوب معقمة ونظيفة جاهزة للطهي مباشرة',
      'تشمل: العدس الأحمر، العدس البني، البرغل، الحمص',
      'عبوات محكمة الإغلاق بوزن 1 كغ (±2%)'
    ],
    fitClass: 'object-cover object-center'
  },
  {
    id: 7,
    image: 'images/7.jpeg',
    category: 'bundles',
    categoryLabel: 'التشكيلات',
    nameAr: 'عائلة منتجات الديبو – "وكبرت عيلتنا"',
    nameEn: 'Al-Dibo Family Collection',
    weight: 'تشكيلة متكاملة',
    badge: 'الأكثر طلباً',
    badgeTone: 'crimson',
    description:
      'باقة متكاملة من أساسيات المطبخ السوري من ماركة الديبو 1990، تجمع أرز بسمتي هندي غولدن 1121 مع زيت دوار الشمس النقي والسمن النباتي النقي.',
    highlights: [
      'تجمع الأرز والزيت والسمن في جودة واحدة موثوقة',
      'خيار مثالي للتجار وأسواق التجزئة والمطاعم',
      'توريد منتظم من اللاذقية لكافة المحافظات والأسواق'
    ],
    fitClass: 'object-cover object-center'
  },
  {
    id: 1,
    image: 'images/1.jpeg',
    category: 'rice',
    categoryLabel: 'الأرز الفاخر',
    nameAr: 'أرز الديبو الفاخر – عبوة 10 كغ (التغليف المعتمد)',
    nameEn: 'Al-Dibo Brand 1990 – 10 kg Edition',
    weight: '10 كغ',
    badge: 'علامة مسجلة',
    badgeTone: 'crimson',
    description:
      'العبوة الرسمية المعتمدة من شركة الديبو للصناعة والتجارة بوزن 10 كغ، تحمل علامة الجودة المسجلة وباركود التتبع وتاريخ الإنتاج والانتهاء.',
    highlights: [
      'ماركة مسجلة رقم الملكية 154287',
      'معبأ بأحدث الآلات الإلكترونية في اللاذقية',
      'صلاحية عامين وجودة نخب أول'
    ],
    fitClass: 'object-contain p-2 bg-white'
  }
];

const BADGE_STYLES = {
  gold: 'bg-amber-500/95 text-stone-950 border border-amber-300/60',
  crimson: 'bg-[#D92328] text-white border border-red-400/40',
  forest: 'bg-[#0F3822] text-amber-100 border border-emerald-700/50'
};

const REELS = [
  {
    id: '996335786093283',
    url: 'https://www.facebook.com/reel/996335786093283',
    thumb: 'images/reels/reel-1.jpg',
    title: 'أسعد الله أوقاتكم بالخير — دمتم في صحة وعافية',
    tag: 'تشكيلة الأسواق',
    stats: '٢ ألف مشاهدة • ٦٨ تفاعلاً'
  },
  {
    id: '4318871618387133',
    url: 'https://www.facebook.com/reel/4318871618387133',
    thumb: 'images/reels/reel-2.avif',
    title: 'تهنئة شركة الديبو بحلول شهر رمضان المبارك',
    tag: 'رمضان كريم',
    stats: '١.٢ ألف مشاهدة • ١١٢ تفاعلاً'
  },
  {
    id: '1538053907562456',
    url: 'https://www.facebook.com/reel/1538053907562456',
    thumb: 'images/reels/reel-3.avif',
    title: 'افتتاح جناح شركة الديبو في معرض دمشق الدولي 62',
    tag: 'الجناح 36',
    stats: '٢.٨ ألف مشاهدة • ١٠٦ تفاعلات'
  },
  {
    id: '791519773438187',
    url: 'https://www.facebook.com/reel/791519773438187',
    thumb: 'images/7.jpeg',
    title: 'شركة الديبو تحطم الأسعار في أسواق إدلب 2025',
    tag: 'مهرجان إدلب',
    stats: '١٠ ألف مشاهدة • ١٩٩ تفاعلاً'
  },
  {
    id: '1112524483045924',
    url: 'https://www.facebook.com/reel/1112524483045924',
    thumb: 'images/reels/reel-5.avif',
    title: 'جولة مع منتجات شركة الديبو التجارية – Aldibo',
    tag: 'ريلز حصري',
    stats: '٨٠ تفاعلاً • ١٥ مشاركة'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('products-grid');
  const reelsGrid = document.getElementById('reels-grid');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const productModal = document.getElementById('product-modal');
  const modalPanel = document.getElementById('modal-panel');
  const modalCloseBtn = document.getElementById('modal-close');

  const reelModal = document.getElementById('reel-modal');
  const reelModalPanel = document.getElementById('reel-modal-panel');
  const reelModalCloseBtn = document.getElementById('reel-modal-close');
  const reelIframe = document.getElementById('reel-iframe');
  const reelLoader = document.getElementById('reel-loader');
  const reelModalTitle = document.getElementById('reel-modal-title');
  const reelModalStats = document.getElementById('reel-modal-stats');
  const reelExternalLink = document.getElementById('reel-external-link');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  const navbar = document.getElementById('main-navbar');
  const inquiryForm = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  let activeCategory = 'all';
  let activeReelIndex = 0;

  function createProductCard(product) {
    const badgeClass = BADGE_STYLES[product.badgeTone] || BADGE_STYLES.forest;
    const card = document.createElement('article');
    card.className =
      'product-card group bg-white rounded-3xl border border-stone-200/80 overflow-hidden flex flex-col justify-between shadow-sm';

    card.innerHTML = `
      <div>
        <div class="relative aspect-[4/3] bg-stone-50 overflow-hidden border-b border-stone-100 cursor-pointer" data-open-modal="${product.id}">
          <img
            src="${product.image}"
            alt="${product.nameAr} - ${product.nameEn}"
            loading="lazy"
            class="product-img w-full h-full ${product.fitClass}"
          />
          <span class="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${badgeClass}">
            ${product.badge}
          </span>
          <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-stone-900/75 backdrop-blur-sm text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            معاينة المنتج
          </span>
        </div>

        <div class="p-5 sm:p-6">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="text-xs font-semibold text-[#0F3822] bg-emerald-900/10 px-2.5 py-1 rounded-md">
              ${product.categoryLabel}
            </span>
            <span class="text-xs font-semibold text-[#9B6E24] bg-amber-500/10 px-2.5 py-1 rounded-md">
              ${product.weight}
            </span>
          </div>

          <h3 class="text-lg sm:text-xl font-extrabold text-stone-900 leading-snug mb-1 group-hover:text-[#D92328] transition-colors">
            ${product.nameAr}
          </h3>
          <p class="text-xs font-semibold tracking-wide text-stone-500 mb-3" dir="ltr">
            ${product.nameEn}
          </p>
          <p class="text-sm text-stone-600 leading-relaxed line-clamp-3">
            ${product.description}
          </p>
        </div>
      </div>

      <div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-2.5">
        <button
          type="button"
          data-open-modal="${product.id}"
          class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-[#0F3822] text-stone-800 hover:text-white text-sm font-bold transition-colors cursor-pointer"
        >
          <span>التفاصيل والمواصفات</span>
        </button>
        <a
          href="https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`مرحباً شركة الديبو، أود الاستفسار عن: ${product.nameAr} (${product.nameEn})`)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="طلب ${product.nameAr} عبر واتساب"
          class="inline-flex items-center justify-center w-11 h-10 rounded-xl bg-[#D92328]/10 hover:bg-[#D92328] text-[#D92328] hover:text-white transition-colors"
          title="استفسر عبر واتساب"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42zM12.07 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.94 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
          </svg>
        </a>
      </div>
    `;

    return card;
  }

  function renderProducts(category) {
    if (!grid) return;
    grid.innerHTML = '';

    const items =
      category === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === category);

    items.forEach((product) => {
      grid.appendChild(createProductCard(product));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        b.classList.remove('bg-[#D92328]', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-stone-700', 'border', 'border-stone-200', 'hover:border-[#C69749]');
      });

      btn.classList.remove('bg-white', 'text-stone-700', 'border', 'border-stone-200', 'hover:border-[#C69749]');
      btn.classList.add('bg-[#D92328]', 'text-white', 'shadow-md');

      renderProducts(activeCategory);
    });
  });

  function openModal(productId) {
    const product = PRODUCTS.find((p) => p.id === Number(productId));
    if (!product || !productModal) return;

    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-img').alt = `${product.nameAr} - ${product.nameEn}`;
    document.getElementById('modal-category').textContent = product.categoryLabel;
    document.getElementById('modal-weight').textContent = product.weight;
    document.getElementById('modal-title-ar').textContent = product.nameAr;
    document.getElementById('modal-title-en').textContent = product.nameEn;
    document.getElementById('modal-description').textContent = product.description;

    const highlightsList = document.getElementById('modal-highlights');
    highlightsList.innerHTML = product.highlights
      .map(
        (point) => `
        <li class="flex items-start gap-2.5 text-sm text-stone-700">
          <svg class="w-4 h-4 text-[#0F3822] mt-0.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span>${point}</span>
        </li>
      `
      )
      .join('');

    const waBtn = document.getElementById('modal-whatsapp-link');
    waBtn.href = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      `مرحباً شركة الديبو، أود طلب عرض سعر للمنتج: ${product.nameAr} (${product.nameEn})`
    )}`;

    const mailBtn = document.getElementById('modal-email-link');
    mailBtn.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      `استفسار عن منتج: ${product.nameAr}`
    )}&body=${encodeURIComponent(
      `السلام عليكم،\nنرجو تزويدنا بتفاصيل الأسعار والتوريد للمنتج: ${product.nameAr} (${product.nameEn}).`
    )}`;

    productModal.classList.remove('hidden');
    productModal.classList.add('flex');
    requestAnimationFrame(() => {
      productModal.classList.remove('opacity-0');
      modalPanel.classList.remove('scale-95', 'opacity-0');
    });
    document.body.classList.add('overflow-hidden');
  }

  function closeModal() {
    if (!productModal || productModal.classList.contains('hidden')) return;
    productModal.classList.add('opacity-0');
    modalPanel.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      productModal.classList.add('hidden');
      productModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }, 240);
  }

  document.addEventListener('click', (e) => {
    const productTrigger = e.target.closest('[data-open-modal]');
    if (productTrigger) {
      openModal(productTrigger.getAttribute('data-open-modal'));
      return;
    }

    const reelTrigger = e.target.closest('[data-open-reel]');
    if (reelTrigger) {
      openReelModal(Number(reelTrigger.getAttribute('data-open-reel')));
      return;
    }

    const reelNav = e.target.closest('[data-reel-nav]');
    if (reelNav) {
      const dir = reelNav.getAttribute('data-reel-nav');
      const nextIndex =
        dir === 'next'
          ? (activeReelIndex + 1) % REELS.length
          : (activeReelIndex - 1 + REELS.length) % REELS.length;
      loadReelIntoModal(nextIndex);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) closeModal();
    });
  }

  function renderReels() {
    if (!reelsGrid) return;
    reelsGrid.innerHTML = '';

    REELS.forEach((reel, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-open-reel', String(index));
      btn.setAttribute('aria-label', `تشغيل ريلز: ${reel.title}`);
      btn.className =
        'reel-card group relative aspect-[9/16] w-full rounded-3xl overflow-hidden bg-stone-900 border-2 border-stone-200/80 shadow-md text-right cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#D92328]/30';

      btn.innerHTML = `
        <img
          src="${reel.thumb}"
          alt="${reel.title}"
          loading="lazy"
          class="reel-thumb w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35 pointer-events-none"></div>

        <!-- Top badges -->
        <div class="absolute top-3 right-3 left-3 flex items-center justify-between gap-1.5 pointer-events-none">
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D92328] text-white text-[10px] font-extrabold tracking-wide shadow">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            REEL
          </span>
          <span class="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-amber-200 text-[10px] font-bold border border-white/15 truncate">
            ${reel.tag}
          </span>
        </div>

        <!-- Center Play Button -->
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span class="reel-play-btn w-14 h-14 rounded-full bg-black/55 backdrop-blur-md border-2 border-white/80 text-white flex items-center justify-center shadow-xl">
            <svg class="w-6 h-6 translate-x-[-1px]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>

        <!-- Bottom Info -->
        <div class="absolute bottom-0 right-0 left-0 p-3.5 sm:p-4 pointer-events-none">
          <p class="font-display font-extrabold text-white text-xs sm:text-sm leading-snug line-clamp-2 mb-1.5">
            ${reel.title}
          </p>
          <p class="text-[11px] font-semibold text-amber-200/95 flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#C69749] shrink-0"></span>
            <span class="truncate">${reel.stats}</span>
          </p>
        </div>
      `;

      reelsGrid.appendChild(btn);
    });
  }

  function loadReelIntoModal(index) {
    const reel = REELS[index];
    if (!reel || !reelIframe) return;
    activeReelIndex = index;

    if (reelLoader) reelLoader.classList.remove('hidden');
    if (reelModalTitle) reelModalTitle.textContent = reel.title;
    if (reelModalStats) reelModalStats.textContent = `${reel.tag} • ${reel.stats}`;
    if (reelExternalLink) reelExternalLink.href = reel.url;

    const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
      reel.url
    )}&show_text=false&width=380&autoplay=true`;

    reelIframe.src = embedUrl;
  }

  function openReelModal(index) {
    if (!reelModal) return;
    loadReelIntoModal(index);

    reelModal.classList.remove('hidden');
    reelModal.classList.add('flex');
    requestAnimationFrame(() => {
      reelModal.classList.remove('opacity-0');
      reelModalPanel.classList.remove('scale-95', 'opacity-0');
    });
    document.body.classList.add('overflow-hidden');
  }

  function closeReelModal() {
    if (!reelModal || reelModal.classList.contains('hidden')) return;
    reelModal.classList.add('opacity-0');
    reelModalPanel.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      reelModal.classList.add('hidden');
      reelModal.classList.remove('flex');
      if (reelIframe) reelIframe.src = '';
      document.body.classList.remove('overflow-hidden');
    }, 240);
  }

  if (reelIframe && reelLoader) {
    reelIframe.addEventListener('load', () => {
      if (reelIframe.src) {
        reelLoader.classList.add('hidden');
      }
    });
  }

  if (reelModalCloseBtn) reelModalCloseBtn.addEventListener('click', closeReelModal);
  if (reelModal) {
    reelModal.addEventListener('click', (e) => {
      if (e.target === reelModal) closeReelModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeReelModal();
    } else if (reelModal && !reelModal.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') {
        loadReelIntoModal((activeReelIndex + 1) % REELS.length);
      } else if (e.key === 'ArrowRight') {
        loadReelIntoModal((activeReelIndex - 1 + REELS.length) % REELS.length);
      }
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileMenuLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add('shadow-md', 'bg-white/95');
      navbar.classList.remove('bg-white/85');
    } else {
      navbar.classList.remove('shadow-md', 'bg-white/95');
      navbar.classList.add('bg-white/85');
    }
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Inquiry Form -> opens formatted WhatsApp message or shows feedback
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim();
      const phone = document.getElementById('inq-phone').value.trim();
      const product = document.getElementById('inq-product').value;
      const message = document.getElementById('inq-message').value.trim();

      const fullText = [
        `مرحباً ${COMPANY_INFO.nameAr}،`,
        `الاسم: ${name}`,
        `رقم الهاتف: ${phone}`,
        `المنتج المطلوب: ${product}`,
        message ? `التفاصيل: ${message}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      if (formFeedback) {
        formFeedback.classList.remove('hidden');
        formFeedback.innerHTML = `
          تم تجهيز طلبك بنجاح يا <strong class="font-bold">${name}</strong>.
          سيتم تحويلك الآن إلى واتساب الشركة، أو يمكنك مراسلتنا عبر البريد:
          <a href="mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
            `طلب توريد - ${product}`
          )}&body=${encodeURIComponent(fullText)}" class="underline font-bold">${COMPANY_INFO.email}</a>
        `;
      }

      const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(fullText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Initial render
  renderProducts(activeCategory);
  renderReels();
});
