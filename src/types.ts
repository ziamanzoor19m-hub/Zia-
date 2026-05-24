export interface Tool {
  id: string;
  name: string;
  slug: string; // unique URL slug
  description: string;
  longDescription: string;
  category: string; // ID of the category
  iconName: string; // Lucide icon name
  isPopular?: boolean;
  isTrending?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string;
  gradient: string; // Tailwind gradient classes
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: string;
  category: string;
  tags?: string[];
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  metaTitle?: string;
  metaDescription?: string;
  schemaMarkup?: string;
  faqs?: FAQItem[];
  tableOfContents?: { id: string; text: string; }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
