import type {
  AccordionStep,
  initialSelectedItemsTypes,
  Product,
} from "../types/types";

export const accordionSteps: AccordionStep[] = [
  {
    id: "camera",
    stepNumber: 1,
    title: "Choose your cameras",
    icon: "/assets/icons/camera-according.svg",
  },
  {
    id: "plan",
    stepNumber: 2,
    title: "Choose your plan",
    icon: "/assets/icons/plan-according.svg",
  },
  {
    id: "sensor",
    stepNumber: 3,
    title: "Choose your sensors",
    icon: "/assets/icons/sensor-according.svg",
  },
  {
    id: "protection",
    stepNumber: 4,
    title: "Add extra protection",
    icon: "/assets/icons/extra-according.svg",
  },
];

export const products: Product[] = [
  {
    id: "wyze-cam-v4",
    name: "Wyze Cam v4",
    description: "The clearest Wyze Cam ever made.",
    badge: "/assets/images/according-images/wyze-cam-v4.svg",
    image: "/assets/images/security-review-images/wyze-cam-v4-security.svg",
    category: "camera",
    price: 27.98,
    oldPrice: 35.98,
    variants: [
      {
        id: "white",
        name: "white",
        image: "/assets/images/according-images/wyze-cam-v4-white.svg",
      },
      {
        id: "grey",
        name: "grey",
        image: "/assets/images/according-images/wyze-cam-v4-grey.svg",
      },
      {
        id: "black",
        name: "black",
        image: "/assets/images/according-images/wyze-cam-v4-black.svg",
      },
    ],
  },
  {
    id: "wyze-cam-pan-v3",
    name: "Wyze Cam Pan V3",
    description: "360° pan and 180° tilt security camera.",
    badge: "/assets/images/according-images/wyze-cam-pan-v3.svg",
    image: "/assets/images/security-review-images/wyze-cam-pan-v3-security.svg",
    category: "camera",
    price: 34.98,
    oldPrice: 39.98,
    variants: [
      {
        id: "white",
        name: "white",
        image: "/assets/images/according-images/wyze-cam-pan-v3-white.svg",
      },
      {
        id: "black",
        name: "black",
        image: "/assets/images/according-images/wyze-cam-pan-v3-black.svg",
      },
    ],
  },
  {
    id: "wyze-cam-floodlight-v2",
    name: "Wyze Cam Floodlight v2",
    description:
      "2K floodlight camera with a 160° wide-angle view for your garage.",
    badge: "/assets/images/according-images/wyze-cam-floodlight-v2.svg",
    image:
      "/assets/images/security-review-images/wyze-cam-floodlight-v2-security.svg",
    category: "camera",
    price: 69.98,
    oldPrice: 89.98,
    variants: [
      {
        id: "white",
        name: "white",
        image:
          "/assets/images/according-images/wyze-cam-floodlight-v2-white.svg",
      },
      {
        id: "black",
        name: "black",
        image:
          "/assets/images/according-images/wyze-cam-floodlight-v2-black.svg",
      },
    ],
  },
  {
    id: "wyze-duo-cam-doorbell",
    name: "Wyze Duo Cam Doorbell",
    description: "Two cameras. Two views. Double the porch protection.",
    badge: "/assets/images/according-images/wyze-duo-cam-doorbell.svg",
    image:
      "/assets/images/security-review-images/wyze-duo-cam-doorbell-security.svg",
    category: "camera",
    price: 69.98,
  },
  {
    id: "wyze-battery-cam-pro",
    name: "Wyze Battery Cam Pro",
    description:
      "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.",
    badge: "/assets/images/according-images/wyze-battery-cam-pro.svg",
    image:
      "/assets/images/security-review-images/wyze-battery-cam-pro-security.svg",
    category: "camera",
    price: 89.98,
    variants: [
      {
        id: "white",
        name: "white",
        image: "/assets/images/according-images/wyze-battery-cam-pro-white.svg",
      },
      {
        id: "black",
        name: "black",
        image: "/assets/images/according-images/wyze-battery-cam-pro-black.svg",
      },
    ],
  },
  {
    id: "wyze-sense-motion-sensor",
    name: "Wyze Sense Motion Sensor",
    description: "Detects motion with Wyze Sense Motion Sensor.",
    image:
      "/assets/images/security-review-images/wyze-sense-motion-sensor-security.svg",
    category: "sensor",
    price: 9.98,
  },
  {
    id: "wyze-sense-hub",
    name: "Wyze Sense Hub (Required)",
    description: "Connects your Wyze Sense sensors to the internet.",
    image: "/assets/images/security-review-images/wyze-sense-hup-security.svg",
    category: "sensor",
    oldPrice: 29.92,
    price: 0,
  },
  {
    id: "wyze-microsd-card-256gb",
    name: "Wyze MicroSD Card (256GB)",
    description: "256GB MicroSD card for all your Wyze Cams.",
    image:
      "/assets/images/security-review-images/wyze-microsd-card-security.svg",
    category: "accessories",
    price: 41.96,
  },
  {
    id: "wyze-cam-unlimited",
    name: "Cam Unlimited",
    description: "AI-powered event detection for all your Wyze Cams.",
    image: "/assets/icons/plan-cam-unlimited.svg",
    category: "plan",
    oldPrice: 12.99,
    price: 9.99,
  },
];

export const initialSelectedItems: initialSelectedItemsTypes[] = [
  {
    category: "camera",
    productId: "wyze-cam-v4",
    variantId: "white",
    quantity: 1,
  },
  {
    category: "camera",
    productId: "wyze-cam-pan-v3",
    variantId: "white",
    quantity: 2,
  },
  {
    category: "sensor",
    productId: "wyze-sense-motion-sensor",
    quantity: 1,
  },
  {
    category: "sensor",
    productId: "wyze-sense-hub",
    quantity: 1,
  },
  {
    category: "accessories",
    productId: "wyze-microsd-card-256gb",
    quantity: 1,
  },
  {
    category: "plan",
    productId: "wyze-cam-unlimited",
    quantity: 1,
  },
];

export const fastShipping = {
  id: "fast shipping",
  image: "/assets/icons/fast-shipping.svg",
  name: "Fast Shipping",
  oldPrice: 12.99,
  price: 0,
};
