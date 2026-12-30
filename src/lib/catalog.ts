export const COUNTIES = [
  { slug: "baringo", name: "Baringo" },
  { slug: "bomet", name: "Bomet" },
  { slug: "bungoma", name: "Bungoma" },
  { slug: "busia", name: "Busia" },
  { slug: "elgeyo-marakwet", name: "Elgeyo-Marakwet" },
  { slug: "embu", name: "Embu" },
  { slug: "garissa", name: "Garissa" },
  { slug: "homa-bay", name: "Homa Bay" },
  { slug: "isiolo", name: "Isiolo" },
  { slug: "kajiado", name: "Kajiado" },
  { slug: "kakamega", name: "Kakamega" },
  { slug: "kericho", name: "Kericho" },
  { slug: "kiambu", name: "Kiambu" },
  { slug: "kilifi", name: "Kilifi" },
  { slug: "kirinyaga", name: "Kirinyaga" },
  { slug: "kisii", name: "Kisii" },
  { slug: "kisumu", name: "Kisumu" },
  { slug: "kitui", name: "Kitui" },
  { slug: "kwale", name: "Kwale" },
  { slug: "laikipia", name: "Laikipia" },
  { slug: "lamu", name: "Lamu" },
  { slug: "machakos", name: "Machakos" },
  { slug: "makueni", name: "Makueni" },
  { slug: "mandera", name: "Mandera" },
  { slug: "marsabit", name: "Marsabit" },
  { slug: "meru", name: "Meru" },
  { slug: "migori", name: "Migori" },
  { slug: "mombasa", name: "Mombasa" },
  { slug: "muranga", name: "Murang'a" },
  { slug: "nairobi", name: "Nairobi" },
  { slug: "nakuru", name: "Nakuru" },
  { slug: "nandi", name: "Nandi" },
  { slug: "narok", name: "Narok" },
  { slug: "nyamira", name: "Nyamira" },
  { slug: "nyandarua", name: "Nyandarua" },
  { slug: "nyeri", name: "Nyeri" },
  { slug: "samburu", name: "Samburu" },
  { slug: "siaya", name: "Siaya" },
  { slug: "taita-taveta", name: "Taita-Taveta" },
  { slug: "tana-river", name: "Tana River" },
  { slug: "tharaka-nithi", name: "Tharaka-Nithi" },
  { slug: "trans-nzoia", name: "Trans Nzoia" },
  { slug: "turkana", name: "Turkana" },
  { slug: "uasin-gishu", name: "Uasin Gishu" },
  { slug: "vihiga", name: "Vihiga" },
  { slug: "wajir", name: "Wajir" },
  { slug: "west-pokot", name: "West Pokot" },
  { slug: "nationwide", name: "Nationwide" },
] as const;

export const POPULAR_COUNTIES = [
  "nairobi",
  "kiambu",
  "nakuru",
  "mombasa",
  "kisumu",
  "uasin-gishu",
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

export function countyLabel(name: string) {
  return name === "Uasin Gishu" ? "Eldoret / Uasin Gishu" : name;
}
