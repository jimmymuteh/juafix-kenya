export const COUNTIES = [
  { slug: "nairobi", name: "Nairobi" },
  { slug: "kiambu", name: "Kiambu" },
  { slug: "nakuru", name: "Nakuru" },
  { slug: "mombasa", name: "Mombasa" },
  { slug: "kisumu", name: "Kisumu" },
  { slug: "uasin-gishu", name: "Uasin Gishu" },
  { slug: "nationwide", name: "Nationwide" },
] as const;

export const SERVICES = [
  { id: "installation", label: "Solar Installation" },
  { id: "inverter-repair", label: "Inverter & Battery Repair" },
  { id: "maintenance", label: "Maintenance & Cleaning" },
  { id: "water-heaters", label: "Solar Water Heaters" },
  { id: "pumps", label: "Solar Pumps / Agri-Solar" },
  { id: "commercial", label: "Commercial & Hybrid Systems" },
] as const;

export const EPRA_CLASSES = ["T1", "T2", "T3", "C1", "V1", "V2"] as const;

export const QUOTE_NEEDS = [
  "New Install",
  "Inverter Repair",
  "Battery Replacement",
  "Maintenance",
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];
export type EpraClass = (typeof EPRA_CLASSES)[number];

export function countyBySlug(slug: string) {
  return COUNTIES.find((county) => county.slug === slug);
}

export function serviceLabel(id: string) {
  return SERVICES.find((service) => service.id === id)?.label ?? id;
}

export function countyName(value: string) {
  const match = COUNTIES.find(
    (county) => county.slug === value || county.name.toLowerCase() === value.toLowerCase(),
  );
  return match?.name ?? value;
}
