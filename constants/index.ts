import seating from "../assets/images/seating.svg";
import stool from "../assets/images/Forma_Oak_Stool.svg";
import lightning from "../assets/images/lamp.svg";
import objects from "../assets/images/objects.svg";
import tableware from "../assets/images/tableware.svg";
import loungueChair from "../assets/images/Noma_Lounge_Chair.svg";
import solaLightning from "../assets/images/Sola_Brass_Pendant.svg";
import objectsClock from "../assets/images/Lune_Wall_Clock.svg";
export const LINKS: { name: string; href: string }[] = [
  {
    name: "Shop",
    href: "/products",
  },
  {
    name: "New arrivals",
    href: "/new-arrivals",
  },
  {
    name: "Bestsellers",
    href: "/bestsellers",
  },
];

export const CATEGORIES: { name: string; imgUrl: string; href: string }[] = [
  { name: "Seating", imgUrl: seating, href: "categories/seating" },
  { name: "Lighting", imgUrl: lightning, href: "categories/lightning" },
  { name: "Objects", imgUrl: objects, href: "categories/objects" },
  { name: "Tableware", imgUrl: tableware, href: "categories/tableware" },
];

export const BESTSELLERS: {
  id: string;
  imgUrl: string;
  alt?: string;
  isBestseller: boolean;
  isNewProduct: boolean;
  price: number;
  newPrice?: number;
  categoryName: string;
  title: string;
  rating: number;
  numberOfsell: number;
}[] = [
  {
    id: "shskjdk-shdskfhkshs-slhfh",
    imgUrl: stool,
    alt: "seating",
    isBestseller: true,
    isNewProduct: false,
    price: 189.0,
    newPrice: 149.0,
    categoryName: "Seating",
    title: "Forma Oak Stool",
    rating: 4.8,
    numberOfsell: 126,
  },
  {
    id: "shskjdk-shdskfhkshs-dksjskjdkss",
    imgUrl: lightning,
    alt: "Milo Task Lamp",
    isBestseller: false,
    isNewProduct: false,
    price: 89.0,
    categoryName: "Lightning",
    title: "Milo Task Lamp",
    rating: 4.9,
    numberOfsell: 84,
  },
  {
    id: "shskjdk-shdskfhkshs-sqshsidfl",
    imgUrl: objects,
    alt: "Reed Floor Vase",
    isBestseller: false,
    isNewProduct: false,
    price: 58.0,
    categoryName: "Objects",
    title: "Reed Floor Vase",
    rating: 4.7,
    numberOfsell: 58,
  },
  {
    id: "shskjdk-shdskfhkshs-sjfukiziziz",
    imgUrl: tableware,
    alt: "Dune Stoneware Set",
    isBestseller: false,
    isNewProduct: false,
    price: 68.0,
    categoryName: "Tableware",
    title: "Dune Stoneware Set",
    rating: 4.8,
    numberOfsell: 92,
  },
];

export const NEW_ARRIVALS: {
  id: string;
  imgUrl: string;
  alt?: string;
  isBestseller: boolean;
  isNewProduct: boolean;
  price: number;
  newPrice?: number;
  categoryName: string;
  title: string;
  rating: number;
  numberOfsell: number;
}[] = [
  {
    id: "shskjdk-shdskfhkshs-sskkfjsksjfs",
    imgUrl: seating,
    alt: "seating",
    isBestseller: false,
    isNewProduct: true,
    price: 1890.0,
    newPrice: 1000.0,
    categoryName: "Seating",
    title: "Forma Oak Stool",
    rating: 4.5,
    numberOfsell: 126,
  },
  {
    id: "shskjdk-shdskfhkshs-dksjshhfjjds",
    imgUrl: loungueChair,
    alt: "noma lounge chair",
    isBestseller: false,
    isNewProduct: true,
    price: 349.0,
    categoryName: "seating",
    title: "Noma loungue Chair",
    rating: 4.8,
    numberOfsell: 37,
  },
  {
    id: "shskjdk-shdskfhkshs-sqjdjdjsff",
    imgUrl: solaLightning,
    alt: "Sola Brass Pendant",
    isBestseller: false,
    isNewProduct: true,
    price: 179.0,
    categoryName: "Objects",
    title: "Sola Brass Pendant",
    rating: 4.9,
    numberOfsell: 26,
  },
  {
    id: "shskjdk-sdjddd-sjfukiziziz",
    imgUrl: objectsClock,
    alt: "Lune Wall Clock",
    isBestseller: false,
    isNewProduct: true,
    price: 74.0,
    categoryName: "Tableware",
    title: "Lune Wall Clock",
    rating: 4.8,
    numberOfsell: 61,
  },
];

export const TESTIMONIAL: {
  id: string;
  rating: number;
  description: string;
  userName: string;
  productName: string;
}[] = [
  {
    id: "hdkfksjfhkkshfks-shskfhsks-sjshfkshfks",
    rating: 5,
    description: `The stool is even lovelier in person. It’s become the most useful piece in our kitchen`,
    userName: "Mara L.",
    productName: "Forma Oak Stool",
  },
  {
    id: "hdkfksjfhkkshfks-ddjfsff-sjshfkshfks",
    rating: 5,
    description: `Finally, a lamp that looks as good in daylight as it does switched on.`,
    userName: "Daniel R.",
    productName: "Milo Task Lamp",
  },
  {
    id: "hdkfksjfhkkshfks-sflsfksfs-sjshfkshfks",
    rating: 5,
    description: `Delivery was easy and every piece arrived beautifully packed.`,
    userName: "Imani K.",
    productName: "Dune Stoneware Set",
  },
];
