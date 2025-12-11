import p1 from "../assets/p1.jpg";
import p1_2 from "../assets/p1-2.png";
import p1_3 from "../assets/p1-3.png";
import p1_4 from "../assets/p1-4.png";
import p1_5 from "../assets/p1-5.png";
import p2 from "../assets/p2.jpg";
import p2_2 from "../assets/p2-2.png";
import p2_3 from "../assets/p2-3.png";
import p2_4 from "../assets/p2-4.png";
import p2_5 from "../assets/p2-5.png";
import p3 from "../assets/p3.jpg";
import p3_2 from "../assets/p3-2.png";
import p3_3 from "../assets/p3-3.png";
import p3_4 from "../assets/p3-4.png";
import p3_5 from "../assets/p3-5.png";
import p4 from "../assets/p4.jpg";
import p4_2 from "../assets/p4-2.png";
import p4_3 from "../assets/p4-3.png";
import p4_4 from "../assets/p4-4.png";
import p4_5 from "../assets/p4-5.png";
import p5 from "../assets/p5.jpg";
import p5_2 from "../assets/p5-2.png";
import p5_3 from "../assets/p5-3.png";
import p5_4 from "../assets/p5-4.png";
import p5_5 from "../assets/p5-5.png";
import p6 from "../assets/p6.jpg";
import p7 from "../assets/p7.jpg";
import p8 from "../assets/p8.jpg";
import p9 from "../assets/p9.jpg";
import p10 from "../assets/p10.jpg";
import p11 from "../assets/p11.jpg";
import p12 from "../assets/p12.jpg";
import bbc1 from "../assets/bbc1.jpg";
import bbc2 from "../assets/bbc2.jpg";
import bgc1 from "../assets/bgc1.jpeg";
import bgc2 from "../assets/bgc2.jpg";
import bkc1 from "../assets/bkc1.jpg";
import bkc2 from "../assets/bkc2.jpg";
import bkc3 from "../assets/bkc3.jpg";
import bkc4 from "../assets/bkc4.jpg";
import hc1 from "../assets/hc1.jpg";
import hc2 from "../assets/hc2.jpg";
import hc3 from "../assets/hc3.jpg";
import Hcp1 from "../assets/Hcp1.jpg";
import Hcp2 from "../assets/Hcp2.jpg";
import Hcp3 from "../assets/Hcp3.jpg";
import Hcp4 from "../assets/Hcp4.jpg";
import Hcp5 from "../assets/Hcp5.jpg";
import wc1 from "../assets/wc1.jpg";
import wc2 from "../assets/wc2.jpg";
import wc3 from "../assets/wc3.jpg";
import wc3_2 from "../assets/wc3-2.png";
import wc3_3 from "../assets/wc3-3.png";
import wc3_4 from "../assets/wc3-4.png";
import wc3_5 from "../assets/wc3-5.png";

export const products = [
  {
    id: 1,
    name: "Strawberry Chocolate Cake",
    price: 124.99,
    rating: 5,
    reviews: 142,
    image: p1,
    images: [p1, p1_2, p1_3, p1_4, p1_5],
    description: "A delightful blend of rich chocolate cake and sweet, juicy strawberries. This cake features layers of moist chocolate sponge filled with fresh strawberry compote and smooth chocolate cream, finished with chocolate drizzle and strawberry garnishing. A perfect harmony of fruity freshness and deep chocolate flavor.",
    ingredients: ["Dark Chocolate", "Fresh Cream", "Sugar", "Butter", "Eggs", "Cocoa Powder"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 2,
    name: "Chocolate Anniversary Cake",
    price: 122.99,
    rating: 4,
    reviews: 98,
    image: p2,
    images: [p2, p2_2, p2_3, p2_4, p2_5],
    description: "Celebrate special moments with this luxurious chocolate anniversary cake. Made with soft chocolate sponge layers, filled with creamy chocolate ganache, and covered in silky chocolate frosting, it’s elegantly decorated to mark your memorable milestones in the sweetest way.",
    ingredients: ["Vanilla Beans", "Flour", "Sugar", "Butter", "Eggs", "Fresh Cream"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 3,
    name: "Debut cake",
    price: 126.99,
    rating: 5,
    reviews: 156,
    image: p3,
    images: [p3, p3_2, p3_3, p3_4, p3_5],
    description: "Experience the luxury of our Red Velvet Dream cake. Moist red velvet layers with tangy cream cheese frosting create the perfect balance of flavors.",
    ingredients: ["Cocoa", "Buttermilk", "Cream Cheese", "Sugar", "Eggs", "Red Food Coloring"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 4,
    name: "Vanilla Lemon Zest Cake",
    price: 121.99,
    rating: 4,
    reviews: 87,
    image: p4,
    images: [p4, p4_2, p4_3, p4_4, p4_5],
    description: "Bright and refreshing, our Lemon Zest Cake features fresh lemon curd filling and a light lemon buttercream. A perfect balance of sweet and tangy.",
    ingredients: ["Fresh Lemons", "Lemon Zest", "Sugar", "Eggs", "Butter", "Milk"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 5,
    name: "Croissant",
    price: 119.99,
    rating: 5,
    reviews: 128,
    image: p5,
    images: [p5, p5_2, p5_3, p5_4, p5_5],
    description: "A spooky and delicious treat for your Halloween celebration. Rich dark chocolate layers with a creamy spiderweb frosting design. Perfect for parties and gatherings.",
    ingredients: ["Dark Chocolate", "Fresh Cream", "Sugar", "Flour", "Eggs"],
    category: "Brown Bread",
  },
  {
    id: 6,
    name: "Whole wheat bread",
    price: 119.99,
    rating: 4,
    reviews: 94,
    image: p6,
    images: [p6, p6, p6, p6, p6],
    description: "Festive Halloween cupcakes decorated with spooky designs. Each cupcake is moist, flavorful, and topped with creative Halloween-themed decorations.",
    ingredients: ["Chocolate", "Vanilla", "Buttercream", "Food Coloring", "Fondant"],
    category: "Brown Bread",
  },
  {
    id: 7,
    name: "Chocolate Chip Cookies",
    price: 119.99,
    rating: 5,
    reviews: 167,
    image: p7,
    images: [p7, p7, p7, p7, p7],
    description: "A stunning semi-naked cake adorned with fresh flowers and an elegant chocolate drip. Perfect for rustic weddings and garden parties.",
    ingredients: ["Vanilla Sponge", "Swiss Meringue Buttercream", "Dark Chocolate", "Fresh Flowers"],
    category: "Cookies",
  },
  {
    id: 8,
    name: "Cranberry Chocolate Cookies",
    price: 119.99,
    rating: 5,
    reviews: 203,
    image: p8,
    images: [p8, p8, p8, p8, p8],
    description: "A breathtaking tiered wedding cake decorated with delicate sugar flowers. Each tier is perfectly crafted for your special day.",
    ingredients: ["Almond Cake", "Vanilla Buttercream", "Sugar Flowers", "Fondant"],
    category: "Cookies",
  },
  {
    id: 9,
    name: "Penut chocolate ",
    price: 119.99,
    rating: 5,
    reviews: 112,
    image: p9,
    images: [p9, p9, p9, p9, p9],
    description: "Celebrate your little gentleman's first birthday with this adorable themed cake. Features a cute bow tie design and a sophisticated color palette.",
    ingredients: ["Vanilla Cake", "Buttercream", "Fondant", "Food Coloring"],
    category: "Dark Chocolates",
  },
  {
    id: 10,
    name: "white & dark chocolate ",
    price: 119.99,
    rating: 4,
    reviews: 89,
    image: p10,
    images: [p10, p10, p10, p10, p10],
    description: "A contemporary masterpiece featuring metallic silver spheres and modern design elements. Perfect for upscale events and celebrations.",
    ingredients: ["Chocolate Cake", "Ganache", "Fondant", "Edible Silver"],
    category: "Dark Chocolates",
  },
  {
    id: 11,
    name: "Rye Bread",
    price: 123.99,
    rating: 5,
    reviews: 178,
    image: p11,
    images: [p11, p11, p11, p11, p11],
    description: "Fresh strawberries layered between fluffy sponge cake and whipped cream. A timeless classic that's light and refreshing.",
    ingredients: ["Fresh Strawberries", "Whipped Cream", "Sponge Cake", "Sugar"],
    category: "Brown Bread",
  },
  {
    id: 12,
    name: "White Bread",
    price: 125.99,
    rating: 5,
    reviews: 145,
    image: p12,
    images: [p12, p12, p12, p12, p12],
    description: "Layers of moist cake with salted caramel filling and a crunchy caramel topping. A perfect combination of sweet and salty.",
    ingredients: ["Caramel", "Sea Salt", "Vanilla Cake", "Butter", "Cream"],
    category: "Brown Bread",
  },
  {
    id: 13,
    name: "Gentleman's Berry Bundt",
    price: 118.99,
    rating: 4,
    reviews: 76,
    image: bbc1,
    images: [bbc1, bbc1, bbc1, bbc1, bbc1],
    description: "A beautiful bundt cake filled with fresh berries and glazed to perfection. Every slice reveals a surprise of colorful berries.",
    ingredients: ["Mixed Berries", "Vanilla", "Sugar", "Glaze", "Butter"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 14,
    name: "21st Chocolate Bundt",
    price: 115.99,
    rating: 5,
    reviews: 134,
    image: bbc2,
    images: [bbc2, bbc2, bbc2, bbc2, bbc2],
    description: "Bite-sized chocolate bundt cakes perfect for parties or as individual treats. Rich chocolate flavor in a convenient size.",
    ingredients: ["Cocoa", "Chocolate Chips", "Butter", "Sugar", "Eggs"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 15,
    name: "Celestial Dreams",
    price: 128.99,
    rating: 5,
    reviews: 191,
    image: bgc1,
    images: [bgc1, bgc1, bgc1, bgc1, bgc1],
    description: "Premium Belgian chocolate ganache covers layers of rich chocolate cake. A chocolate lover's ultimate dream dessert.",
    ingredients: ["Belgian Chocolate", "Heavy Cream", "Butter", "Cocoa", "Eggs"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 16,
    name: "Ethereal Glow",
    price: 126.99,
    rating: 4,
    reviews: 108,
    image: bgc2,
    images: [bgc2, bgc2, bgc2, bgc2, bgc2],
    description: "Intense dark chocolate flavor in every bite. Made with 70% dark chocolate for a sophisticated, less-sweet treat.",
    ingredients: ["Dark Chocolate", "Cocoa Powder", "Espresso", "Butter", "Sugar"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 17,
    name: "My Beary First Classic",
    price: 125.99,
    rating: 5,
    reviews: 215,
    image: bkc1,
    images: [bkc1, bkc1, bkc1, bkc1, bkc1],
    description: "Traditional Black Forest cake with layers of chocolate sponge, cherries, and whipped cream. A timeless German classic.",
    ingredients: ["Chocolate Sponge", "Cherries", "Whipped Cream", "Kirsch", "Chocolate Shavings"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 18,
    name: "Golden Banana Smash",
    price: 124.99,
    rating: 4,
    reviews: 92,
    image: bkc2,
    images: [bkc2, bkc2, bkc2, bkc2, bkc2],
    description: "Elegant chocolate cake topped with glossy cherries. Simple yet sophisticated, perfect for any occasion.",
    ingredients: ["Chocolate", "Fresh Cherries", "Cream", "Sugar", "Vanilla"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 19,
    name: "Panda-monium Fun",
    price: 123.99,
    rating: 5,
    reviews: 162,
    image: bkc3,
    images: [bkc3, bkc3, bkc3, bkc3, bkc3],
    description: "Luxurious chocolate cake adorned with delicate chocolate shavings. An elegant presentation for chocolate enthusiasts.",
    ingredients: ["Dark Chocolate", "Milk Chocolate", "Cream", "Butter", "Cocoa"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 20,
    name: "Wayfinder’s First Wave",
    price: 127.99,
    rating: 5,
    reviews: 187,
    image: bkc4,
    images: [bkc4, bkc4, bkc4, bkc4, bkc4],
    description: "Double the chocolate, double the indulgence. Layers of dark and milk chocolate create a rich, complex flavor profile.",
    ingredients: ["Dark Chocolate", "Milk Chocolate", "Heavy Cream", "Eggs", "Butter"],
    category: "Cake",
    variant: "Classic",
  },
  {
    id: 21,
    name: "Hocus Pocus Cauldron",
    price: 129.99,
    rating: 5,
    reviews: 143,
    image: hc1,
    images: [hc1, hc1, hc1, hc1, hc1],
    description: "A fun and spooky ghost-shaped cake perfect for Halloween parties. Friendly ghost design with delicious vanilla cake inside.",
    ingredients: ["Vanilla Cake", "White Fondant", "Buttercream", "Food Coloring"],
    category: "Cake",
    variant: "Halloween",
  },
  {
    id: 22,
    name: "Vampire’s Velvet Drip",
    price: 128.99,
    rating: 4,
    reviews: 118,
    image: hc2,
    images: [hc2, hc2, hc2, hc2, hc2],
    description: "Celebrate fall with this pumpkin spice cake decorated like a pumpkin patch. Warm spices and cream cheese frosting.",
    ingredients: ["Pumpkin Puree", "Cinnamon", "Nutmeg", "Cream Cheese", "Butter"],
    category: "Cake",
    variant: "Halloween",
  },
  {
    id: 23,
    name: "The Graveyard",
    price: 129.99,
    rating: 5,
    reviews: 156,
    image: hc3,
    images: [hc3, hc3, hc3, hc3, hc3],
    description: "A magical Halloween cake with mysterious purple and green colors. Vanilla cake with berry filling and magical decorations.",
    ingredients: ["Vanilla Cake", "Berry Filling", "Purple Buttercream", "Fondant Decorations"],
    category: "Cake",
    variant: "Halloween",
  },
  {
    id: 24,
    name: "Pumpkin Spice Cupcake ",
    price: 105.99,
    rating: 4,
    reviews: 87,
    image: Hcp1,
    images: [Hcp1, Hcp1, Hcp1, Hcp1, Hcp1],
    description: "Adorable monster-themed cupcakes perfect for kids' Halloween parties. Chocolate cupcakes with colorful monster faces.",
    ingredients: ["Chocolate Cupcake", "Buttercream", "Fondant", "Candy Eyes"],
    category: "Cupcakes",
  },
  {
    id: 25,
    name: "Zombie Brain Drain Cupcake",
    price: 105.99,
    rating: 5,
    reviews: 198,
    image: Hcp2,
    images: [Hcp2, Hcp2, Hcp2, Hcp2, Hcp2],
    description: "Seasonal pumpkin spice cupcakes with cream cheese frosting. Perfectly spiced and decorated with autumn flair.",
    ingredients: ["Pumpkin", "Cinnamon", "Nutmeg", "Cream Cheese Frosting", "Pecans"],
    category: "Cupcakes",
  },
  {
    id: 26,
    name: "Eye Ghostly Cupcake",
    price: 105.99,
    rating: 4,
    reviews: 91,
    image: Hcp3,
    images: [Hcp3, Hcp3, Hcp3, Hcp3, Hcp3],
    description: "Cute ghost-topped cupcakes that are more sweet than spooky. Vanilla cupcakes with marshmallow ghost decorations.",
    ingredients: ["Vanilla Cupcake", "Marshmallow", "White Chocolate", "Buttercream"],
    category: "Cupcakes",
  },
  {
    id: 27,
    name: "Berry Chocolate Cupcake",
    price: 105.99,
    rating: 5,
    reviews: 104,
    image: Hcp4,
    images: [Hcp4, Hcp4, Hcp4, Hcp4, Hcp4],
    description: "Intricate spider web designs top these Halloween cupcakes. Chocolate cupcakes with vanilla buttercream web.",
    ingredients: ["Chocolate Cupcake", "Vanilla Buttercream", "Dark Chocolate", "Food Coloring"],
    category: "Cupcakes",
  },
  {
    id: 28,
    name: "Witch’s Brew Bites Cupcake",
    price: 105.99,
    rating: 4,
    reviews: 79,
    image: Hcp5,
    images: [Hcp5, Hcp5, Hcp5, Hcp5, Hcp5],
    description: "Spooky bat wing decorated cupcakes. Dark chocolate cupcakes with black fondant bat decorations.",
    ingredients: ["Dark Chocolate Cupcake", "Chocolate Buttercream", "Black Fondant"],
    category: "Cupcakes",
  },
  {
    id: 29,
    name: "Elegant Rose Wedding Cake",
    price: 149.99,
    rating: 5,
    reviews: 267,
    image: wc1,
    images: [wc1, wc1, wc1, wc1, wc1],
    description: "Timeless elegance in white. A multi-tiered wedding cake with pristine white fondant and delicate pearl decorations.",
    ingredients: ["Vanilla Cake", "White Fondant", "Buttercream", "Edible Pearls"],
    category: "Cake",
    variant: "Wedding",
  },
  {
    id: 30,
    name: "Floral Tiered Wedding Cake",
    price: 159.99,
    rating: 5,
    reviews: 289,
    image: wc2,
    images: [wc2, wc2, wc2, wc2, wc2],
    description: "Stunning tiered cake adorned with cascading fresh flowers. Perfect for garden weddings and elegant celebrations.",
    ingredients: ["Almond Cake", "Swiss Buttercream", "Fresh Flowers", "White Chocolate"],
    category: "Cake",
    variant: "Wedding",
  },
  {
    id: 31,
    name: "Classic White Wedding Cake",
    price: 169.99,
    rating: 5,
    reviews: 312,
    image: wc3,
    images: [wc3, wc3_2, wc3_3, wc3_4, wc3_5],
    description: "Romantic wedding cake decorated with handcrafted sugar roses. Each rose is meticulously crafted for perfection.",
    ingredients: ["Champagne Cake", "Vanilla Buttercream", "Sugar Roses", "Gold Leaf"],
    category: "Cake",
    variant: "Wedding",
  },
];

export const getProductById = (id) => {
  return products.find((product) => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  return products.filter((product) => product.category === category);
};
