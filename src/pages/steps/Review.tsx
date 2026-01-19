import { useContext } from "react";
import { FormContext } from "../../context/FormContext";
import { motion } from "framer-motion";

export default function Review() {
  const { state, dispatch } = useContext(FormContext);

  const handleSubmit = () => {
    alert("Form submitted successfully");
    dispatch({ type: "RESET_FORM" });
  };

  return (
    <div className="space-y-4">
      <pre className="bg-gray-100 p-4 rounded">
        {JSON.stringify(state.data, null, 2)}
      </pre>

      <div className="flex justify-between">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-secondary"
          onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
        >
          Back
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary bg-green-600"
          onClick={handleSubmit}
        >
          Submit
        </motion.button>
      </div>
    </div>
  );
}
