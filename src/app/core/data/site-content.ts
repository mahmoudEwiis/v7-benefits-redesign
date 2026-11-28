import { media } from '../config';
import {
  Feature,
  Flavor,
  NavLink,
  NewsEvent,
  ProductLine,
  Testimonial,
} from '../models/content.models';

export const NAV_LINKS: NavLink[] = [
  { label: 'من نحن', fragment: 'about' },
  { label: 'منتجاتنا', fragment: 'products' },
  { label: 'الفعاليات', fragment: 'events' },
  { label: 'اتصل بنا', fragment: 'contact' },
];

export const FEATURES: Feature[] = [
  { icon: 'leaf', title: 'بدون مواد حافظة' },
  { icon: 'shield', title: 'معزز للمناعة' },
  { icon: 'spark', title: 'فيتامينات خاصة' },
  { icon: 'honey', title: 'عسل النحل' },
  { icon: 'moon', title: 'خالٍ من الكافيين' },
  { icon: 'drop', title: 'نكهات طبيعية ١٠٠٪' },
];

export const ABOUT_TEXT =
  'لقد ابتكرنا مشروبًا يتجاوز كونه منعشًا فحسب، بل صُمم ليساعدك على الشعور بأفضل حالاتك. بسيط وطبيعي ومليء بالفوائد، إنه فوران مع قليل من العناية الإضافية.';

const V7_FLAVORS: Flavor[] = [
  { id: 'cream-soda', name: 'كريم صودا', label: 'CREAM SODA', color: '#e9b872', accent: '#fff1d6', image: media('2026/07/Cream-Soda.webp'), badge: 'إصدار الصيف' },
  { id: 'pink-lemonade', name: 'عصير الليمون الوردي', label: 'PINK LEMONADE', color: '#ef6f9c', accent: '#ffd6e5', image: media('2026/06/Pink-Lemonade.webp') },
  { id: 'pomegranate', name: 'رمان', label: 'POMEGRANATE', color: '#b91c3c', accent: '#ff8fa3', image: media('2025/03/Pomegranate-1.webp') },
  { id: 'blueberry', name: 'بلوبيري', label: 'BLUEBERRY', color: '#4146b8', accent: '#a9b1ff', image: media('2025/03/Blueberry-2.webp') },
  { id: 'lemon-mint', name: 'ليمون نعناع', label: 'LEMON MINT', color: '#7cbf3a', accent: '#e4f8b8', image: media('2025/03/Lemon-Mint.webp') },
  { id: 'pina-colada', name: 'بينا كولادة', label: 'PIÑA COLADA', color: '#f2c230', accent: '#fff3b0', image: media('2025/03/Pinacolada-2.webp') },
];

const MALT_FLAVORS: Flavor[] = [
  { id: 'pineapple-malt', name: 'ڤي7 شعير الأناناس', label: 'PINEAPPLE MALT', color: '#e39a2d', accent: '#ffe0a8', image: media('2025/04/Malt-copy-1.webp') },
  { id: 'apple-malt', name: 'ڤي7 شعير التفاح', label: 'APPLE MALT', color: '#6aa93a', accent: '#d6f5b5', image: media('2026/06/Apple-Malt.webp') },
];

const SUPER_SODA_FLAVORS: Flavor[] = [
  { id: 'v-orange', name: 'ڤي أورانج', label: 'V ORANGE', color: '#f27a1a', accent: '#ffd2a8', image: media('2026/10/Orange-2-res.webp') },
  { id: 'v-super-soda', name: 'ڤي سوبر صودا', label: 'SUPER SODA', color: '#248acc', accent: '#bfe3fb', image: media('2025/03/VSS.webp') },
  { id: 'v-diet-cola', name: 'ڤي دايت كولا', label: 'DIET COLA', color: '#2a2a2a', accent: '#bdbdbd', image: media('2025/03/VSS-Diet.webp') },
  { id: 'v-lemon', name: 'ڤي ليمون', label: 'V LEMON', color: '#e8c81a', accent: '#fff6a6', image: media('2025/04/Lemon.webp') },
];

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'v7',
    title: 'V7',
    description:
      'V7 غني بالڤيتامينات الأساسية ويحتوي على مكونات طبيعية ١٠٠٪ لتعطيك دفعة قوية من الانتعاش، سواء كنت تبحث عن نكهة استوائية أو مذاق منعش من الفواكه الطبيعية، كل تجربة ستقدم لك طعمًا رائعًا وفوائد حقيقية.',
    flavors: V7_FLAVORS,
  },
  {
    id: 'malt',
    title: 'V7 FLAVORED MALT',
    description:
      'سواء كنت تريد مشروبًا خاليًا من الكافيين أو مشروبًا حمضيًا منعشًا أو مشروبًا كلاسيكيًا خاليًا من السكر، فإن هذه المجموعة تقدم لك أنقى مشروب منعش بنكهة جريئة ومكونات نظيفة.',
    flavors: MALT_FLAVORS,
  },
  {
    id: 'super-soda',
    title: 'V SUPER SODA',
    description:
      'سواء كنت ترغب في دفعة انتعاش خالية من الكافيين، أو انتعاش لذيذ من الحمضيات، أو مشروب خالي من السكر، فإن هذه المجموعة تقدم لك كل هذا وأكثر مع نكهات جديدة ومكونات طبيعية نقية.',
    flavors: SUPER_SODA_FLAVORS,
  },
];

export const ALL_FLAVORS: Flavor[] = PRODUCT_LINES.flatMap((line) => line.flavors);

export const TESTIMONIALS: Testimonial[] = [
  { name: 'أحمد عوض', rating: 5, quote: 'فخورون بدعم علامة تجارية مصرية أصيلة تُقدم منتجاتها بأعلى معايير الجودة! طعم V7 رائع، منعش للغاية، ولن تتخيل أبدًا أنه خيار صحي، حتى الكولا خالية من الكافيين.' },
  { name: 'نهلة علي', rating: 5, quote: 'V7 هو خياري الأمثل لاستراحة خفيفة ومنعشة. يعجبني أيضًا أن الكولا خالية من الكافيين!' },
  { name: 'علي عمرو', rating: 5, quote: 'V7 يُقدّم نكهةً مُنعشةً دون الشعور بالذنب. إنه مُنعش، مصنوعٌ في مصر، ويُضفي لمسةً ذكيةً عندما ترغب في شيءٍ لذيذٍ وصحيٍّ في الوقت نفسه.' },
  { name: 'حبيبة أشرف', rating: 5, quote: 'هل تشتهي شيئًا باردًا وفوارًا؟ V7 يُلبي طلبك. طعمه رائع!' },
  { name: 'أحمد إبراهيم', rating: 5, quote: 'V7 يُقدّم أداءً رائعًا على جميع الأصعدة. يُسعدني معرفة أنه خيار طبيعي دون التضحية بمذاقه.' },
  { name: 'علياء عماد', rating: 5, quote: 'طريقة خالية من الشعور بالذنب للاستمتاع بمشروب بارد!' },
];

export const EVENTS: NewsEvent[] = [
  { title: 'حملة كأس العالم', image: media('2025/03/event1.jpg'), href: '#events' },
  { title: 'OC سبورت', image: media('2025/03/event2.jpg'), href: '#events' },
  { title: 'ذا جيم', image: media('2025/03/event3.jpg'), href: '#events' },
];

export const FOOTER_LINKS: string[] = ['الرئيسية', 'تعرف على الفريق', 'منتجاتنا', 'جدنا', 'الفعاليات', 'التوظيف'];

export const BRAND_VIDEO = {
  youtubeId: 'tNRFHvvzjfE',
  poster: media('2025/03/banner2.jpg'),
  title: 'هل أنت مستعد لاكتشاف مشروبك المفضل الجديد؟',
};

/** Where the "contact us" CTA points until a dedicated contact page exists. */
export const CONTACT_URL = 'https://v7-benefits.com/ar/';
