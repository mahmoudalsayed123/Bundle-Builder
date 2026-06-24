import { useSelector } from "react-redux";
import { products } from "../constant";
import type { initialSelectedItemsTypes } from "../types/types";
import QuantitySecurityReview from "./QuantitySecurityReview";
import type { RootState } from "../store/store";
// import QuantitySecurityReview from "./QuantitySecurityReview";

interface ProductProps {
  item: initialSelectedItemsTypes;
}

const ProductSecurityReview = ({ item }: ProductProps) => {
  const product = products.find((p) => p.id === item.productId);
  const variant = product?.variants?.find((v) => v.id === item.variantId);
  const camUnlimited =
    product?.id === "wyze-cam-unlimited" && product?.name?.split(" ");
  const selectedItem = useSelector((state: RootState) =>
    state.bundle.selectedItems.find(
      (item) => item.productId === product.id && item.variantId === variant?.id,
    ),
  );
  const quantity = selectedItem?.quantity ?? 0;
  return (
    <div className="flex items-center justify-between py-4 md:py-0">
      {/* Left */}
      <div className="flex items-center gap-[3px]">
        {(variant?.image || product?.badge || product?.image) && (
          <img
            src={variant?.image || product?.badge || product?.image}
            alt={product.name}
            className={`${product.id === "wyze-cam-unlimited" ? "w-[20px] h-[23.7px]" : "w-[41px] h-[41px]"}`}
          />
        )}
        {!camUnlimited && (
          <h5 className="text-[12px] font-normal text-[#0B0D10] flex items-center gap-2">
            <span className="block">{product.name}</span>
            {variant && (
              <span className="text-gray-500 block">
                ({variant.name} x {item.quantity})
              </span>
            )}
          </h5>
        )}
        {camUnlimited && (
          <h5 className="text-[12px] font-normal text-[#0B0D10]">
            <span className="text-[16px] font-normal">{camUnlimited[0]}</span>
            <span className="text-[16px] font-normal text-[#4E2FD2]">
              {camUnlimited[1]}
            </span>
          </h5>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Quantity */}
        {item.productId !== "wyze-cam-unlimited" ? (
          <QuantitySecurityReview
            item={item}
            quantity={quantity}
            selectedVariant={variant?.id}
          />
        ) : (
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
        )}
      </div>
    </div>
  );
};

export default ProductSecurityReview;
