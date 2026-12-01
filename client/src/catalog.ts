export type CategoryId = 'komputery' | 'monitory' | 'gry' | 'akcesoria';

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  short: string;
  icon: 'laptop' | 'monitor' | 'console' | 'keyboard' | 'headset' | 'mouse';
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'komputery', label: 'Komputery' },
  { id: 'monitory', label: 'Monitory' },
  { id: 'gry', label: 'Gry' },
  { id: 'akcesoria', label: 'Akcesoria' },
];

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'lenovo-ideapad-slim-5',
    name: 'Lenovo IdeaPad Slim 5 15"',
    brand: 'Lenovo',
    category: 'komputery',
    price: 2899,
    oldPrice: 3499,
    rating: 4.6,
    reviews: 128,
    badge: 'Promocja',
    short: 'Ryzen 5, 16 GB RAM, 512 GB SSD',
    icon: 'laptop',
  },
  {
    id: 'p2',
    slug: 'dell-u2724d',
    name: 'Dell UltraSharp U2724D 27"',
    brand: 'Dell',
    category: 'monitory',
    price: 1899,
    oldPrice: 2299,
    rating: 4.8,
    reviews: 64,
    badge: 'Promocja',
    short: 'IPS Black, QHD, 120 Hz, USB-C',
    icon: 'monitor',
  },
  {
    id: 'p3',
    slug: 'playstation-5-slim',
    name: 'PlayStation 5 Slim 1 TB',
    brand: 'Sony',
    category: 'gry',
    price: 2399,
    oldPrice: 2799,
    rating: 4.9,
    reviews: 412,
    badge: 'Promocja',
    short: 'Konsola z napędem Blu-ray, 2 pady',
    icon: 'console',
  },
  {
    id: 'p4',
    slug: 'logitech-mx-keys-s',
    name: 'Logitech MX Keys S',
    brand: 'Logitech',
    category: 'akcesoria',
    price: 449,
    oldPrice: 599,
    rating: 4.7,
    reviews: 203,
    badge: 'Promocja',
    short: 'Klawiatura bezprzewodowa, podświetlenie',
    icon: 'keyboard',
  },
  {
    id: 'p5',
    slug: 'hp-pavilion-15',
    name: 'HP Pavilion 15"',
    brand: 'HP',
    category: 'komputery',
    price: 3299,
    rating: 4.3,
    reviews: 87,
    short: 'Intel Core i5, 16 GB RAM, 1 TB SSD',
    icon: 'laptop',
  },
  {
    id: 'p6',
    slug: 'samsung-odyssey-g5',
    name: 'Samsung Odyssey G5 32"',
    brand: 'Samsung',
    category: 'monitory',
    price: 1299,
    oldPrice: 1599,
    rating: 4.4,
    reviews: 156,
    badge: 'Promocja',
    short: 'VA, QHD, 165 Hz, FreeSync',
    icon: 'monitor',
  },
  {
    id: 'p7',
    slug: 'steelseries-arctis-nova-5',
    name: 'SteelSeries Arctis Nova 5',
    brand: 'SteelSeries',
    category: 'akcesoria',
    price: 549,
    rating: 4.5,
    reviews: 94,
    short: 'Słuchawki bezprzewodowe, 60 h pracy',
    icon: 'headset',
  },
  {
    id: 'p8',
    slug: 'logitech-g502-x',
    name: 'Logitech G502 X',
    brand: 'Logitech',
    category: 'akcesoria',
    price: 329,
    oldPrice: 399,
    rating: 4.6,
    reviews: 311,
    badge: 'Promocja',
    short: 'Mysz gamingowa, 25 600 DPI',
    icon: 'mouse',
  },
  {
    id: 'p9',
    slug: 'gigabyte-g6-kf',
    name: 'Gigabyte G6 KF 16"',
    brand: 'Gigabyte',
    category: 'komputery',
    price: 4599,
    rating: 4.2,
    reviews: 41,
    short: 'RTX 4060, i7-13620H, 16 GB RAM',
    icon: 'laptop',
  },
];

export const promos = products.filter((p) => p.oldPrice).slice(0, 4);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(value);

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
