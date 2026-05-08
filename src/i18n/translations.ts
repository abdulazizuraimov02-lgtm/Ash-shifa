export type Language = 'uz' | 'ru' | 'en';

export interface Translation {
  heroTitle: string;
  heroSubtitle: string;
  buyNow: string;
  orderNow: string;
  featuredProducts: string;
  honeyBenefits: string;
  sunnahSection: string;
  whyChooseUs: string;
  customerReviews: string;
  deliveryGuarantee: string;
  footerCTA: string;
  cart: string;
  checkout: string;
  total: string;
  contactUs: string;
  aboutUs: string;
  faq: string;
  shop: string;
  quickOrder: string;
  ingredients: string;
  howToUse: string;
  shippingInfo: string;
}

export const translations: Record<Language, Translation> = {
  uz: {
    heroTitle: "Tabiat In'omi, Shifo Manbai",
    heroSubtitle: "Ash Shifa — Sunnatga muvofiq, halol va sof asal mahsulotlari. Salomatligingiz va oilangiz uchun eng sarasi.",
    buyNow: "Sotib olish",
    orderNow: "Buyurtma berish",
    featuredProducts: "Siz uchun saralangan",
    honeyBenefits: "Asalning shifobaxsh xususiyatlari",
    sunnahSection: "Sunnat va Shifo",
    whyChooseUs: "Nima uchun Ash Shifa?",
    customerReviews: "Mijozlarimiz fikrlari",
    deliveryGuarantee: "Yetkazib berish va kafolat",
    footerCTA: "Salomatlik sari ilk qadamni qo'ying",
    cart: "Savat",
    checkout: "To'lov",
    total: "Jami",
    contactUs: "Bog'lanish",
    aboutUs: "Biz haqimizda",
    faq: "Ko'p so'raladigan savollar",
    shop: "Do'kon",
    quickOrder: "Tezkor buyurtma",
    ingredients: "Tarkibi",
    howToUse: "Qo'llash usuli",
    shippingInfo: "Yetkazib berish",
  },
  ru: {
    heroTitle: "Дар Природы, Источник Исцеления",
    heroSubtitle: "Ash Shifa — Халяльные и натуральные медовые продукты согласно Сунне. Лучшее для вашего здоровья и семьи.",
    buyNow: "Купить сейчас",
    orderNow: "Заказать",
    featuredProducts: "Избранные продукты",
    honeyBenefits: "Целебные свойства меда",
    sunnahSection: "Сунна и Исцеление",
    whyChooseUs: "Почему Ash Shifa?",
    customerReviews: "Отзывы клиентов",
    deliveryGuarantee: "Доставка и гарантия",
    footerCTA: "Сделайте первый шаг к здоровью",
    cart: "Корзина",
    checkout: "Оформление",
    total: "Итого",
    contactUs: "Контакт",
    aboutUs: "О нас",
    faq: "Часто задаваемые вопросы",
    shop: "Магазин",
    quickOrder: "Быстрый заказ",
    ingredients: "Состав",
    howToUse: "Способ применения",
    shippingInfo: "Доставка",
  },
  en: {
    heroTitle: "Nature's Gift, Source of Healing",
    heroSubtitle: "Ash Shifa — Halal and pure honey products according to Sunnah. The best for your health and family.",
    buyNow: "Buy Now",
    orderNow: "Order Now",
    featuredProducts: "Featured Products",
    honeyBenefits: "Benefits of Honey",
    sunnahSection: "Sunnah & Healing",
    whyChooseUs: "Why Ash Shifa?",
    customerReviews: "Customer Reviews",
    deliveryGuarantee: "Delivery & Guarantee",
    footerCTA: "Take the first step towards health",
    cart: "Cart",
    checkout: "Checkout",
    total: "Total",
    contactUs: "Contact",
    aboutUs: "About Us",
    faq: "FAQ",
    shop: "Shop",
    quickOrder: "Quick Order",
    ingredients: "Ingredients",
    howToUse: "How to Use",
    shippingInfo: "Shipping Info",
  }
};
