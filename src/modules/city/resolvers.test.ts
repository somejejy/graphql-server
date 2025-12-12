import { resolvers } from './resolvers';

import type { GraphQLResolveInfo } from 'graphql';

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
    parent: TParent,
    args: TArgs,
    context: TContext,
    info: GraphQLResolveInfo,
) => Promise<TResult> | TResult;

export type Resolver<
    TResult,
    TParent,
    TContext,
    TArgs,
> = ResolverFn<TResult, TParent, TContext, TArgs>;

export function executeResolver<R, P, C, A>(
    resolver: Resolver<R, P, C, A> | undefined,
    parent: Partial<P>,
    args: A | null,
    context: unknown,
): ReturnType<Resolver<R, P, C, A>> {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return resolver!(parent as P, args!, context as C, {} as GraphQLResolveInfo);
}

const mockContext = {
    api: {
        cities: {
            getCities: jest.fn(),
        },
    },
};

describe('loyaltyV2 resolver tests', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should return cities', async () => {
        mockContext.api.cities.getCities.mockResolvedValue([
            { id: 1, name: "Москва" },
            { id: 2, name: "Санкт-Питербург" },
            { id: 3, name: "Владивосток" },
        ]);

        const result = await executeResolver(
            resolvers.Query?.cities,
            {},
            {},
            mockContext,
        );

        expect(result?.__typename).toEqual('CitiesPayload');
    });

    test('should reuturn internal error', async () => {
        mockContext.api.cities.getCities.mockRejectedValue(
            new Error('Internal Error'),
        );

        const result = await executeResolver(
            resolvers.Query?.cities,
            {},
            {},
            mockContext,
        );
        console.log(result);

        expect(result?.__typename).toEqual('InternalError');
    });
});
