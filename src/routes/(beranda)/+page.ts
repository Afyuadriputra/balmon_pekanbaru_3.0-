import type { PageLoad } from './$types';

import { hero, homeMeta, quickAccess } from './data/01-intro';
import { role } from './data/02-role';
import { services } from './data/03-services';
import { coverage } from './data/04-coverage';
import { performance } from './data/05-performance';
import { updates } from './data/06-updates';
import { connect } from './data/07-connect';

export const prerender = true;

export const load: PageLoad = () => {
	return {
		meta: homeMeta,
		intro: {
			hero,
			quickAccess
		},
		role,
		services,
		coverage,
		performance,
		updates,
		connect
	};
};
