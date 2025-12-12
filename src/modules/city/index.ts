import { resolve } from 'path';

import { loadFilesSync } from '@graphql-tools/load-files';

export const typeDefs = loadFilesSync(resolve(__dirname, 'typeDefs.graphql'));
export { resolvers } from './resolvers';
export { contextFactory } from './context';

export type { CityContextType } from './context';
