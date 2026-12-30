import { readFile } from "node:fs/promises";
import { sql } from "./db";
import type { Provider } from "./types";

type SeedFile = {
  providers: Array<{
    id: string;
    slug: string;
    name: string;
    aliases?: string[];
    county: string;
    town: string;
    address?: string;
    countiesServed: string[];
    phone?: string;
    whatsapp?: string;
    website?: string;
    epraVerified: boolean;
    epraClasses: string[];
    epraNumbers: string[];
    services: string[];
    specialties: string[];
    summary: string;
    featured?: boolean;
    source?: string;
  }>;
};

type ProviderRow = {
  id: string;
  slug: string;
  name: string;
  aliases: string[] | null;
  county: string;
  town: string;
  address: string;
  counties_served: string[] | null;
  phone: string | null;
  whatsapp: string | null;
  website: string;
  epra_verified: boolean;
  epra_classes: string[] | null;
  epra_numbers: string[] | null;
  services: string[] | null;
  specialties: string[] | null;
  summary: string;
  featured: boolean;
  source: string;
};

const seedState = globalThis as unknown as { providerSeed?: Promise<void> };

function asList(value: string[] | null | undefined): string[] {
  return Array.isArray(value) ? value : [];
}

function mapRow(row: ProviderRow): Provider {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    aliases: asList(row.aliases),
    county: row.county,
    town: row.town,
    address: row.address,
    countiesServed: asList(row.counties_served),
    phone: row.phone,
    whatsapp: row.whatsapp,
    website: row.website,
    epraVerified: row.epra_verified,
    epraClasses: asList(row.epra_classes),
    epraNumbers: asList(row.epra_numbers),
    services: asList(row.services),
    specialties: asList(row.specialties),
    summary: row.summary,
    featured: row.featured,
    source: row.source,
  };
}

async function seedProviders() {
  const raw = await readFile("data/providers.json", "utf8");
  const seed = JSON.parse(raw) as SeedFile;
  for (const provider of seed.providers) {
    await sql(
      `insert into providers (
        id, slug, name, aliases, county, town, address, counties_served, phone, whatsapp, website,
        epra_verified, epra_classes, epra_numbers, services, specialties, summary, featured, source, status
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,'published'
      )
      on conflict (id) do nothing`,
      [
        provider.id,
        provider.slug,
        provider.name,
        provider.aliases ?? [],
        provider.county,
        provider.town,
        provider.address ?? "",
        provider.countiesServed,
        provider.phone ?? null,
        provider.whatsapp ?? provider.phone ?? null,
        provider.website ?? "",
        provider.epraVerified,
        provider.epraClasses,
        provider.epraNumbers,
        provider.services,
        provider.specialties,
        provider.summary,
        Boolean(provider.featured),
        provider.source ?? "",
      ],
    );
  }
}

export async function ensureSeeded() {
  seedState.providerSeed ??= seedProviders().catch((error: unknown) => {
    seedState.providerSeed = undefined;
    throw error;
  });
  await seedState.providerSeed;
}

export async function listProviders(): Promise<Provider[]> {
  await ensureSeeded();
  const rows = await sql<ProviderRow>(
    `select * from providers where status = 'published'
     order by featured desc, epra_verified desc, name asc`,
  );
  return rows.map(mapRow);
}

export async function getProvider(slug: string): Promise<Provider | null> {
  await ensureSeeded();
  const rows = await sql<ProviderRow>(
    `select * from providers where slug = $1 and status = 'published' limit 1`,
    [slug],
  );
  return rows[0] ? mapRow(rows[0]) : null;
}
