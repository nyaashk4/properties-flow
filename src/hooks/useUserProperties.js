import { useCallback, useSyncExternalStore } from "react";
import { useAuth } from "../context/AuthContext";

const listeners = new Set();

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

function getSnapshot(key) {
  if (!key) return "[]";
  return localStorage.getItem(key) || "[]";
}

function getServerSnapshot() {
  return "[]";
}

export default function useUserProperties() {
  const { user } = useAuth();
  const storageKey = user ? `user-properties:${user.email}` : null;

  const raw = useSyncExternalStore(
    subscribe,
    () => getSnapshot(storageKey),
    getServerSnapshot,
  );

  const properties = JSON.parse(raw);

  const addProperty = useCallback(
    (property) => {
      if (!storageKey) return;
      const current = JSON.parse(localStorage.getItem(storageKey) || "[]");
      localStorage.setItem(storageKey, JSON.stringify([property, ...current]));
      emitChange();
    },
    [storageKey],
  );

  const updateProperty = useCallback(
    (id, updatedProperty) => {
      if (!storageKey) return;
      const current = JSON.parse(localStorage.getItem(storageKey) || "[]");
      const updated = current.map((item) =>
        item.id === id ? { ...item, ...updatedProperty } : item,
      );
      localStorage.setItem(storageKey, JSON.stringify(updated));
      emitChange();
    },
    [storageKey],
  );

  const removeProperty = useCallback(
    (id) => {
      if (!storageKey) return;
      const current = JSON.parse(localStorage.getItem(storageKey) || "[]");
      localStorage.setItem(
        storageKey,
        JSON.stringify(current.filter((item) => item.id !== id)),
      );
      emitChange();
    },
    [storageKey],
  );

  return { properties, addProperty, updateProperty, removeProperty };
}
