export interface Toy {
  id: string;
  name: string;
  price: number;
  category: string;
  ageRange: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  inStock: boolean;
  badge?: string;
  colors: string[];
}

export const toys: Toy[] = [
  {
    id: "1",
    name: "Cosmic Builder Set",
    price: 34.99,
    category: "Building",
    ageRange: "4-10",
    rating: 4.8,
    reviews: 312,
    image: "🚀",
    description: "250 colorful interlocking pieces to build your own galaxy.",
    inStock: true,
    badge: "Best Seller",
    colors: ["#FF6B6B", "#4ECDC4", "#FFE66D"],
  },
  {
    id: "2",
    name: "Dino Explorer Kit",
    price: 27.99,
    category: "Science",
    ageRange: "6-12",
    rating: 4.6,
    reviews: 198,
    image: "🦕",
    description: "Dig, discover and learn about prehistoric creatures.",
    inStock: true,
    badge: "New",
    colors: ["#A8E6CF", "#FF8B94", "#FFD3B6"],
  },
  {
    id: "3",
    name: "Rainbow Plush Bear",
    price: 19.99,
    category: "Plush",
    ageRange: "0-5",
    rating: 4.9,
    reviews: 540,
    image: "🐻",
    description: "Ultra-soft cuddly bear with rainbow gradient fur.",
    inStock: true,
    colors: ["#FFB6C1", "#DDA0DD", "#98FB98"],
  },
  {
    id: "4",
    name: "Mini Race Garage",
    price: 44.99,
    category: "Vehicles",
    ageRange: "3-8",
    rating: 4.7,
    reviews: 276,
    image: "🏎️",
    description: "3-level parking garage with 5 metal diecast cars.",
    inStock: true,
    badge: "Hot",
    colors: ["#FF6B6B", "#333333", "#FFD700"],
  },
  {
    id: "5",
    name: "Wizard Spell Kit",
    price: 29.99,
    category: "Science",
    ageRange: "7-14",
    rating: 4.5,
    reviews: 167,
    image: "🧙",
    description: "20 magical-looking chemistry experiments for young wizards.",
    inStock: false,
    colors: ["#9B59B6", "#3498DB", "#2ECC71"],
  },
  {
    id: "6",
    name: "Ocean World Puzzle",
    price: 16.99,
    category: "Puzzles",
    ageRange: "5-10",
    rating: 4.4,
    reviews: 89,
    image: "🐠",
    description: "200-piece vibrant underwater puzzle with poster.",
    inStock: true,
    colors: ["#1A78C2", "#00BCD4", "#FF9800"],
  },
  {
    id: "7",
    name: "Robo Buddy",
    price: 54.99,
    category: "Electronic",
    ageRange: "6-12",
    rating: 4.7,
    reviews: 421,
    image: "🤖",
    description: "Programmable mini robot that dances, sings and reacts.",
    inStock: true,
    badge: "New",
    colors: ["#607D8B", "#FF5722", "#4CAF50"],
  },
  {
    id: "8",
    name: "Princess Castle",
    price: 62.99,
    category: "Dolls",
    ageRange: "3-8",
    rating: 4.8,
    reviews: 338,
    image: "🏰",
    description: "Huge 3-story castle with 4 royal figures and furniture.",
    inStock: true,
    colors: ["#E91E63", "#9C27B0", "#FFD700"],
  },
];

export const categories = ["All", "Building", "Science", "Plush", "Vehicles", "Puzzles", "Electronic", "Dolls"];
