import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import PersonalInfo from "./steps/PersonalInfo";
import AddressInfo from "./steps/AddressInfo";
import Review from "./steps/Review";
import StepIndicator from "../components/StepIndicator";
import { AnimatePresence, motion } from "framer-motion";
import { stepVariants } from "../utils/animations";

export default function MultiStepForm() {
  const { state } = useContext(FormContext);

  return (
    <div> <h1 className="bg-black text-red-200 text-4xl  bg-black flex items-center justify-center">MULTI-STEP-FORM</h1>
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <StepIndicator step={state.step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={state.step}
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            {state.step === 1 && <PersonalInfo />}
            {state.step === 2 && <AddressInfo />}
            {state.step === 3 && <Review />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
    </div>
  );
}
