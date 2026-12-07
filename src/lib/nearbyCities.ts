import { locationData } from "@/data/locationData";

// Nearest town pages by straight-line distance (all 106 town pages have coordinates in locationData).
// Used for "near {city}" links so every city, including London, Woodstock and small towns, gets links
// from its neighbours, not only from the fixed list of 30 main cities (owner request 2026-12-07).

export type NearCity = { citySlug: string; city: string; km: number };

const toRad = (d: number) => (d * Math.PI) / 180;
function km(aLat: number, aLon: number, bLat: number, bLon: number) {
  const h = Math.sin(toRad(bLat - aLat) / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(toRad(bLon - aLon) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** The `limit` closest other town pages to a city slug (without the "home-inspection-" prefix). */
export function nearestCities(citySlug: string, limit = 8): NearCity[] {
  const here = locationData.find((l) => l.slug === `home-inspection-${citySlug}`);
  if (!here || here.latitude == null || here.longitude == null) return [];
  return locationData
    .filter((l) => l.slug !== here.slug && l.latitude != null && l.longitude != null)
    .map((l) => ({ citySlug: l.slug.replace(/^home-inspection-/, ""), city: l.city, km: km(here.latitude!, here.longitude!, l.latitude!, l.longitude!) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}
