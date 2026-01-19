import type { FormState, Action } from "../types/formTypes";
import { saveToStorage } from "../utils/storage";

export const initialState: FormState = {
  step: 1,
  data: {
    firstName: "",
    lastName: "",
    email: "",
    city: "",
    state: "",
    zip: "",
  },
};

export const formReducer = (
  state: FormState,
  action: Action
): FormState => {
  let updatedState = state;

  switch (action.type) {
    case "NEXT_STEP":
      updatedState = { ...state, step: state.step + 1 };
      break;

    case "PREVIOUS_STEP":
      updatedState = { ...state, step: state.step - 1 };
      break;

    case "UPDATE_FIELD":
      updatedState = {
        ...state,
        data: {
          ...state.data,
          [action.payload.name]: action.payload.value,
        },
      };
      break;

    case "LOAD_FROM_STORAGE":
      updatedState = action.payload;
      break;

    case "RESET_FORM":
      updatedState = initialState;
      localStorage.removeItem("wizard-form");
      return updatedState;
  }

  saveToStorage(updatedState);
  return updatedState;
};
