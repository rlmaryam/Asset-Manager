export type Category = 'study' | 'self-care' | 'fitness' | 'confidence';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Aesthetic Daily Planner',
    price: 24.99,
    category: 'study',
    image: '/images/planner.png',
    description: 'A beautiful pastel pink daily planner to organize your goals, track habits, and plan your success.'
  },
  {
    id: 'p2',
    name: 'Elegant Pastel Pen Set',
    price: 14.99,
    category: 'study',
    image: '/images/pens.png',
    description: 'Smooth-writing pens in gorgeous pastel colors. Perfect for journaling and note-taking.'
  },
  {
    id: 'p3',
    name: 'Calm Lavender Candle',
    price: 18.00,
    category: 'self-care',
    image: '/images/candle.png',
    description: 'Hand-poured soy candle with soothing lavender and vanilla notes to help you unwind.'
  },
  {
    id: 'p4',
    name: 'Rose Clay Face Mask',
    price: 22.50,
    category: 'self-care',
    image: '/images/mask.png',
    description: 'Purifying rose clay mask that leaves your skin glowing and refreshed.'
  },
  {
    id: 'p5',
    name: 'Matte Lavender Water Bottle',
    price: 28.00,
    category: 'fitness',
    image: '/images/bottle.png',
    description: 'Stay hydrated with this aesthetic stainless steel water bottle. Keeps drinks cold for 24 hours.'
  },
  {
    id: 'p6',
    name: 'Peach Premium Yoga Mat',
    price: 45.00,
    category: 'fitness',
    image: '/images/mat.png',
    description: 'Non-slip, extra-cushioned yoga mat in a beautiful soft peach shade for your daily movement.'
  },
  {
    id: 'p7',
    name: 'Daily Affirmation Cards',
    price: 16.00,
    category: 'confidence',
    image: '/images/cards.png',
    description: 'A deck of 50 beautifully designed cards with empowering daily affirmations to boost your mindset.'
  },
  {
    id: 'p8',
    name: 'Guided Gratitude Journal',
    price: 26.00,
    category: 'confidence',
    image: '/images/journal.png',
    description: 'A dusty rose guided journal filled with prompts to cultivate gratitude and self-love.'
  }
];
