import type { HeroSlideData } from "./hero.types";
import sneakfyImage from "../../assets/lifestyle/SNEAKFY.webp";
import sneakfyImage2 from "../../assets/lifestyle/Sneakyfy-Mens.webp";
import sneakfyImage3 from "../../assets/lifestyle/Urban-Sneaker-Style-in-the-Garage.webp";


export const heroSlides: HeroSlideData[] = [
  {
    id: "studio",
    image: sneakfyImage,
    imageAlt: "Modern sneaker studio with shoes displayed on minimal shelves",
    label: "New collection",
    headline: "Every step makes a statement.",
    description: "Premium sneakers, carefully sourced and curated for the way you move.",
    shoeRotation: -8,
  },
  {
    id: "street",
    image: sneakfyImage2,
    imageAlt: "Streetwear outfit with fresh white sneakers",
    label: "Street ready",
    headline: "Built for the city.",
    description: "Clean lines and everyday comfort, styled for modern street life.",
    shoeRotation: 0,
  },
  {
    id: "performance",
    image: sneakfyImage3,
    imageAlt: "Running sneakers in a bright gallery-style store",
    label: "Performance",
    headline: "Move without limits.",
    description: "Engineered cushioning and grip for your fastest, longest days.",
    shoeRotation: 8,
  },
  {
    id: "classic",
    image: "/assets/lifestyle/women-Stylish-Shoes.webp",
    imageAlt: "Classic leather sneakers on a warm-toned display",
    label: "Timeless",
    headline: "Classics, considered.",
    description: "Authentic pairs that never go out of style, picked by people who care.",
    shoeRotation: 0,
  },
];