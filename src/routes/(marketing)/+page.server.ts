import { latest } from "$lib/releases";
import type { PageServerLoad } from "./$types";

// Server load, so the release list stays out of the homepage bundle.
export const load: PageServerLoad = () => ({ version: latest.version });
