import { posts, users } from './data';

export const resolvers = {
	Query: {
		users: () => {
			return users;
		},
		posts: (_: any, args: any) => {
			if (args.id) {
				return posts.filter((post) => post.id === args.id);
			}
			return posts;
		}
	},
	User: {
		posts: (user: any, args: any) => {
			if (args.id) {
				return posts.filter((post) => post.authorId === args.id);
			}
			return posts.filter((post) => post.authorId === user.id);
		}
	},
	Post: {
		author: (post: any) => {
			return users.filter((user) => user.id === post.authorId);
		}
	}
};
