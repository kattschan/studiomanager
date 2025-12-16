import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	let showDate = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();
	return {
		serverMessage: 'hello from server load function'
	};
};