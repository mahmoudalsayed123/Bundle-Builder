import { useState } from "react";
import type { Product } from "../types/types";
import QuantityAccording from "./QuantityAccording";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const ProductAccording = ({ product }: { product: Product }) => {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0]?.id,
  );
  const selectedItem = useSelector((state: RootState) =>
    state.bundle.selectedItems.find(
      (item) =>
        item.productId === product.id && item.variantId === selectedVariant,
    ),
  );
  const quantity = selectedItem?.quantity ?? 0;

  const isActive =
    selectedItem?.category === "camera" && selectedItem?.quantity > 0;
  return (
    <div
      className={`${
        isActive ? "border-[#4E2FD2B2]" : "border-gray-300"
      } col-span-1 border-2  bg-white p-[11px] rounded-[10px] flex items-center justify-between gap-4 max-w-[361.5px]`}
    >
      {(product.badge || product?.image) && (
        <img
          src={product.badge || product.image}
          alt={product.name}
          className="w-[110px] h-[137px]"
        />
      )}
      <div className="flex flex-col gap-[10px]">
        <h5 className="text-[16px] font-normal">{product.name}</h5>
        <p className="text-[12px] font-normal text-[#1F1F1FBF]">
          {product.description}{" "}
          <a href="#" className="text-[#0000EE] underline">
            Learn More
          </a>
        </p>
        <div className="flex items-center gap-[6px]">
          {product.variants?.map((variant) => {
            return (
              <div
                key={variant.id}
                className={`${selectedVariant === variant.id ? "border-[#0AA288]" : "border-gray-300"} max-w-[65px] max-h-[26px] flex items-center justify-center rounded-sm border  py-px px-[6px] cursor-pointer`}
                onClick={() => setSelectedVariant(variant.id)}
              >
                <img src={variant.image} alt={variant.name} />
                <p className="text-[10px] font-normal">{variant.name}</p>
              </div>
            );
          })}
        </div>
        <div>
          {product.id !== "wyze-cam-unlimited" && (
            <QuantityAccording
              item={product}
              quantity={quantity}
              selectedVariant={selectedVariant}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductAccording;
