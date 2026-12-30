import type { MetadataRoute } from "next";
import { COUNTIES } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/inverter-repair",
    "/quotes",
    "/list-your-business",
    "/epra",
    "/advertise",
    "/counties",
    ...COUNTIES.map((county) => `/county/${county.slug}`),
  ];
  return paths.map((path) => ({
    url: path || "/",
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
