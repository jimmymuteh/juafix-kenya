import type { Provider } from "./types";

export function servesCounty(provider: Provider, countyName: string) {
  if (countyName === "Nationwide") {
    return provider.countiesServed.includes("Nationwide") || provider.county === "Nationwide";
  }
  return (
    provider.county === countyName ||
    provider.countiesServed.includes(countyName) ||
    provider.countiesServed.includes("Nationwide")
  );
}

export function filterProviders(
  providers: Provider[],
  filters: { q?: string; county?: string; service?: string; epra?: string; allCounties?: boolean },
) {
  const q = filters.q?.trim().toLowerCase() ?? "";
  return providers.filter((provider) => {
    if (!filters.allCounties && filters.county && !servesCounty(provider, filters.county)) return false;
    if (filters.service && !provider.services.includes(filters.service)) return false;
    if (filters.epra && !(provider.epraVerified && provider.epraClasses.includes(filters.epra))) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      provider.name,
      provider.town,
      provider.county,
      provider.address,
      provider.summary,
      ...provider.aliases,
      ...provider.countiesServed,
      ...provider.specialties,
      ...provider.services,
      ...provider.epraClasses,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
