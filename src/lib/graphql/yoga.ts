import { createSchema, createYoga } from 'graphql-yoga';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

export const yoga = createYoga({
	schema: createSchema({
		typeDefs,
		resolvers
	}),
	graphqlEndpoint: '/api/graphql',
	fetchAPI: { Response }
});
