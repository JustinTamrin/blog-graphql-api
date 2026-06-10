export const typeDefs = /* GraphQL */ `
	type User {
		id: Int!
		name: String!
		email: String!
		posts: [Post!]!
	}

	type Post {
		id: Int!
		title: String!
		content: String
		authorId: Int!
	}

	type Query {
		users: [User!]!
		posts: [Post!]!
	}
`;
