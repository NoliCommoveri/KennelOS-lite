// registryNames.js — the move of dogs already on file onto what the registry list knows
// (registryCountries): a registry's code becomes its name ("KSS" → "Kinoloski Savez Republike
// Srbije"), and a pedigree-only dog with no country of origin gets its foreign registry's. The
// pedigree import fills in both itself, so this saves importing the pedigrees again. Once per
// device for each version of the list (settings REGISTRY_FILL: raise it when codes are added):
// every dog, archived and pedigree-only ones too, its main registry and its additional ones. A
// registry not on the list stays as it is, a number is never touched, so a code printed in one
// stays there, and a country already there is kept. A dog from home stays blank, as on an
// import, and so does a dog of the breeder's own. Through dogRepo, so sync, the backup reminder
// and the website strip see it. Not over the tour's sample data. Loaded by app.js while it's due.
import { dogRepo } from './dogRepo.js';
import { registryName, countryOfRegistry, homeCountry, DEFAULT_HOME_COUNTRY } from './registryCountries.js';
import { hasSampleData, getRegistryNamesFilled, markRegistryNamesFilled } from './settings.js';

const text = (v) => String(v ?? '').trim();

/** What a dog's registries and country change to, or null when they stay. Pure. */
export function registryNameChanges(dog, home = DEFAULT_HOME_COUNTRY) {
  const changes = {};
  const named = registryName(dog?.registry, dog?.registration_number);
  if (named && named !== text(dog.registry)) changes.registry = named;
  const more = Array.isArray(dog?.additional_registrations) ? dog.additional_registrations : [];
  const moved = more.map((r) => (r ? { ...r, registry: registryName(r.registry, r.registration_number) } : r));
  if (moved.some((r, i) => r && r.registry !== text(more[i].registry))) changes.additional_registrations = moved;
  if (dog?.pedigree_only && !text(dog.country_of_origin) && !text(dog.import_country)) {
    const abroad = [dog, ...more].map((r) => countryOfRegistry(r?.registry, r?.registration_number)).find((c) => c && c !== home);
    if (abroad) changes.country_of_origin = abroad;
  }
  return Object.keys(changes).length ? changes : null;
}

/** → how many dogs changed. With no dogs yet it isn't done: a backup restored later brings them. */
export async function fillRegistryNames() {
  if (getRegistryNamesFilled() || hasSampleData()) return 0;
  let n = 0;
  const dogs = await dogRepo.getAll({ includeArchived: true, includePedigreeOnly: true });
  if (!dogs.length) return 0;
  const home = homeCountry(dogs);
  for (const dog of dogs) {
    const changes = registryNameChanges(dog, home);
    if (!changes) continue;
    // An old record that can't be saved (no breed, say) stays as it is, and the rest go on.
    try { await dogRepo.update(dog.id, changes); n++; } catch { /* left as it was */ }
  }
  markRegistryNamesFilled();
  return n;
}
