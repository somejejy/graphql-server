import merge from 'lodash/merge';

import type { YogaInitialContext } from 'graphql-yoga';

import * as city from '@/modules/city';

import type { CityContextType } from '@/modules/city';

export type ContextFactoryReturnType = YogaInitialContext &
    CityContextType;

export const contextFactory = (initialContext: ContextFactoryReturnType) =>
    merge(
        initialContext,
        city.contextFactory(),
    ) as ContextFactoryReturnType;

export type RequestContextType = Awaited<ReturnType<typeof contextFactory>>;
