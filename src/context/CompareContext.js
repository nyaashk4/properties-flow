import { createContext, useContext } from "react";

const CompareContext = createContext(null);

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}

export default CompareContext;
