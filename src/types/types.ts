export type AccordionStep = {
  id: "camera" | "plan" | "sensor" | "protection";
  stepNumber: number;
  title: string;
  icon: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  badge?: string;
  image?: string;
  category: Category;
  price: number;
  oldPrice?: number;
  variants?: Variant[];
};

type Variant = {
  id: string;
  name: string;
  image: string;
};

export type Category =
  | "camera"
  | "plan"
  | "sensor"
  | "accessories"
  | "monitoring plan";

export type initialSelectedItemsTypes = {
  category: Category;
  productId: string;
  variantId?: string;
  quantity: number;
};
