import { useContext, useState } from "react";
import { FormContext } from "../../context/FormContext";
import { validateStep } from "../../utils/validateStep";
import { motion } from "framer-motion";

export default function PersonalInfo() {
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
        placeholder="First Name"
        value={state.data.firstName}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "firstName", value: e.target.value },
          })
        }
      />

      <input
        className="input"
        placeholder="Last Name"
        value={state.data.lastName}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "lastName", value: e.target.value },
          })
        }
      />

      <input
        className="input"
        placeholder="Email"
        value={state.data.email}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            payload: { name: "email", value: e.target.value },
          })
        }
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="btn-primary"
        onClick={handleNext}
      >
        Next
      </motion.button>
    </div>
  );
}
