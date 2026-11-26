"use client";
import { Box } from "@mui/material";
import { Carousel } from "./Carousel/Carousel";

export interface Product {
  id: number;
  name: string;
  description: string;
  categories: string[];
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  images: string[];
  thumbnail: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Essence Mascara Lash Princess",
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    categories: ["beauty"],
    price: 9.99,
    discountPercentage: 10.48,
    rating: 2.56,
    stock: 99,
    brand: "Essence",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
  },
  {
    id: 2,
    name: "Eyeshadow Palette with Mirror",
    description:
      "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    categories: ["beauty"],
    price: 19.99,
    discountPercentage: 18.19,
    rating: 2.86,
    stock: 34,
    brand: "Glamour Beauty",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
  },
  {
    id: 3,
    name: "Powder Canister",
    description:
      "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
    categories: ["beauty"],
    price: 14.99,
    discountPercentage: 9.84,
    rating: 4.64,
    stock: 89,
    brand: "Velvet Touch",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
  },
  {
    id: 4,
    name: "Red Lipstick",
    description:
      "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
    categories: ["beauty"],
    price: 12.99,
    discountPercentage: 12.16,
    rating: 4.36,
    stock: 91,
    brand: "Chic Cosmetics",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
  },
  {
    id: 5,
    name: "Red Nail Polish",
    description:
      "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
    categories: ["beauty"],
    price: 8.99,
    discountPercentage: 11.44,
    rating: 4.32,
    stock: 79,
    brand: "Nail Couture",
    images: [
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp",
  },
  {
    id: 6,
    name: "Calvin Klein CK One",
    description:
      "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
    categories: ["fragrances"],
    price: 49.99,
    discountPercentage: 1.89,
    rating: 4.37,
    stock: 29,
    brand: "Calvin Klein",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
  },
  {
    id: 7,
    name: "Chanel Coco Noir Eau De",
    description:
      "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.",
    categories: ["fragrances"],
    price: 129.99,
    discountPercentage: 16.51,
    rating: 4.26,
    stock: 58,
    brand: "Chanel",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
  },
  {
    id: 8,
    name: "Dior J'adore",
    description:
      "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.",
    categories: ["fragrances"],
    price: 89.99,
    discountPercentage: 14.72,
    rating: 3.8,
    stock: 98,
    brand: "Dior",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
  },
  {
    id: 9,
    name: "Dolce Shine Eau de",
    description:
      "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.",
    categories: ["fragrances"],
    price: 69.99,
    discountPercentage: 0.62,
    rating: 3.96,
    stock: 4,
    brand: "Dolce & Gabbana",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp",
  },
  {
    id: 10,
    name: "Gucci Bloom Eau de",
    description:
      "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
    categories: ["fragrances"],
    price: 79.99,
    discountPercentage: 14.39,
    rating: 2.74,
    stock: 91,
    brand: "Gucci",
    images: [
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/2.webp",
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp",
  },
  {
    id: 11,
    name: "Annibale Colombo Bed",
    description:
      "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
    categories: ["furniture"],
    price: 1899.99,
    discountPercentage: 8.57,
    rating: 4.77,
    stock: 88,
    brand: "Annibale Colombo",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
  },
  {
    id: 12,
    name: "Annibale Colombo Sofa",
    description:
      "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
    categories: ["furniture"],
    price: 2499.99,
    discountPercentage: 14.4,
    rating: 3.92,
    stock: 60,
    brand: "Annibale Colombo",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
  },
  {
    id: 13,
    name: "Bedside Table African Cherry",
    description:
      "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
    categories: ["furniture"],
    price: 299.99,
    discountPercentage: 19.09,
    rating: 2.87,
    stock: 64,
    brand: "Furniture Co.",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
  },
  {
    id: 14,
    name: "Knoll Saarinen Executive Conference Chair",
    description:
      "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
    categories: ["furniture"],
    price: 499.99,
    discountPercentage: 2.01,
    rating: 4.88,
    stock: 26,
    brand: "Knoll",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
  },
  {
    id: 15,
    name: "Wooden Bathroom Sink With Mirror",
    description:
      "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.",
    categories: ["furniture"],
    price: 799.99,
    discountPercentage: 8.8,
    rating: 3.59,
    stock: 7,
    brand: "Bath Trends",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/3.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
  },
  {
    id: 16,
    name: "Apple",
    description:
      "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.",
    categories: ["groceries"],
    price: 1.99,
    discountPercentage: 12.62,
    rating: 4.19,
    stock: 8,
    images: ["https://cdn.dummyjson.com/product-images/groceries/apple/1.webp"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp",
  },
  {
    id: 17,
    name: "Beef Steak",
    description:
      "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.",
    categories: ["groceries"],
    price: 12.99,
    discountPercentage: 9.61,
    rating: 4.47,
    stock: 86,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp",
  },
  {
    id: 18,
    name: "Cat Food",
    description:
      "Nutritious cat food formulated to meet the dietary needs of your feline friend.",
    categories: ["groceries"],
    price: 8.99,
    discountPercentage: 9.58,
    rating: 3.13,
    stock: 46,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp",
  },
  {
    id: 19,
    name: "Chicken Meat",
    description:
      "Fresh and tender chicken meat, suitable for various culinary preparations.",
    categories: ["groceries"],
    price: 9.99,
    discountPercentage: 13.7,
    rating: 3.19,
    stock: 97,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp",
      "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/2.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp",
  },
  {
    id: 20,
    name: "Cooking Oil",
    description:
      "Versatile cooking oil suitable for frying, sautéing, and various culinary applications.",
    categories: ["groceries"],
    price: 4.99,
    discountPercentage: 9.33,
    rating: 4.8,
    stock: 10,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp",
  },
  {
    id: 21,
    name: "Cucumber",
    description:
      "Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.",
    categories: ["groceries"],
    price: 1.49,
    discountPercentage: 0.16,
    rating: 4.07,
    stock: 84,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp",
  },
  {
    id: 22,
    name: "Dog Food",
    description:
      "Specially formulated dog food designed to provide essential nutrients for your canine companion.",
    categories: ["groceries"],
    price: 10.99,
    discountPercentage: 10.27,
    rating: 4.55,
    stock: 71,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp",
  },
  {
    id: 23,
    name: "Eggs",
    description:
      "Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.",
    categories: ["groceries"],
    price: 2.99,
    discountPercentage: 11.05,
    rating: 2.53,
    stock: 9,
    images: ["https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp",
  },
  {
    id: 24,
    name: "Fish Steak",
    description:
      "Quality fish steak, suitable for grilling, baking, or pan-searing.",
    categories: ["groceries"],
    price: 14.99,
    discountPercentage: 4.23,
    rating: 3.78,
    stock: 74,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp",
  },
  {
    id: 25,
    name: "Green Bell Pepper",
    description:
      "Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes.",
    categories: ["groceries"],
    price: 1.29,
    discountPercentage: 0.16,
    rating: 3.25,
    stock: 33,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp",
  },
  {
    id: 26,
    name: "Green Chili Pepper",
    description:
      "Spicy green chili pepper, ideal for adding heat to your favorite recipes.",
    categories: ["groceries"],
    price: 0.99,
    discountPercentage: 1,
    rating: 3.66,
    stock: 3,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp",
  },
  {
    id: 27,
    name: "Honey Jar",
    description:
      "Pure and natural honey in a convenient jar, perfect for sweetening beverages or drizzling over food.",
    categories: ["groceries"],
    price: 6.99,
    discountPercentage: 14.4,
    rating: 3.97,
    stock: 34,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp",
  },
  {
    id: 28,
    name: "Ice Cream",
    description:
      "Creamy and delicious ice cream, available in various flavors for a delightful treat.",
    categories: ["groceries"],
    price: 5.49,
    discountPercentage: 8.69,
    rating: 3.39,
    stock: 27,
    images: [
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp",
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/2.webp",
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/3.webp",
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/4.webp",
    ],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp",
  },
  {
    id: 29,
    name: "Juice",
    description:
      "Refreshing fruit juice, packed with vitamins and great for staying hydrated.",
    categories: ["groceries"],
    price: 3.99,
    discountPercentage: 12.06,
    rating: 3.94,
    stock: 50,
    images: ["https://cdn.dummyjson.com/product-images/groceries/juice/1.webp"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp",
  },
  {
    id: 30,
    name: "Kiwi",
    description:
      "Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.",
    categories: ["groceries"],
    price: 2.49,
    discountPercentage: 15.22,
    rating: 4.93,
    stock: 99,
    images: ["https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp"],
    thumbnail:
      "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp",
  },
];

export default function Home() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4, p: 4 }}>
      <Carousel products={products} />
    </Box>
  );
}
