import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma';

const adapter = new PrismaPg({
	connectionString: process.env.DATABASE_URL!
});

export const prisma = new PrismaClient({ adapter });

async function main() {
	const user1 = await prisma.user.create({
		data: {
			name: 'Justin',
			email: 'justin@test.com',
			posts: {
				create: [
					{ title: 'My first post', content: 'Hello Prisma + GraphQL' },
					{ title: 'Learning GraphQL', content: 'It is actually fun' }
				]
			}
		}
	});

	const user2 = await prisma.user.create({
		data: {
			name: 'Alice',
			email: 'alice@test.com',
			posts: {
				create: [{ title: 'Hello world', content: 'This is Alice' }]
			}
		}
	});

	console.log({ user1, user2 });
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect();
		process.exit(1);
	});
