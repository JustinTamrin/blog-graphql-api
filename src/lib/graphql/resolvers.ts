import { prisma } from '$lib/prisma';

export const resolvers = {
	Query: {
		users: () => prisma.user.findMany(),
		posts: () => prisma.post.findMany()
	},

	User: {
		posts: (parent: any) => {
			return prisma.post.findMany({
				where: {
					authorId: parent.id
				}
			});
		}
	}
};
