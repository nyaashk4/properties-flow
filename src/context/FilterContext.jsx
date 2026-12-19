import { createContext, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

const FilterContext = createContext();

export function FilterProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const city = searchParams.get("city") || "all";
  const rooms = searchParams.get("rooms") || "all";
  const sort = searchParams.get("sort") || "default";
  const maxPrice = searchParams.get("maxPrice") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const minArea = searchParams.get("minArea") || "";
  const maxArea = searchParams.get("maxArea") || "";
  const maxMetroMinutes = searchParams.get("maxMetroMinutes") || "all";

  const setFilter = useCallback(
    (key, value, defaultValue) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === defaultValue || value === "") next.delete(key);
          else next.set(key, value);
          next.delete("page");
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const setCity = useCallback(
    (val) => setFilter("city", val, "all"),
    [setFilter],
  );
  const setRooms = useCallback(
    (val) => setFilter("rooms", val, "all"),
    [setFilter],
  );
  const setSort = useCallback(
    (val) => setFilter("sort", val, "default"),
    [setFilter],
  );
  const setMaxPrice = useCallback(
    (val) => setFilter("maxPrice", val, ""),
    [setFilter],
  );
  const setMinPrice = useCallback(
    (val) => setFilter("minPrice", val, ""),
    [setFilter],
  );
  const setMinArea = useCallback(
    (val) => setFilter("minArea", val, ""),
    [setFilter],
  );
  const setMaxArea = useCallback(
    (val) => setFilter("maxArea", val, ""),
    [setFilter],
  );
  const setMaxMetroMinutes = useCallback(
    (val) => setFilter("maxMetroMinutes", val, "all"),
    [setFilter],
  );

  const resetFilters = useCallback(() => {
    localStorage.removeItem("filters");
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams();
        const q = prev.get("q");
        if (q) next.set("q", q);
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  const value = useMemo(
    () => ({
      city,
      setCity,
      rooms,
      setRooms,
      sort,
      setSort,
      maxPrice,
      setMaxPrice,
      minPrice,
      setMinPrice,
      minArea,
      setMinArea,
      maxArea,
      setMaxArea,
      maxMetroMinutes,
      setMaxMetroMinutes,
      resetFilters,
    }),
    [
      city,
      rooms,
      sort,
      maxPrice,
      minPrice,
      minArea,
      maxArea,
      maxMetroMinutes,
      setCity,
      setRooms,
      setSort,
      setMaxPrice,
      setMinPrice,
      setMinArea,
      setMaxArea,
      setMaxMetroMinutes,
      resetFilters,
    ],
  );

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export default FilterContext;
