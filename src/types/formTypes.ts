export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  state: string;
  zip: string;
};

export type FormState = {
  step: number;
  data: FormData;
};

export type Action =
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | { type: "UPDATE_FIELD"; payload: { name: string; value: string } }
  | { type: "LOAD_FROM_STORAGE"; payload: FormState }
  | { type: "RESET_FORM" };
