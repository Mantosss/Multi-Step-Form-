import { motion } from "framer-motion";

export default function StepIndicator({ step }: { step: number }) {
  const steps = ["Personal", "Address", "Review"];

  return (
    <div className="flex justify-between mb-6">
      {steps.map((label, i) => (
        <motion.div
          key={label}
          layout
          className={`px-3 py-1 rounded-full text-sm
          ${step >= i + 1 ? "bg-blue-600 text-white" : "bg-red-200"}`}
        >
          {label}
        </motion.div>
      ))}
    </div>
  );
}
