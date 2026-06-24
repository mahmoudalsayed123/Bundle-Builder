import SecurityList from "./SecurityList";

const SecuritySystemReview = () => {
  return (
    <section className="pt-[15px] bg-[#EDF4FF] col-span-1 md:col-span-3 h-fit md:rounded-[10px]">
      <h2 className="px-[15px] text-[10px] font-normal text-[#484848]">
        Review
      </h2>
      <div className="px-5 pt-5 md:pt-2 pb-[31px] md:pb-3 flex flex-col gap-[10px]">
        <div className="flex flex-col gap-[5px]">
          <h3 className="text-[22px] font-normal text-[#1f1f1f]">
            Your Security System
          </h3>
          <p className="text-[12px] font-normal text-[#1F1F1FBF]">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
        </div>

        <SecurityList />
      </div>
    </section>
  );
};

export default SecuritySystemReview;
