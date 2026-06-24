import { useState } from "react";
import { accordionSteps } from "../constant";
import AccordingItem from "./AccordingItem";

const AccordingList = () => {
  const [open, setOpen] = useState<"camera" | "plan" | "sensor" | "protection">(
    "camera",
  );

  const handleNext = () => {
    setOpen((prev) =>
      prev === "camera"
        ? "plan"
        : prev === "plan"
          ? "sensor"
          : prev === "sensor"
            ? "protection"
            : "camera",
    );
  };

  const handleTitleNextAccording = (stepNumber: number) => {
    return accordionSteps.find((item) => item.stepNumber === stepNumber + 1)
      ?.title;
  };

  return (
    <section className="w-full flex flex-col col-span-1 md:col-span-5">
      {accordionSteps.map((step) => (
        <AccordingItem
          key={step.id}
          {...step}
          isOpen={open === step.id}
          handleNext={handleNext}
          titleAccordingNext={handleTitleNextAccording(step.stepNumber)}
          onToggle={() =>
            setOpen((prev) => (prev === step.id ? null : step.id))
          }
        />
      ))}
    </section>
  );
};

export default AccordingList;
