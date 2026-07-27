import lotusDelight from '../assets/lotus delight.jpeg';
import chocoBliss from '../assets/choco bliss.jpeg';
import kunafaD8 from '../assets/kunafa d8.jpeg';
import organicDateSeeds from '../assets/Organic date seeds.jpeg';
import dateSeed from '../assets/date seed.jpeg';
import dateSeedSoap from '../assets/date seed soap.jpeg';
import dateSeedOil from '../assets/date seed oil.jpeg';
import d8ElixirScrub from '../assets/d8 elixir scrub.jpeg';
import dateSugar from '../assets/date sugar.jpeg';
import dateSugar190gm from '../assets/date sugar 190gm.jpeg';
import dateSyrup from '../assets/date syrup.jpeg';
import chocoD8 from '../assets/choco d8 450g.jpeg';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
  description: string;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 'lotus-delight',
    name: 'Lotus Delight',
    price: 599,
    category: 'Stuffed Dates',
    image: lotusDelight,
    badge: 'Bestseller',
    description: 'Premium Medjool date enveloped in crushed Lotus biscuit and infused with a creamy caramel core.',
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 'choco-bliss',
    name: 'Choco Bliss',
    price: 599,
    category: 'Stuffed Dates',
    image: chocoBliss,
    description: 'Hand-pitted date generously coated in 72% dark artisan chocolate with a hint of sea salt.',
    rating: 4.7,
    reviews: 89,
  },
  {
    id: 'kunafa-d8',
    name: 'Kunafa D8',
    price: 699,
    category: 'Stuffed Dates',
    image: kunafaD8,
    badge: 'New',
    description: 'Dates stuffed with crispy kunafa strands and sweet cheese filling, a Middle Eastern masterpiece.',
    rating: 4.9,
    reviews: 56,
  },
  {
    id: 'organic-date-seeds',
    name: 'Organic Date Seeds',
    price: 399,
    category: 'Date Wellness',
    image: organicDateSeeds,
    badge: 'Organic',
    description: 'Sustainably sourced whole organic date seeds, perfect for grinding into powder or oil extraction.',
    rating: 4.6,
    reviews: 43,
  },
  {
    id: 'date-seed-coffee',
    name: 'Date Seed Coffee',
    price: 499,
    category: 'Date Wellness',
    image: dateSeed,
    badge: 'Caffeine Free',
    description: 'A rich, roasted caffeine-free alternative made from premium date seeds with a warm, nutty profile.',
    rating: 4.7,
    reviews: 62,
  },
  {
    id: 'date-seed-soap',
    name: 'Date Seed Soap',
    price: 349,
    category: 'Beauty & Wellness',
    image: dateSeedSoap,
    description: 'Natural exfoliating soap infused with date seed powder and nourishing oils for radiant skin.',
    rating: 4.8,
    reviews: 78,
  },
  {
    id: 'd8-elixir-scrub',
    name: 'D8 Elixir Scrub',
    price: 279,
    category: 'Beauty & Wellness',
    image: d8ElixirScrub,
    description: 'Luxurious body scrub blending date seed exfoliants with hydrating botanical elixirs.',
    rating: 4.6,
    reviews: 51,
  },
  {
    id: 'date-sugar',
    name: 'Date Sugar',
    price: 249,
    category: 'Date Sugar & Syrups',
    image: dateSugar190gm,
    badge: 'Pantry Essential',
    description: 'A natural, unrefined alternative to conventional sweeteners. Made from 100% dehydrated, finely ground dates. 190g.',
    rating: 4.9,
    reviews: 45,
  },
  {
    id: 'date-syrup',
    name: 'Date Syrup',
    price: 949,
    category: 'Date Sugar & Syrups',
    image: dateSyrup,
    description: 'Rich, velvety liquid sweetener made from pure date extract. Perfect for pancakes, desserts, and marinades.',
    rating: 4.8,
    reviews: 93,
  },
  {
    id: 'date-seed-oil',
    name: 'Date Seed Oil',
    price: 999,
    category: 'Beauty & Wellness',
    image: dateSeedOil,
    badge: 'Premium',
    description: 'Cold-pressed luxury oil from date seeds, packed with oleic acid and Vitamin E for skin and hair nourishment.',
    rating: 4.9,
    reviews: 67,
  },
  {
    id: 'choco-d8',
    name: 'Choco D8',
    price: 799,
    category: 'Stuffed Dates',
    image: chocoD8,
    badge: 'Premium',
    description: 'Our signature 450g assortment of chocolate-enrobed dates with premium fillings. A gifting masterpiece.',
    rating: 4.8,
    reviews: 112,
  },
];

export const categories = ['All Products', 'Stuffed Dates', 'Date Wellness', 'Date Sugar & Syrups', 'Beauty & Wellness'];
