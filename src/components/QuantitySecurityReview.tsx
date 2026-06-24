import type { initialSelectedItemsTypes } from "../types/types";
import { useDispatch } from "react-redux";
import { decreaseQuantity, increaseQuantity } from "../store/bundleSlice";
import { products } from "../constant";

const QuantitySecurityReview = ({
  item,
  quantity,
  selectedVariant,
}: {
  item: initialSelectedItemsTypes;
  quantity: number;
  selectedVariant: string;
}) => {
  const dispatch = useDispatch();
  const product = products.find((p) => p.id === item.productId);

  return (
    <div className="flex items-center justify-between gap-3 p-1">
      <div className="flex items-center gap-[10px] py-1">
        <button
          className={`w-5 h-5 rounded-sm flex items-center justify-center bg-[#F0F4F7] ${
            quantity === 0
              ? "opacity-50 cursor-not-allowed"
              : "opacity-100 cursor-pointer"
          }`}
          disabled={quantity === 0}
          onClick={() => {
            dispatch(
              decreaseQuantity({
                productId: item?.productId || "",
                variantId: selectedVariant,
              }),
            );
          }}
        >
          <img src="/assets/icons/minus.svg" alt="minus" />
        </button>
        <p className={`text-[14px] text-[#0B0D10]`}>{quantity}</p>
        <button
          className={`w-5 h-5 rounded-sm flex items-center justify-center bg-[#F0F4F7] cursor-pointer`}
          onClick={() => {
            dispatch(
              increaseQuantity({
                category: item?.category,
                productId: item?.productId || "",
                variantId: selectedVariant,
              }),
            );
          }}
        >
          <img src="/assets/icons/plus.svg" alt="plus" />
        </button>
      </div>
      {/* Price */}
      <div className="flex flex-col gap-1">
        {product?.oldPrice && (
          <p className="text-[12px] font-normal text-[#6F7882]">
            ${product?.oldPrice}
          </p>
        )}
        {product.price === 0 ? (
          <p className="text-[14px] text-[#4E2FD2]">Free</p>
        ) : (
          <p className="text-[12px] font-normal text-[#4E2FD2]">
            ${product?.price}
          </p>
        )}
      </div>
    </div>
  );
};

export default QuantitySecurityReview;
