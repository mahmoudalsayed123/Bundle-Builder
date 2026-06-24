import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const Checkout = ({ savings }: { savings: number }) => {
  const selectedItem = useSelector(
    (state: RootState) => state.bundle.selectedItems,
  );

  const handleCheckout = () => {
    if (selectedItem.length > 0) {
      alert("Order completed successfully");
    } else {
      alert("please select at least one product");
    }
  };
  return (
    <div className="pt-[10px] flex flex-col gap-1">
      <p className="text-[12px] font-normal text-[#0AA288] text-center">
        Congrats! You’re saving ${savings.toFixed(2)} on your security bundle!
      </p>
      <button
        onClick={handleCheckout}
        className="py-[13px] px-4 rounded-sm bg-[#4E2FD2] text-white text-[17px] font-bold cursor-pointer"
      >
        Checkout
      </button>
    </div>
  );
};

export default Checkout;
