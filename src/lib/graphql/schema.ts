export const typeDefs = /* GraphQL */ `
	type User {
		id: ID!
		name: String!
		email: String!
		posts(id: ID): [Post!]!
	}

	type Post {
		id: ID!
		title: String!
		content: String!
		author: [User!]!
	}

	type Query {
		users: [User!]!
		posts(id: ID): [Post!]!
	}
`;
