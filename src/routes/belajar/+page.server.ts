import { listMaterials } from '#lib/server/materials.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({ materials: await listMaterials(locals.user!.id) });
