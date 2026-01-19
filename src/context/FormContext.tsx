import { createContext, useReducer, useEffect } from "react";
import type { ReactNode } from "react";
import type { FormState, Action } from "../types/formTypes";
import { formReducer, initialState } from "../reducer/formReducer";
import { loadFromStorage } from "../utils/storage";

type ContextType = {
  state: FormState;
  dispatch: React.Dispatch<Action>;
};

export const FormContext = createContext<ContextType>({} as ContextType);

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      dispatch({ type: "LOAD_FROM_STORAGE", payload: saved });
    }
  }, []);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};
