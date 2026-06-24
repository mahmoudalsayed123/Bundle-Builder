import { useDispatch } from "react-redux";
import { decreaseQuantity, increaseQuantity } from "../store/bundleSlice";
import type { Product } from "../types/types";

const QuantityAccording = ({
  item,
  quantity,
  selectedVariant,
}: {
  item: Product;
  quantity: number;
  selectedVariant: string;
}) => {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center justify-between gap-3 p-1">
      <div className="flex items-center gap-[10px] py-1">
        <button
          className={`${
            quantity === 0
              ? "opacity-50 cursor-not-allowed"
              : "opacity-100 cursor-pointer"
          } w-5 h-5 rounded-sm flex items-center justify-center bg-[#F0F4F7]`}
          disabled={quantity === 0}
          onClick={() =>
            dispatch(
              decreaseQuantity({
                productId: item.id,
                variantId: selectedVariant,
              }),
            )
          }
        >
          <img src="/assets/icons/minus.svg" alt="minus" />
        </button>
        <p className={`text-[16px] text-[#0B0D10]`}>{quantity}</p>
        <button
          className={`w-5 h-5 rounded-sm flex items-center justify-center bg-[#F0F4F7] cursor-pointer`}
          onClick={() =>
            dispatch(
              increaseQuantity({
                category: item.category,
                productId: item.id,
                variantId: selectedVariant,
              }),
            )
          }
        >
          <img src="/assets/icons/plus.svg" alt="plus" />
        </button>
      </div>
      {/* Price */}
      <div className="flex flex-col gap-1">
        {item?.oldPrice && (
          <p className="text-[12px] font-normal text-[#6F7882]">
            ${item?.oldPrice}
          </p>
        )}
        {item.price === 0 ? (
          <p className="text-[14px] text-[#4E2FD2]">Free</p>
        ) : (
          <p className="text-[12px] font-normal text-[#4E2FD2]">
            ${item?.price}
          </p>
        )}
      </div>
    </div>
  );
};

export default QuantityAccording;
