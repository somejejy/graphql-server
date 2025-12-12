import { mergeResolvers, mergeTypeDefs } from '@graphql-tools/merge';

import { buildSubgraphSchema } from '@apollo/subgraph';
import flow from 'lodash/flow';

import type { GraphQLSchema } from 'graphql';

import * as city from './city';

const baseSchema = buildSubgraphSchema([
    {
        typeDefs: mergeTypeDefs(
            [city.typeDefs],
            { useSchemaDefinition: false },
        ),
        resolvers: mergeResolvers([
            city.resolvers,
        ]) as never,
    },
]);

export const schema = flow()(
    baseSchema,
) as GraphQLSchema;
