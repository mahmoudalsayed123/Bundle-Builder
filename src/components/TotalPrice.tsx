

const TotalPrice = ({oldTotal, subtotal}: {oldTotal: number, subtotal: number}) => {

  return (
    <div className="flex items-center justify-between ">
      <img
        src="/assets/icons/satisfication-badge.svg"
        alt="satisfication badge"
      />
      <div className="flex flex-col items-center gap-2 ">
        <div className="py-[5px] px-2 bg-[#4E2FD2] rounded-[3px] w-fit">
          <p className="text-[12px] font-normal text-white">
            as low as ${(subtotal / 12).toFixed(2)}/mo
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-[18px] font-normal text-[#6F7882]">${oldTotal.toFixed(2)}</p>
          <p className="text-[24px] font-normal text-[#4E2FD2]">${subtotal.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default TotalPrice;
