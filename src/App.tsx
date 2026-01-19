import { FormProvider } from "./context/FormContext";
import MultiStepForm from "./pages/MultiStepForm";

export default function App() {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
}
