const SEARCH_ALIASES = {
  питер: "санкт-петербург",
  спб: "санкт-петербург",
  петербург: "санкт-петербург",
  петер: "санкт-петербург",
  мск: "москва",
  екб: "екатеринбург",
  нн: "нижний новгород",
  нижний: "нижний новгород",
  кгд: "калининград",
  сочи: "сочи",
  казань: "казань",
};

export function normalizeSearchQuery(query) {
  const normalized = query.trim().toLowerCase();
  return SEARCH_ALIASES[normalized] || normalized;
}

export default SEARCH_ALIASES;
