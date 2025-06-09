// import { motion } from "motion/react"

export default function ProgressBar({ steps, currentStep }) {
  return (
    <div className="h-2 flex justify-between mb-5 rounded-full relative bg-gray-200">
      <div
        className={`absolute left-1 top-0 h-full w-[calc(100%-8px)] ${
          currentStep === 1
            ? "scale-x-0"
            : currentStep === 2
            ? "scale-x-50"
            : "scale-x-100"
        } origin-right bg-primary-400 transition duration-500 rounded-full`}
      ></div>
      {/* <motion.div
        style={{
          position: "absolute",
          left: "4px",
          top: "0px",
          bottom: "0px",
          width: "100%",
          backgroundColor: "var(--color-primary-400)",
        }}
        layout
      ></motion.div> */}

      {new Array(steps).fill(null).map((_, index) => (
        <div
          key={index}
          className={`h-8 w-8 flex justify-center items-center shadow-lg -translate-y-7/18 rounded-full ${
            currentStep >= index + 1
              ? "bg-secondary-500 text-secondary-800"
              : "bg-gray-500 text-white"
          } font-bold`}
        >
          {index + 1}
        </div>
      ))}
    </div>
  );
}
