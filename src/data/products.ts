export interface Product {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  image: string;
  category: string;
  weight: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: {
      uz: 'Tog\' asali (Premium)',
      ru: 'Горный мед (Премиум)',
      en: 'Mountain Honey (Premium)'
    },
    description: {
      uz: 'Tyan-Shan tog\'larining eng toza gullaridan yig\'ilgan shifobaxsh asal.',
      ru: 'Лечебный мед, собранный с чистейших цветов Тянь-Шаньских гор.',
      en: 'Healing honey collected from the purest flowers of the Tian Shan mountains.'
    },
    price: 15.00,
    image: 'ash_shifa_product_honey_premium',
    category: 'honey',
    weight: '500g'
  },
  {
    id: '2',
    name: {
      uz: 'Seder asali (Yaman)',
      ru: 'Сидр мед (Йемен)',
      en: 'Sidr Honey (Yemen)'
    },
    description: {
      uz: 'Dunyodagi eng noyob va foydali asallardan biri.',
      ru: 'Один из самых редких и полезных медов в мире.',
      en: 'One of the rarest and most beneficial honeys in the world.'
    },
    price: 45.00,
    image: 'ash_shifa_product_honey_premium',
    category: 'honey',
    weight: '250g'
  },
  {
    id: '3',
    name: {
      uz: 'Gulli asal',
      ru: 'Цветочный мед',
      en: 'Flower Honey'
    },
    description: {
      uz: 'Turli xildagi dorivor giyohlardan olingan tabiiy quvvat manbai.',
      ru: 'Натуральный источник энергии из различных лекарственных трав.',
      en: 'A natural source of energy from various medicinal herbs.'
    },
    price: 12.00,
    image: 'ash_shifa_product_honey_premium',
    category: 'honey',
    weight: '1kg'
  }
];
