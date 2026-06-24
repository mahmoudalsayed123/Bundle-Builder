import { useSelector } from "react-redux";
import { initialSelectedItems, products } from "../constant";
import type { Category } from "../types/types";
import Checkout from "./Checkout";

import FastShippingSection from "./FastShippingSection";
import SecuritySection from "./SecuritySection";
import TotalPrice from "./TotalPrice";
import type { RootState } from "../store/store";
import { saveBundle } from "../utils/localStorage";

const SecurityList = () => {
  const category = initialSelectedItems
    .filter((item) => item.quantity > 0)
    .map((item) => item.category);
  
  const categorySecurtiyReview = Array.from(new Set(category));

  const selectedItems = useSelector(
    (state: RootState) => state.bundle.selectedItems,
  );
  const subtotal = selectedItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);

    if (!product) return total;

    return total + product.price * item.quantity;
  }, 0);

  const oldTotal = selectedItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);

    if (!product?.oldPrice) {
      return total + product.price * item.quantity;
    }

    return total + product.oldPrice * item.quantity;
  }, 0);

  const saving = oldTotal - subtotal;
  const handleSave = () => {
    saveBundle(selectedItems);

    alert("System saved successfully");
  };
  return (
    <>
      {categorySecurtiyReview.map((item) => (
        <SecuritySection key={item} item={item as Category} />
      ))}
      <FastShippingSection />
      <div className="flex flex-col gap-2">
        <TotalPrice oldTotal={oldTotal} subtotal={subtotal} />
        <Checkout savings={saving} />
        <a
          href="#"
          onClick={handleSave}
          className="block text-center text-[12px] font-normal text-[#484848] underline cursor-pointer"
        >
          Save my system for later
        </a>
      </div>
    </>
  );
};

export default SecurityList;
