import { useCallback, useSyncExternalStore } from "react";
import CompareContext from "./CompareContext";
import { useToast } from "./ToastContext";

const listeners = new Set();
const STORAGE_KEY = "compare-items";

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) || "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function CompareProvider({ children }) {
  const { showToast } = useToast();

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const compareItems = JSON.parse(raw);

  const addCompare = useCallback(
    (property) => {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (current.some((item) => item.id === property.id)) return;
      if (current.length >= 3) {
        showToast("Можно сравнивать не более 3 объектов", "error");
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, property]));
      emitChange();
    },
    [showToast],
  );

  const removeCompare = useCallback((id) => {
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(current.filter((item) => item.id !== id)),
    );
    emitChange();
  }, []);

  const clearCompare = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    emitChange();
  }, []);

  const isCompared = useCallback(
    (id) => compareItems.some((item) => item.id === id),
    [compareItems],
  );

  const value = {
    compareItems,
    addCompare,
    removeCompare,
    clearCompare,
    isCompared,
  };

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}
