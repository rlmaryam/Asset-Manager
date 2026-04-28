export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Build Unshakeable Confidence',
    excerpt: 'Discover the daily habits that transform how you see yourself and how you show up in the world.',
    image: '/images/blog1.png',
    date: 'Oct 12, 2023',
    author: 'Sarah Jenkins'
  },
  {
    id: 'b2',
    title: 'The Ultimate Glow Up Routine for Students',
    excerpt: 'Balance your studies with self-care. A realistic routine to help you thrive this semester.',
    image: '/images/hero.png',
    date: 'Oct 05, 2023',
    author: 'Emma Davis'
  },
  {
    id: 'b3',
    title: '5 Steps to Create a Morning Routine You Will Actually Stick To',
    excerpt: 'Stop hitting snooze. Here is how to create a peaceful, productive morning that sets the tone for your day.',
    image: '/images/planner.png',
    date: 'Sep 28, 2023',
    author: 'Mia Taylor'
  }
];
