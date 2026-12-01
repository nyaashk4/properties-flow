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

export default function useMyListings() {
  const { user } = useAuth();
  const storageKey = user ? `my-listings:${user.email}` : null;

  const raw = useSyncExternalStore(
    subscribe,
    () => getSnapshot(storageKey),
    getServerSnapshot,
  );

  const listings = JSON.parse(raw);

  const addListing = useCallback(
    (property) => {
      if (!storageKey) return;
      const current = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (current.some((item) => item.id === property.id)) return;
      localStorage.setItem(storageKey, JSON.stringify([...current, property]));
      emitChange();
    },
    [storageKey],
  );

  const removeListing = useCallback(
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

  const isMine = useCallback(
    (id) => listings.some((item) => item.id === id),
    [listings],
  );

  return { listings, addListing, removeListing, isMine };
}
