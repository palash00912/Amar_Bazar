// =============================================================================
// Amar Bazar - Bangladesh E-Commerce Platform Configuration
// =============================================================================

// -- Product Types -----------------------------------------------------------
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  logo: string;
}

export const siteConfig: SiteConfig = {
  title: "Amar Bazar - Bangladesh's Favorite Online Shop",
  description: "Your one-stop destination for food, fashion, electronics, and everything you need. Fast delivery across Bangladesh with bKash, Nagad & Bank payment options.",
  language: "bn",
  logo: "/logo.png",
};

// -- Products Data (20 Unique Products with Unique Images) --------------------
export const products: Product[] = [
  // Food & Grocery
  {
    id: 1,
    name: "Premium Basmati Rice (5kg)",
    category: "Food",
    price: 650,
    originalPrice: 750,
    image: "/prod-1-rice.jpg",
    description: "Premium quality basmati rice, aged for 2 years. Perfect for biryani and daily meals. Sourced directly from the finest farms.",
    rating: 4.8,
    reviews: 1250,
    inStock: true,
    tags: ["Rice", "Grocery", "Daily Needs"]
  },
  {
    id: 2,
    name: "Fresh Vegetable Bundle",
    category: "Food",
    price: 280,
    image: "/prod-2-veg.jpg",
    description: "Fresh seasonal vegetables including potatoes, tomatoes, onions, carrots, and leafy greens. Delivered fresh from farm to your doorstep.",
    rating: 4.6,
    reviews: 890,
    inStock: true,
    tags: ["Vegetables", "Fresh", "Organic"]
  },
  // Men's Fashion
  {
    id: 3,
    name: "Traditional Cotton Panjabi",
    category: "Men's Fashion",
    price: 1299,
    originalPrice: 1699,
    image: "/prod-3-panjabi.jpg",
    description: "Elegant traditional cotton panjabi with intricate embroidery. Perfect for Eid, weddings, and special occasions. Available in multiple sizes.",
    rating: 4.7,
    reviews: 567,
    inStock: true,
    tags: ["Panjabi", "Traditional", "Eid Collection"]
  },
  {
    id: 4,
    name: "Casual Men's Shirt",
    category: "Men's Fashion",
    price: 850,
    image: "/prod-4-shirt.jpg",
    description: "Premium cotton casual shirt, comfortable for daily wear. Available in various colors and sizes S-XXL.",
    rating: 4.5,
    reviews: 432,
    inStock: true,
    tags: ["Shirt", "Casual", "Cotton"]
  },
  // Women's Fashion
  {
    id: 5,
    name: "Designer Silk Saree",
    category: "Women's Fashion",
    price: 3499,
    originalPrice: 4999,
    image: "/prod-5-saree.jpg",
    description: "Exquisite designer silk saree with beautiful zari work. Includes matching blouse piece. Perfect for weddings and festivals.",
    rating: 4.9,
    reviews: 723,
    inStock: true,
    tags: ["Saree", "Silk", "Wedding Collection"]
  },
  {
    id: 6,
    name: "Cotton Salwar Kameez Set",
    category: "Women's Fashion",
    price: 1599,
    image: "/prod-6-salwar.jpg",
    description: "Comfortable cotton salwar kameez with dupatta. Beautiful prints, perfect for daily wear and casual occasions.",
    rating: 4.6,
    reviews: 891,
    inStock: true,
    tags: ["Salwar Kameez", "Cotton", "Daily Wear"]
  },
  // Sports
  {
    id: 7,
    name: "Cricket Bat & Ball Set",
    category: "Sports",
    price: 2200,
    originalPrice: 2800,
    image: "/prod-7-cricket.jpg",
    description: "Professional grade cricket bat with leather ball. Perfect for gully cricket and practice sessions. Durable and lightweight.",
    rating: 4.7,
    reviews: 345,
    inStock: true,
    tags: ["Cricket", "Sports", "Outdoor"]
  },
  {
    id: 8,
    name: "Football - Size 5",
    category: "Sports",
    price: 850,
    image: "/prod-8-football.jpg",
    description: "Official size 5 football, FIFA approved. High-quality synthetic leather for excellent performance on any surface.",
    rating: 4.5,
    reviews: 278,
    inStock: true,
    tags: ["Football", "Sports", "Outdoor"]
  },
  // Kids
  {
    id: 9,
    name: "Educational Toy Set",
    category: "Kids",
    price: 1200,
    originalPrice: 1599,
    image: "/prod-9-blocks.jpg",
    description: "Complete educational toy set including building blocks, puzzles, and learning games. Helps develop motor skills and creativity.",
    rating: 4.8,
    reviews: 456,
    inStock: true,
    tags: ["Toys", "Educational", "Kids"]
  },
  {
    id: 10,
    name: "Baby Care Essentials Kit",
    category: "Kids",
    price: 1899,
    image: "/prod-10-baby.jpg",
    description: "Complete baby care kit including diapers, wipes, lotion, and baby powder. All products are gentle and safe for newborns.",
    rating: 4.9,
    reviews: 678,
    inStock: true,
    tags: ["Baby Care", "Essentials", "Newborn"]
  },
  // Electronics
  {
    id: 11,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 2499,
    originalPrice: 3499,
    image: "/prod-11-headphones.jpg",
    description: "Premium wireless headphones with noise cancellation. 20-hour battery life, comfortable ear cushions, and superior sound quality.",
    rating: 4.6,
    reviews: 892,
    inStock: true,
    tags: ["Headphones", "Wireless", "Audio"]
  },
  {
    id: 12,
    name: "20000mAh Power Bank",
    category: "Electronics",
    price: 1599,
    image: "/prod-12-powerbank.jpg",
    description: "High-capacity power bank with fast charging support. Can charge your phone 4-5 times. LED indicator and dual USB ports.",
    rating: 4.7,
    reviews: 1234,
    inStock: true,
    tags: ["Power Bank", "Charging", "Mobile"]
  },
  // Home & Living
  {
    id: 13,
    name: "Modern Sofa Set",
    category: "Home",
    price: 25999,
    originalPrice: 32999,
    image: "/prod-13-sofa.jpg",
    description: "Elegant 3-seater sofa with premium fabric upholstery. Comfortable cushions and sturdy wooden frame. Perfect for your living room.",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    tags: ["Furniture", "Sofa", "Living Room"]
  },
  {
    id: 14,
    name: "Dining Table Set (6 Chairs)",
    category: "Home",
    price: 18999,
    image: "/prod-14-dining.jpg",
    description: "Beautiful wooden dining table with 6 matching chairs. Solid wood construction, elegant design for family gatherings.",
    rating: 4.4,
    reviews: 189,
    inStock: true,
    tags: ["Furniture", "Dining", "Wooden"]
  },
  // Beauty
  {
    id: 15,
    name: "Skincare Gift Set",
    category: "Beauty",
    price: 2499,
    originalPrice: 3499,
    image: "/prod-15-skincare.jpg",
    description: "Complete skincare set including cleanser, toner, moisturizer, and serum. Suitable for all skin types. Perfect gift for loved ones.",
    rating: 4.8,
    reviews: 567,
    inStock: true,
    tags: ["Skincare", "Beauty", "Gift Set"]
  },
  {
    id: 16,
    name: "Premium Makeup Kit",
    category: "Beauty",
    price: 1899,
    image: "/prod-16-makeup.jpg",
    description: "Professional makeup kit with eyeshadow palette, lipstick, foundation, and more. All products are cruelty-free and long-lasting.",
    rating: 4.6,
    reviews: 445,
    inStock: true,
    tags: ["Makeup", "Cosmetics", "Beauty"]
  },
  // Books
  {
    id: 17,
    name: "SSC Exam Preparation Bundle",
    category: "Books",
    price: 1200,
    originalPrice: 1800,
    image: "/prod-17-ssc.jpg",
    description: "Complete SSC exam preparation books covering all subjects. Includes practice papers and previous year questions.",
    rating: 4.7,
    reviews: 789,
    inStock: true,
    tags: ["Education", "SSC", "Exam Prep"]
  },
  {
    id: 18,
    name: "Fiction Novel Collection (5 Books)",
    category: "Books",
    price: 950,
    image: "/prod-18-novels.jpg",
    description: "Bestselling fiction novels by popular authors. Perfect for book lovers. Includes mystery, romance, and thriller genres.",
    rating: 4.5,
    reviews: 334,
    inStock: true,
    tags: ["Fiction", "Novels", "Reading"]
  },
  // Health
  {
    id: 19,
    name: "Vitamin & Supplement Pack",
    category: "Health",
    price: 1599,
    originalPrice: 2199,
    image: "/prod-19-vitamins.jpg",
    description: "Complete vitamin and mineral supplement pack for daily health. Includes multivitamins, vitamin C, and calcium tablets.",
    rating: 4.8,
    reviews: 556,
    inStock: true,
    tags: ["Health", "Vitamins", "Supplements"]
  },
  {
    id: 20,
    name: "Home Fitness Equipment Set",
    category: "Health",
    price: 3499,
    image: "/prod-20-fitness.jpg",
    description: "Complete home fitness set including dumbbells, resistance bands, yoga mat, and skipping rope. Stay fit at home!",
    rating: 4.6,
    reviews: 223,
    inStock: true,
    tags: ["Fitness", "Exercise", "Home Gym"]
  },
];

// -- Categories --------------------------------------------------------------
export const categories = [
  { id: 1, name: "Food & Grocery", image: "/prod-1-rice.jpg", count: 245 },
  { id: 2, name: "Men's Fashion", image: "/prod-3-panjabi.jpg", count: 189 },
  { id: 3, name: "Women's Fashion", image: "/prod-5-saree.jpg", count: 234 },
  { id: 4, name: "Sports", image: "/prod-7-cricket.jpg", count: 98 },
  { id: 5, name: "Kids & Baby", image: "/prod-9-blocks.jpg", count: 156 },
  { id: 6, name: "Electronics", image: "/prod-11-headphones.jpg", count: 312 },
  { id: 7, name: "Home & Living", image: "/prod-13-sofa.jpg", count: 178 },
  { id: 8, name: "Beauty", image: "/prod-15-skincare.jpg", count: 145 },
  { id: 9, name: "Books", image: "/prod-17-ssc.jpg", count: 89 },
  { id: 10, name: "Health", image: "/prod-19-vitamins.jpg", count: 67 },
];

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: string;
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "Amar Bazar",
  decodeText: "AMAR BAZAR",
  decodeChars: "বাজার",
  subtitle: "Bangladesh's Favorite Online Shop. Fresh Products, Best Prices, Fast Delivery!",
  ctaPrimary: "Shop Now",
  ctaPrimaryTarget: "products",
  ctaSecondary: "View Categories",
  ctaSecondaryTarget: "categories",
  cornerLabel: "Happy Customers",
  cornerDetail: "50,000+",
  navItems: [
    { label: "Home", sectionId: "hero", icon: "home" },
    { label: "Categories", sectionId: "categories", icon: "grid" },
    { label: "Products", sectionId: "products", icon: "shopping" },
    { label: "Deals", sectionId: "deals", icon: "tag" },
    { label: "Contact", sectionId: "contact", icon: "phone" },
  ],
};

// -- Payment Methods ---------------------------------------------------------
export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const paymentMethods: PaymentMethod[] = [
  { id: "bkash", name: "bKash", icon: "💳", color: "#E2136E" },
  { id: "nagad", name: "Nagad", icon: "💰", color: "#F7931E" },
  { id: "bank", name: "Bank Transfer", icon: "🏦", color: "#1A5F7A" },
  { id: "cod", name: "Cash on Delivery", icon: "💵", color: "#2E7D32" },
];

// -- Footer Section -----------------------------------------------------------
export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: { icon: string; label: string; href: string }[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/footer-portrait.jpg",
  portraitAlt: "Amar Bazar Team",
  heroTitle: "SHOP WITH CONFIDENCE",
  heroSubtitle: "Your Satisfaction is Our Priority",
  brandName: "Amar Bazar",
  brandDescription: "Bangladesh's trusted online marketplace. We deliver quality products at the best prices, with secure payment options and fast delivery across the country.",
  quickLinksTitle: "Quick Links",
  quickLinks: [
    "About Us",
    "How to Order",
    "Shipping Info",
    "Return Policy",
    "FAQ",
    "Careers",
  ],
  contactTitle: "Contact Us",
  emailLabel: "Email",
  email: "palashahmed7276@gmail.com",
  phoneLabel: "Phone",
  phone: "+8801540597276",
  addressLabel: "Address",
  address: "Dhaka, Bangladesh",
  newsletterTitle: "Stay Updated",
  newsletterDescription: "Subscribe for exclusive deals and new product alerts!",
  newsletterButtonText: "Subscribe",
  subscribeAlertMessage: "Thank you for subscribing!",
  copyrightText: "© 2026 Amar Bazar. All rights reserved.",
  bottomLinks: [
    "Privacy Policy",
    "Terms of Service",
    "Refund Policy",
  ],
  socialLinks: [
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "instagram", label: "Instagram", href: "#" },
    { icon: "twitter", label: "Twitter", href: "#" },
    { icon: "youtube", label: "YouTube", href: "#" },
  ],
};

// -- Album Cube Config --------------------------------------------------------
export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    { id: 1, title: "Food", subtitle: "FRESH", image: "/prod-1-rice.jpg" },
    { id: 2, title: "Fashion", subtitle: "STYLE", image: "/prod-3-panjabi.jpg" },
    { id: 3, title: "Electronics", subtitle: "TECH", image: "/prod-11-headphones.jpg" },
    { id: 4, title: "Home", subtitle: "LIVING", image: "/prod-13-sofa.jpg" },
  ],
  cubeTextures: [
    "/prod-1-rice.jpg",
    "/prod-3-panjabi.jpg",
    "/prod-5-saree.jpg",
    "/prod-11-headphones.jpg",
    "/prod-13-sofa.jpg",
    "/prod-9-blocks.jpg",
  ],
  scrollHint: "Explore Categories",
};

// -- Parallax Gallery Config -------------------------------------------------
export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "Our Categories",
  sectionTitle: "EVERYTHING YOU NEED",
  galleryLabel: "Featured Products",
  galleryTitle: "BEST SELLERS",
  marqueeTexts: [
    "FREE DELIVERY",
    "BEST PRICES",
    "QUALITY PRODUCTS",
    "FAST SHIPPING",
    "EASY RETURNS",
    "24/7 SUPPORT",
  ],
  endCtaText: "View All Products",
};

// -- Tour Schedule Config (Flash Deals) --------------------------------------
export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: {
    onSale: string;
    soldOut: string;
    comingSoon: string;
    default: string;
  };
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "Limited Time Offers",
  sectionTitle: "FLASH DEALS",
  vinylImage: "/deals-icon.png",
  buyButtonText: "Buy Now",
  detailsButtonText: "View Details",
  bottomNote: "Hurry! Limited stock available at these prices",
  bottomCtaText: "View All Deals",
  statusLabels: {
    onSale: "Active",
    soldOut: "Sold Out",
    comingSoon: "Coming Soon",
    default: "View",
  },
  tourDates: [
    { id: 1, date: "2026.04.05", time: "23:59", city: "Food", venue: "50% OFF Rice & Grocery", status: "on-sale", image: "/prod-1-rice.jpg" },
    { id: 2, date: "2026.04.07", time: "18:00", city: "Fashion", venue: "Buy 1 Get 1 Free", status: "on-sale", image: "/prod-3-panjabi.jpg" },
    { id: 3, date: "2026.04.10", time: "12:00", city: "Electronics", venue: "30% OFF Headphones", status: "coming-soon", image: "/prod-11-headphones.jpg" },
    { id: 4, date: "2026.04.15", time: "09:00", city: "Home", venue: "Free Delivery on Furniture", status: "coming-soon", image: "/prod-13-sofa.jpg" },
  ],
};
