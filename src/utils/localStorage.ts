import type { initialSelectedItemsTypes } from "../types/types";

export const saveBundle = (items: initialSelectedItemsTypes[]) => {
  localStorage.setItem("bundle-builder", JSON.stringify(items));
};

export const loadBundle = () => {
  const data = localStorage.getItem("bundle-builder");

  if (!data) return null;

  return JSON.parse(data);
};
