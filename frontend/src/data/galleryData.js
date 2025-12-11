import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import p5 from "../assets/p5.jpg";
import p7 from "../assets/p7.jpg";
import p8 from "../assets/p8.jpg";
import p9 from "../assets/p9.jpg";
import p11 from "../assets/p11.jpg";
import p12 from "../assets/p12.jpg";
import hc1 from "../assets/hc1.jpg";
import hc2 from "../assets/hc2.jpg";
import hc3 from "../assets/hc3.jpg";
import wc1 from "../assets/wc1.jpg";
import wc2 from "../assets/wc2.jpg";
import wc3 from "../assets/wc3.jpg";
import bkc1 from "../assets/bkc1.jpg";
import bkc2 from "../assets/bkc2.jpg";
import bkc3 from "../assets/bkc3.jpg";
import bkc4 from "../assets/bkc4.jpg";
import bgc1 from "../assets/bgc1.jpeg";
import bgc2 from "../assets/bgc2.jpg";

export const galleryItems = [
  {
    id: 1,
    image: wc1,
    title: "Classic White Wedding",
    description: "Timeless elegance in white with pristine fondant and delicate pearl decorations",
    category: "Wedding",
    tags: ["Wedding", "Elegant", "Tiered"],
    featured: true,
    testimonial: "Absolutely stunning! The cake was the centerpiece of our wedding.",
    client: "Sarah & Michael"
  },
  {
    id: 2,
    image: wc2,
    title: "Floral Tiered Wedding",
    description: "Stunning tiered cake adorned with cascading fresh flowers",
    category: "Wedding",
    tags: ["Wedding", "Floral", "Garden"],
    featured: true,
    testimonial: "Perfect for our garden wedding. Guests couldn't stop raving about it!",
    client: "Emma & James"
  },
  {
    id: 3,
    image: wc3,
    title: "Elegant Rose Wedding",
    description: "Romantic wedding cake with handcrafted sugar roses",
    category: "Wedding",
    tags: ["Wedding", "Romantic", "Luxury"],
    featured: false,
    testimonial: "The sugar roses looked so real! A work of art.",
    client: "Olivia & David"
  },
  {
    id: 4,
    image: p7,
    title: "Rustic Floral Drip",
    description: "Semi-naked cake with fresh flowers and elegant chocolate drip",
    category: "Wedding",
    tags: ["Wedding", "Rustic", "Boho"],
    featured: true,
    testimonial: "Exactly what we wanted for our rustic venue!",
    client: "Lily & Tom"
  },
  {
    id: 5,
    image: p8,
    title: "Sugar Flower Masterpiece",
    description: "Breathtaking tiered cake with delicate sugar flowers",
    category: "Wedding",
    tags: ["Wedding", "Elegant", "Traditional"],
    featured: false
  },
  {
    id: 6,
    image: hc1,
    title: "Spooky Ghost Cake",
    description: "Fun ghost-shaped cake perfect for Halloween parties",
    category: "Halloween",
    tags: ["Halloween", "Fun", "Kids"],
    featured: false
  },
  {
    id: 7,
    image: hc2,
    title: "Pumpkin Patch",
    description: "Pumpkin spice cake decorated like a pumpkin patch",
    category: "Halloween",
    tags: ["Halloween", "Seasonal", "Autumn"],
    featured: false
  },
  {
    id: 8,
    image: hc3,
    title: "Witch's Brew",
    description: "Magical Halloween cake with mysterious purple and green colors",
    category: "Halloween",
    tags: ["Halloween", "Colorful", "Party"],
    featured: true,
    testimonial: "The kids loved this at our Halloween party!",
    client: "Jennifer M."
  },
  {
    id: 9,
    image: p5,
    title: "Spiderweb Special",
    description: "Rich dark chocolate with creamy spiderweb frosting design",
    category: "Halloween",
    tags: ["Halloween", "Chocolate", "Spooky"],
    featured: false
  },
  {
    id: 10,
    image: p9,
    title: "First Birthday Gentleman",
    description: "Adorable themed cake with bow tie design",
    category: "Birthday",
    tags: ["Birthday", "Kids", "Boy"],
    featured: false,
    testimonial: "Our little man's first birthday was perfect with this cake!",
    client: "Amanda & Chris"
  },
  {
    id: 11,
    image: p1,
    title: "Chocolate Truffle Indulgence",
    description: "Rich, velvety layers with premium dark chocolate",
    category: "Custom",
    tags: ["Chocolate", "Luxury", "Decadent"],
    featured: true,
    testimonial: "Best chocolate cake I've ever tasted!",
    client: "Robert K."
  },
  {
    id: 12,
    image: p2,
    title: "Vanilla Bean Dream",
    description: "Classic vanilla with real Madagascar vanilla beans",
    category: "Custom",
    tags: ["Classic", "Elegant", "Vanilla"],
    featured: false
  },
  {
    id: 13,
    image: p3,
    title: "Red Velvet Elegance",
    description: "Moist red velvet with tangy cream cheese frosting",
    category: "Custom",
    tags: ["Classic", "Popular", "Red Velvet"],
    featured: true
  },
  {
    id: 14,
    image: p4,
    title: "Lemon Zest Fresh",
    description: "Bright and refreshing with fresh lemon curd",
    category: "Custom",
    tags: ["Citrus", "Fresh", "Summer"],
    featured: false
  },
  {
    id: 15,
    image: p11,
    title: "Strawberry Shortcake",
    description: "Fresh strawberries layered with fluffy sponge and whipped cream",
    category: "Custom",
    tags: ["Fruit", "Fresh", "Light"],
    featured: false
  },
  {
    id: 16,
    image: p12,
    title: "Caramel Crunch",
    description: "Moist cake with salted caramel and crunchy topping",
    category: "Custom",
    tags: ["Caramel", "Sweet", "Crunchy"],
    featured: false
  },
  {
    id: 17,
    image: bkc1,
    title: "Classic Black Forest",
    description: "Traditional German classic with chocolate, cherries, and cream",
    category: "Custom",
    tags: ["Classic", "Chocolate", "Cherry"],
    featured: true,
    testimonial: "Reminded me of my grandmother's recipe. Perfect!",
    client: "Hans W."
  },
  {
    id: 18,
    image: bkc2,
    title: "Cherry Topped Elegance",
    description: "Elegant chocolate cake with glossy cherries",
    category: "Custom",
    tags: ["Chocolate", "Fruit", "Elegant"],
    featured: false
  },
  {
    id: 19,
    image: bkc3,
    title: "Chocolate Shaving Luxury",
    description: "Luxurious chocolate with delicate shavings",
    category: "Custom",
    tags: ["Chocolate", "Luxury", "Gourmet"],
    featured: false
  },
  {
    id: 20,
    image: bkc4,
    title: "Double Chocolate Layer",
    description: "Layers of dark and milk chocolate",
    category: "Custom",
    tags: ["Chocolate", "Rich", "Indulgent"],
    featured: true
  },
  {
    id: 21,
    image: bgc1,
    title: "Belgian Ganache",
    description: "Premium Belgian chocolate ganache layers",
    category: "Custom",
    tags: ["Chocolate", "Luxury", "Belgian"],
    featured: true,
    testimonial: "Worth every penny. Chocolate heaven!",
    client: "Michelle S."
  },
  {
    id: 22,
    image: bgc2,
    title: "Dark Chocolate Dream",
    description: "Intense 70% dark chocolate for sophisticated palates",
    category: "Custom",
    tags: ["Chocolate", "Dark", "Sophisticated"],
    featured: false
  }
];

export const categories = ["All", "Wedding", "Halloween", "Birthday", "Custom"];

export const getGalleryByCategory = (category) => {
  if (category === "All") return galleryItems;
  return galleryItems.filter((item) => item.category === category);
};

export const getFeaturedGallery = () => {
  return galleryItems.filter((item) => item.featured);
};

export const searchGallery = (query) => {
  const lowerQuery = query.toLowerCase();
  return galleryItems.filter(
    (item) =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery) ||
      item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};
