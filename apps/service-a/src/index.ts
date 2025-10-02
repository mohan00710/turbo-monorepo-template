import Fastify from 'fastify';
import type { User, ApiResponse } from '@my-monorepo/shared-types';

const fastify = Fastify({
  logger: true,
});

fastify.get<{ Reply: ApiResponse<User> }>('/health', async (request, reply) => {
  return {
    success: true,
    data: {
      id: '1',
      email: 'test@example.com',
      name: 'Service A',
      createdAt: new Date(),
    },
  };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
    console.log('Service A running on port 3001');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
