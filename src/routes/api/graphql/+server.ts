import { yoga } from '$lib/graphql/yoga';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = ({ request }) => yoga.fetch(request);
export const POST: RequestHandler = ({ request }) => yoga.fetch(request);
