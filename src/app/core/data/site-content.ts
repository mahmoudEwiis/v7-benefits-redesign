import { asset } from '../config';
import { Localized } from '../i18n/i18n';
import {
  Feature,
  Flavor,
  NavLink,
  NewsEvent,
  ProductLine,
  Testimonial,
} from '../models/content.models';

export const NAV_LINKS: NavLink[] = [
  { label: { ar: 'من نحن', en: 'About us' }, fragment: 'about' },
  { label: { ar: 'منتجاتنا', en: 'Products' }, fragment: 'products' },
  { label: { ar: 'الفعاليات', en: 'Events' }, fragment: 'events' },
  { label: { ar: 'اتصل بنا', en: 'Contact us' }, fragment: 'contact' },
];

export const FEATURES: Feature[] = [
  { icon: 'leaf', title: { ar: 'بدون مواد حافظة', en: 'No preservatives' } },
  { icon: 'shield', title: { ar: 'معزز للمناعة', en: 'Immune booster' } },
  { icon: 'spark', title: { ar: 'فيتامينات خاصة', en: 'Special vitamins' } },
  { icon: 'honey', title: { ar: 'عسل النحل', en: 'Honey bee' } },
  { icon: 'moon', title: { ar: 'خالٍ من الكافيين', en: 'No caffeine' } },
  { icon: 'drop', title: { ar: 'نكهات طبيعية ١٠٠٪', en: '100% natural flavors' } },
];

export const ABOUT_TEXT: Localized = {
  ar: 'لقد ابتكرنا مشروبًا يتجاوز كونه منعشًا فحسب، بل صُمم ليساعدك على الشعور بأفضل حالاتك. بسيط وطبيعي ومليء بالفوائد، إنه فوران مع قليل من العناية الإضافية.',
  en: "We created a drink that's more than just refreshing, it's made to help you feel your best. Simple, natural, and packed with goodness, it's sparkle with a little extra care.",
};

const SUMMER: Localized = { ar: 'إصدار الصيف', en: 'Summer edition' };

const V7_FLAVORS: Flavor[] = [
  { id: 'cream-soda', name: { ar: 'كريم صودا', en: 'Cream Soda' }, label: 'CREAM SODA', color: '#e9b872', accent: '#fff1d6', image: asset('products/cream-soda.webp'), badge: SUMMER },
  { id: 'pink-lemonade', name: { ar: 'عصير الليمون الوردي', en: 'Pink Lemonade' }, label: 'PINK LEMONADE', color: '#ef6f9c', accent: '#ffd6e5', image: asset('products/pink-lemonade.webp') },
  { id: 'pomegranate', name: { ar: 'رمان', en: 'Pomegranate' }, label: 'POMEGRANATE', color: '#b91c3c', accent: '#ff8fa3', image: asset('products/pomegranate.webp') },
  { id: 'blueberry', name: { ar: 'بلوبيري', en: 'Blueberry' }, label: 'BLUEBERRY', color: '#4146b8', accent: '#a9b1ff', image: asset('products/blueberry.webp') },
  { id: 'lemon-mint', name: { ar: 'ليمون نعناع', en: 'Lemon Mint' }, label: 'LEMON MINT', color: '#7cbf3a', accent: '#e4f8b8', image: asset('products/lemon-mint.webp') },
  { id: 'pina-colada', name: { ar: 'بينا كولادة', en: 'Piña Colada' }, label: 'PIÑA COLADA', color: '#f2c230', accent: '#fff3b0', image: asset('products/pina-colada.webp') },
];

const MALT_FLAVORS: Flavor[] = [
  { id: 'pineapple-malt', name: { ar: 'ڤي7 شعير الأناناس', en: 'V7 Pineapple Malt' }, label: 'PINEAPPLE MALT', color: '#e39a2d', accent: '#ffe0a8', image: asset('products/pineapple-malt.webp') },
  { id: 'apple-malt', name: { ar: 'ڤي7 شعير التفاح', en: 'V7 Apple Malt' }, label: 'APPLE MALT', color: '#6aa93a', accent: '#d6f5b5', image: asset('products/apple-malt.webp') },
];

const SUPER_SODA_FLAVORS: Flavor[] = [
  { id: 'v-orange', name: { ar: 'ڤي أورانج', en: 'V Orange' }, label: 'V ORANGE', color: '#f27a1a', accent: '#ffd2a8', image: asset('products/v-orange.webp') },
  { id: 'v-super-soda', name: { ar: 'ڤي سوبر صودا', en: 'V Cola' }, label: 'SUPER SODA', color: '#248acc', accent: '#bfe3fb', image: asset('products/v-super-soda.webp') },
  { id: 'v-diet-cola', name: { ar: 'ڤي دايت كولا', en: 'V Diet Cola' }, label: 'DIET COLA', color: '#2a2a2a', accent: '#bdbdbd', image: asset('products/v-diet-cola.webp') },
  { id: 'v-lemon', name: { ar: 'ڤي ليمون', en: 'V Lemon' }, label: 'V LEMON', color: '#e8c81a', accent: '#fff6a6', image: asset('products/v-lemon.webp') },
];

const LINEUP_COPY: Localized = {
  ar: 'سواء كنت ترغب في دفعة انتعاش خالية من الكافيين، أو انتعاش لذيذ من الحمضيات، أو مشروب خالي من السكر، فإن هذه المجموعة تقدم لك كل هذا وأكثر مع نكهات جديدة ومكونات طبيعية نقية.',
  en: 'Whether you want a caffeine-free kick, a zesty citrus boost or a zero-sugar classic, this lineup delivers the purest refreshment with bold flavor and clean ingredients.',
};

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'v7',
    title: 'V7',
    description: {
      ar: 'V7 غني بالڤيتامينات الأساسية ويحتوي على مكونات طبيعية ١٠٠٪ لتعطيك دفعة قوية من الانتعاش، سواء كنت تبحث عن نكهة استوائية أو مذاق منعش من الفواكه الطبيعية، كل تجربة ستقدم لك طعمًا رائعًا وفوائد حقيقية.',
      en: "Enriched with essential vitamins, V7 is packed with 100% natural ingredients for a refreshing boost. Whether you're looking for a tropical escape or a fruity pick-me-up, each sip brings great taste with functional benefits.",
    },
    flavors: V7_FLAVORS,
  },
  {
    id: 'malt',
    title: 'V7 FLAVORED MALT',
    description: {
      ar: 'سواء كنت تريد مشروبًا خاليًا من الكافيين أو مشروبًا حمضيًا منعشًا أو مشروبًا كلاسيكيًا خاليًا من السكر، فإن هذه المجموعة تقدم لك أنقى مشروب منعش بنكهة جريئة ومكونات نظيفة.',
      en: LINEUP_COPY.en,
    },
    flavors: MALT_FLAVORS,
  },
  { id: 'super-soda', title: 'V SUPER SODA', description: LINEUP_COPY, flavors: SUPER_SODA_FLAVORS },
];

export const ALL_FLAVORS: Flavor[] = PRODUCT_LINES.flatMap((line) => line.flavors);

export const TESTIMONIALS: Testimonial[] = [
  {
    name: { ar: 'أحمد عوض', en: 'Ahmed Awad' },
    rating: 5,
    quote: {
      ar: 'فخورون بدعم علامة تجارية مصرية أصيلة تُقدم منتجاتها بأعلى معايير الجودة! طعم V7 رائع، منعش للغاية، ولن تتخيل أبدًا أنه خيار صحي، حتى الكولا خالية من الكافيين.',
      en: 'Proud to support a homegrown Egyptian brand that actually delivers! V7 tastes amazing, super refreshing, and you’d never guess it’s a healthier option, even the cola has zero caffeine.',
    },
  },
  {
    name: { ar: 'نهلة علي', en: 'Nahla Ali' },
    rating: 5,
    quote: {
      ar: 'V7 هو خياري الأمثل لاستراحة خفيفة ومنعشة. يعجبني أيضًا أن الكولا خالية من الكافيين!',
      en: 'V7 is my go-to for a light, refreshing break. Love that the cola has no caffeine too!',
    },
  },
  {
    name: { ar: 'علي عمرو', en: 'Ali Amr' },
    rating: 5,
    quote: {
      ar: 'V7 يُقدّم نكهةً مُنعشةً دون الشعور بالذنب. إنه مُنعش، مصنوعٌ في مصر، ويُضفي لمسةً ذكيةً عندما ترغب في شيءٍ لذيذٍ وصحيٍّ في الوقت نفسه.',
      en: 'V7 brings the flavor without the guilt. It’s refreshing, made in Egypt, and feels like a smart swap when you want something tasty but still healthy.',
    },
  },
  {
    name: { ar: 'حبيبة أشرف', en: 'Habiba Ashraf' },
    rating: 5,
    quote: {
      ar: 'هل تشتهي شيئًا باردًا وفوارًا؟ V7 يُلبي طلبك. طعمه رائع!',
      en: 'Craving something cold and fizzy? V7 nails it. Tastes amazing!',
    },
  },
  {
    name: { ar: 'أحمد إبراهيم', en: 'Ahmed Ibrahim' },
    rating: 5,
    quote: {
      ar: 'V7 يُقدّم أداءً رائعًا على جميع الأصعدة. يُسعدني معرفة أنه خيار طبيعي دون التضحية بمذاقه.',
      en: 'V7 delivers on all fronts. Love knowing it’s a natural choice without sacrificing taste.',
    },
  },
  {
    name: { ar: 'علياء عماد', en: 'Aliaa Emad' },
    rating: 5,
    quote: {
      ar: 'طريقة خالية من الشعور بالذنب للاستمتاع بمشروب بارد!',
      en: 'A guilt-free way to enjoy a cold drink!',
    },
  },
];

export const EVENTS: NewsEvent[] = [
  { title: { ar: 'حملة كأس العالم', en: 'World Cup campaign' }, image: asset('events/world-cup.webp'), href: '#events' },
  { title: { ar: 'OC سبورت', en: 'OC Sport' }, image: asset('events/oc-sport.webp'), href: '#events' },
  { title: { ar: 'ذا جيم', en: 'The Game' }, image: asset('events/the-game.webp'), href: '#events' },
];

export const FOOTER_LINKS: Localized[] = [
  { ar: 'الرئيسية', en: 'Home' },
  { ar: 'تعرف على الفريق', en: 'Meet the team' },
  { ar: 'منتجاتنا', en: 'Products' },
  { ar: 'جدنا', en: 'Find us' },
  { ar: 'الفعاليات', en: 'News' },
  { ar: 'التوظيف', en: 'Careers' },
];

export const BRAND_VIDEO = {
  youtubeId: 'tNRFHvvzjfE',
  poster: asset('video/poster.webp'),
  title: {
    ar: 'هل أنت مستعد لاكتشاف مشروبك المفضل الجديد؟',
    en: 'Ready to discover your new favorite drink?',
  } satisfies Localized,
};

/** Where the "contact us" CTA points until a dedicated contact page exists. */
export const CONTACT_URL = 'https://v7-benefits.com/';
