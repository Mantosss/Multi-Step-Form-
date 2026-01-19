const KEY = "multi_step_form";

export const saveToStorage = (state: any) => {
  localStorage.setItem(KEY, JSON.stringify(state));
};

export const loadFromStorage = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
};
