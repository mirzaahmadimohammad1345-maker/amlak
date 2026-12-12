export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  phoneHref: string;
  email: string;
  bio: string;
}

export const agents: Agent[] = [
  {
    id: 'daniel-morgan',
    name: 'دانیل مورگان',
    role: 'مدیرعامل',
    image: '/images/team-daniel.jpg',
    phone: '۵۵۵ ۲۴۶ ۷۸۹۰',
    phoneHref: 'tel:+15552467890',
    email: 'daniel@horizonproperties.com',
    bio: 'هجده سال نمایندگی خانه‌های شاخص از نظر معماری در تگزاس و سواحل غرب.',
  },
  {
    id: 'olivia-carter',
    name: 'اولیویا کارتر',
    role: 'مشاور املاک لوکس',
    image: '/images/team-olivia.jpg',
    phone: '۵۵۵ ۲۴۶ ۷۸۹۱',
    phoneHref: 'tel:+15552467891',
    email: 'olivia@horizonproperties.com',
    bio: 'متخصص اقامتگاه‌های ساحلی و کنار آب، با پیشینه‌ای در معماری داخلی.',
  },
  {
    id: 'james-wilson',
    name: 'جیمز ویلسون',
    role: 'مشاور سرمایه‌گذاری',
    image: '/images/team-james.jpg',
    phone: '۵۵۵ ۲۴۶ ۷۸۹۲',
    phoneHref: 'tel:+15552467892',
    email: 'james@horizonproperties.com',
    bio: 'مشاور مشتریان خصوصی و دفاتر خانوادگی در خرید ملک درآمدزا و سرمایه‌گذاری بلندمدت.',
  },
  {
    id: 'sophia-bennett',
    name: 'سوفیا بنت',
    role: 'کارشناس ارشد املاک',
    image: '/images/team-sophia.jpg',
    phone: '۵۵۵ ۲۴۶ ۷۸۹۳',
    phoneHref: 'tel:+15552467893',
    email: 'sophia@horizonproperties.com',
    bio: 'مسئول بازدیدهای خصوصی و جابه‌جایی خریدارانی که از اروپا و خلیج فارس می‌آیند.',
  },
];

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 'luxury-home-sales',
    index: '۰۱',
    title: 'فروش خانه‌های لوکس',
    description: 'نمایندگی سنجیده برای خانه‌های استثنایی، از بازدید خصوصی تا امضای قرارداد.',
    detail:
      'هر اقامتگاه را با عکاسی معماری، متنی سنجیده و شبکه‌ای خصوصی از خریداران واجد شرایط معرفی می‌کنیم. مذاکره بی‌سروصدا و به نفع شما انجام می‌شود.',
    image: '/images/lakeside-modern-villa.jpg',
  },
  {
    id: 'property-investment',
    index: '۰۲',
    title: 'سرمایه‌گذاری ملکی',
    description: 'خرید و استراتژی پرتفوی بر پایه داده، برای املاک درآمدزا.',
    detail:
      'مدل‌سازی بازده، تحلیل املاک مشابه و برنامه‌ریزی دوره نگهداری، تا هر خرید با یک منطق مالی روشن سنجیده شود، نه با حال‌وهوای بازار.',
    image: '/images/downtown-penthouse.jpg',
  },
  {
    id: 'property-marketing',
    index: '۰۳',
    title: 'بازاریابی ملک',
    description: 'عکاسی معماری، فیلم و کمپین‌های تحریریه که خانه شما را در جایگاه درست می‌نشاند.',
    detail:
      'تیمی خلاق در ساعت آبی عکاسی می‌کند، تدوین را درون‌مجموعه انجام می‌دهد و ملک شما را در نشریاتی قرار می‌دهد که خریدار واقعاً می‌خواند.',
    image: '/images/gallery-living-1.jpg',
  },
  {
    id: 'real-estate-advisory',
    index: '۰۴',
    title: 'مشاوره املاک',
    description: 'هوش بازار و مشاوره برای مالکان، سازندگان و دفاتر خانوادگی.',
    detail:
      'مشاوره مستقل درباره زمان، قیمت‌گذاری، ساختار و فروش، بر پایه معاملاتی که پیش از رسیدن به بازار عمومی می‌بینیم.',
    image: '/images/gallery-hall.jpg',
  },
  {
    id: 'property-valuation',
    index: '۰۵',
    title: 'ارزش‌گذاری ملک',
    description: 'ارزیابی دقیق بر پایه فروش‌های مشابه و تقاضای کنونی.',
    detail:
      'ارزش‌گذاری قابل دفاع بر پایه املاک مشابه تأییدشده، ارزیابی وضعیت بنا و داده‌های جذب در زیربازار خاص شما.',
    image: '/images/gallery-kitchen-2.jpg',
  },
  {
    id: 'relocation-services',
    index: '۰۶',
    title: 'خدمات جابه‌جایی',
    description: 'جابه‌جایی بی‌دغدغه برای خریدارانی که از شهر یا کشور دیگری می‌آیند.',
    detail:
      'آشنایی با محله، معرفی مدرسه و نیروی خدماتی، و یک نقطه تماس واحد از نخستین بازدید تا تحویل کلید.',
    image: '/images/interior-living.jpg',
  },
];

export interface Principle {
  index: string;
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    index: '۰۱',
    title: 'نگاه معماری',
    description:
      'خانه‌ها را برای طراحی، جنس مصالح و موقعیتشان نمایندگی می‌کنیم — نه فقط برای نشانی‌شان.',
  },
  {
    index: '۰۲',
    title: 'نمایندگی محرمانه',
    description:
      'بازدیدهای خصوصی و مذاکره سنجیده برای خریداران و فروشندگانی که به محرمانگی اهمیت می‌دهند.',
  },
  {
    index: '۰۳',
    title: 'شناخت محلی',
    description:
      'شناخت عمیق بازار در آستین، سواحل و بازارهای کوهستانی که کوچه‌به‌کوچه می‌شناسیم.',
  },
  {
    index: '۰۴',
    title: 'همراهی کامل',
    description:
      'از نخستین بازدید تا آخرین امضا، یک تیم باتجربه در کنار شما می‌ماند.',
  },
];

export const stats = [
  { value: '۱۸', label: 'سال تجربه' },
  { value: '۲٫۴ میلیارد', label: 'دلار ملک فروخته‌شده' },
  { value: '۶۴۰', label: 'خانه معرفی‌شده' },
  { value: '۹۶٪', label: 'معرفی مشتریان' },
];

export const site = {
  name: 'املاک افق',
  tagline: 'خانه‌ها و سرمایه‌گذاری‌های استثنایی',
  phone: '۵۵۵ ۲۴۶ ۷۸۹۰',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: 'خیابان وست‌لیک، پلاک ۱۸۰۰، واحد ۴۰۰\nآستین، تگزاس ۷۸۷۰۱',
  hours: 'دوشنبه تا جمعه، ۹ تا ۱۸ (وقت مرکزی آمریکا)',
  description:
    'املاک افق، مجموعه‌ای معماری از خانه‌های استثنایی و سرمایه‌گذاری‌های سنجیده در بهترین موقعیت‌ها را نمایندگی می‌کند.',
  socials: [
    { label: 'اینستاگرام', href: 'https://instagram.com' },
    { label: 'لینکدین', href: 'https://linkedin.com' },
    { label: 'پینترست', href: 'https://pinterest.com' },
  ],
};

export const navLinks = [
  { label: 'خانه', to: '/' },
  { label: 'املاک', to: '/properties' },
  { label: 'درباره ما', to: '/about' },
  { label: 'خدمات', to: '/services' },
  { label: 'تیم', to: '/team' },
  { label: 'تماس', to: '/contact' },
];
