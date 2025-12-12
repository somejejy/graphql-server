import type { ServerResponse } from 'http';

import type { FastifyReply, FastifyRequest } from 'fastify';
import Fastify from 'fastify';
import { createYoga } from 'graphql-yoga';

import { schema } from './modules';
import { contextFactory } from './context';

const isProduction = process.env.CL_ENV === 'production';

export const startServer = async () => {
    const port = 8181;
    const app = Fastify();

    const server = createYoga<{
        req: FastifyRequest;
        reply: FastifyReply;
        rawResponse: ServerResponse;
    }>({
        schema,
        context: contextFactory,
        maskedErrors: isProduction,
        graphiql: !isProduction,
    });

    app.route({
        url: '/graphql',
        method: ['GET', 'POST', 'OPTIONS'],
        handler: async (req, reply) => {
            const response = await server.handleNodeRequestAndResponse(
                req,
                reply,
                {
                    req,
                    reply,
                    rawResponse: reply.raw,
                },
            );

            response.headers.forEach((value, key) => {
                void reply.header(key, value);
            });

            void reply.status(response.status);
            void reply.send(response.body);

            return reply;
        },
    });

    const url = await app.listen({
        port,
        host: '0.0.0.0',
    });

    console.log(`Ready on ${url}`);
};
