import { fastShipping } from "../constant";

const FastShippingSection = () => {
  return (
    <div className="flex flex-col gap-2 border-t border-[#CED6DE] pt-[15px]">
      <div className="flex items-center justify-between pb-3">
        {/* Left */}
        <div className="flex items-center gap-2">
          <img
            src={fastShipping.image}
            alt={fastShipping.name}
            className={`w-[41px] h-[41px]`}
          />
          <h5 className="text-[12px] font-normal text-[#0B0D10]">
            {fastShipping.name}
          </h5>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Price */}
          <div className="flex flex-col gap-1">
            {fastShipping.oldPrice && (
              <p className="text-[12px] font-normal text-[#6F7882]">
                ${fastShipping.oldPrice}
              </p>
            )}
            {fastShipping.price === 0 ? (
              <p className="text-[12px] font-normal text-[#4E2FD2]">Free</p>
            ) : (
              <p className="text-[12px] font-normal text-[#4E2FD2]">
                ${fastShipping.price}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FastShippingSection;
