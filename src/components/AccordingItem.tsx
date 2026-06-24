import { products } from "../constant";
import type { AccordionStep } from "../types/types";
import ProductAccording from "./ProductAccording";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

type AccordionProps = AccordionStep & {
  isOpen: boolean;
  onToggle: () => void;
  handleNext: () => void;
  titleAccordingNext: string;
};

const AccordingItem = ({
  id,
  stepNumber,
  title,
  icon,
  isOpen,
  onToggle,
  handleNext,
  titleAccordingNext,
}: AccordionProps) => {
  const selectedItems = useSelector(
    (state: RootState) => state.bundle.selectedItems,
  );
  const selectedCount = selectedItems.filter(
    (item) => item.category === id,
  ).length;

  return (
    <div
      className={`${isOpen ? "bg-[#EDF4FF] rounded-[10px] pt-[15px]" : "flex flex-col gap-[5px]"}`}
    >
      <p className="text-[10px] font-normal text-[#484848] px-[15px]">
        step {stepNumber} of 4
      </p>
      <div
        className="flex justify-between items-center border-y-[0.5px] border-[#1f1f1f] py-5 px-[15px] cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-2">
          <img src={icon} alt={icon} className="w-5 h-5" />
          <h3 className="text-[18px] font-normal text-[#0B0D10]">{title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <p className="text-[14px] font-normal text-[#4E2FD2]">
            {" "}
            {selectedCount} selected
          </p>
          {isOpen ? (
            <img
              src="/assets/icons/arrow-open.svg"
              alt="arrow-open"
              className="w-3 h-3"
            />
          ) : (
            <img
              src="/assets/icons/arrow-close.svg"
              alt="arrow-close"
              className="w-3 h-3"
            />
          )}
        </div>
      </div>
      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-2 justify-center gap-4 md:gap-2 py-5 px-[15px]">
          {products
            .filter((productType) => productType.category === id)
            .map((product) => (
              <ProductAccording key={product.id} product={product} />
            ))}
        </div>
      )}

      {isOpen && stepNumber < 4 && (
        <div className="w-full flex items-center justify-center cursor-pointer">
          <button
            onClick={handleNext}
            className="w-fit my-5 rounded-[7px] border border-[#4E2FD2] py-[5px] px-6 text-[18px] text-[#4E2FD2]"
          >
            Next: {titleAccordingNext}
          </button>
        </div>
      )}
    </div>
  );
};

export default AccordingItem;
