import {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { useSearchParams } from "react-router-dom";

const FilterContext = createContext();

function readSavedFilters() {
  try {
    const savedFilters = JSON.parse(localStorage.getItem("filters"));

    if (
      !savedFilters ||
      typeof savedFilters !== "object" ||
      Array.isArray(savedFilters)
    ) {
      return null;
    }

    const allowedSortValues = [
      "default",
      "LowToHighProp",
      "HighToLowProp",
      "LowToHighArea",
      "HighToLowArea",
      "NearestMetro",
    ];

    const allowedMetroValues = ["all", "5", "10", "15", "20"];

    const city =
      typeof savedFilters.city === "string" ? savedFilters.city : "all";

    const rooms =
      savedFilters.rooms === "all" ||
      (typeof savedFilters.rooms === "string" &&
        /^[1-9]\d*$/.test(savedFilters.rooms))
        ? savedFilters.rooms
        : "all";

    const sort = allowedSortValues.includes(savedFilters.sort)
      ? savedFilters.sort
      : "default";

    const maxPrice =
      typeof savedFilters.maxPrice === "string" &&
      savedFilters.maxPrice.trim() !== "" &&
      Number.isFinite(Number(savedFilters.maxPrice)) &&
      Number(savedFilters.maxPrice) > 0
        ? savedFilters.maxPrice
        : "";

    const minPrice =
      typeof savedFilters.minPrice === "string" &&
      savedFilters.minPrice.trim() !== "" &&
      Number.isFinite(Number(savedFilters.minPrice)) &&
      Number(savedFilters.minPrice) > 0
        ? savedFilters.minPrice
        : "";

    const minArea =
      typeof savedFilters.minArea === "string" &&
      savedFilters.minArea.trim() !== "" &&
      Number.isFinite(Number(savedFilters.minArea)) &&
      Number(savedFilters.minArea) > 0
        ? savedFilters.minArea
        : "";

    const maxArea =
      typeof savedFilters.maxArea === "string" &&
      savedFilters.maxArea.trim() !== "" &&
      Number.isFinite(Number(savedFilters.maxArea)) &&
      Number(savedFilters.maxArea) > 0
        ? savedFilters.maxArea
        : "";

    const maxMetroMinutes = allowedMetroValues.includes(
      savedFilters.maxMetroMinutes,
    )
      ? savedFilters.maxMetroMinutes
      : "all";

    return {
      city,
      rooms,
      sort,
      maxPrice,
      minPrice,
      minArea,
      maxArea,
      maxMetroMinutes,
    };
  } catch {
    return null;
  }
}

export function FilterProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedFilters] = useState(readSavedFilters);

  const city = searchParams.get("city") || savedFilters?.city || "all";
  const rooms = searchParams.get("rooms") || savedFilters?.rooms || "all";
  const sort = searchParams.get("sort") || savedFilters?.sort || "default";
  const maxPrice = searchParams.get("maxPrice") || savedFilters?.maxPrice || "";
  const minPrice = searchParams.get("minPrice") || savedFilters?.minPrice || "";
  const minArea = searchParams.get("minArea") || savedFilters?.minArea || "";
  const maxArea = searchParams.get("maxArea") || savedFilters?.maxArea || "";
  const maxMetroMinutes =
    searchParams.get("maxMetroMinutes") ||
    savedFilters?.maxMetroMinutes ||
    "all";

  const setFilter = useCallback(
    (key, value, defaultValue) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === defaultValue || value === "") {
            next.delete(key);
          } else {
            next.set(key, value);
          }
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
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  useEffect(() => {
    localStorage.setItem(
      "filters",
      JSON.stringify({
        city,
        rooms,
        sort,
        maxPrice,
        minPrice,
        minArea,
        maxArea,
        maxMetroMinutes,
      }),
    );
  }, [
    city,
    rooms,
    sort,
    maxPrice,
    minPrice,
    minArea,
    maxArea,
    maxMetroMinutes,
  ]);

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
