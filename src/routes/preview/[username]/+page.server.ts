import type { PageServerLoad } from './$types';
import { getProfile } from '$lib/server/github';

export const load: PageServerLoad = async ({ params }) => {
	const result = await getProfile(params.username);
	return { username: params.username, result };
};
