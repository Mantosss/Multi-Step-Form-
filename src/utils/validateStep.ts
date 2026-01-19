import type { FormData } from "../types/formTypes";

export const validateStep = (step: number, data: FormData): string | null => {
  if (step === 1) {
    if (!data.firstName || !data.lastName || !data.email) {
      return "Please fill all personal information fields";
    }
  }

  if (step === 2) {
    if (!data.city || !data.state || !data.zip) {
      return "Please fill all address fields";
    }
  }

  return null;
};
