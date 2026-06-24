import { useSelector } from "react-redux";
import type { Category } from "../types/types";
import ProductSecurityReview from "./ProductSecurityReview";
import type { RootState } from "../store/store";

interface SecuritySectionProps {
  item: Category;
}

const SecuritySection = ({ item }: SecuritySectionProps) => {
  const selectedItems = useSelector(
    (state: RootState) => state.bundle.selectedItems,
  );
  const sectionItems = selectedItems.filter(
    (selectedItem) => selectedItem.category === item,
  );
  return (
    <>
      <div className="flex flex-col gap-2 border-t border-[#CED6DE] pt-[15px] md:pt-2">
        <h4 className="text-[12px] font-normal text-[#A8B2BD]">{item}</h4>

        <div className="flex flex-col gap-3 md:gap-4">
          {sectionItems.map((selectedItem) => (
            <ProductSecurityReview
              key={`${selectedItem.productId}-${selectedItem.variantId}`}
              item={selectedItem}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SecuritySection;
