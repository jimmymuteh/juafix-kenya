import { connection } from "next/server";
import { Directory } from "@/components/Directory";
import { listProviders } from "@/lib/providers";

export async function DirectoryLoader({
  county = "",
  service = "",
  query = "",
  epra = "",
}: {
  county?: string;
  service?: string;
  query?: string;
  epra?: string;
}) {
  await connection();
  const providers = await listProviders();
  return (
    <Directory
      providers={providers}
      initialCounty={county}
      initialService={service}
      initialQuery={query}
      initialEpra={epra}
    />
  );
}
