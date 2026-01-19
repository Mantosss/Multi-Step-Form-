import { useContext, useState } from "react";
import { FormContext } from "../../context/FormContext";
import { validateStep } from "../../utils/validateStep";
import { motion } from "framer-motion";

export default function AddressInfo() {
  const { state, dispatch } = useContext(FormContext);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    const validationError = validateStep(state.step, state.data);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <div className="space-y-4">
      <input
        className="input"
        placeholder="City"
        value={state.data.city}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "city", value: e.target.value },
          })
        }
      />

      <input
        className="input"
        placeholder="State"
        value={state.data.state}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "state", value: e.target.value },
          })
        }
      />

      <input
        className="input"
        placeholder="ZIP"
        value={state.data.zip}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "zip", value: e.target.value },
          })
        }
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="flex justify-between">
        <motion.button
          className="btn-secondary"
          onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
        >
          Back
        </motion.button>

        <motion.button
          className="btn-primary"
          onClick={handleNext}
        >
          Next
        </motion.button>
      </div>
    </div>
  );
}
