import type {
    Resolvers,
} from '@/types/graphql.gen';


export const resolvers: Resolvers = {
    Query: {
        async cities(_, __, ctx) {
            try {
                const cities = await ctx.api.cities.getCities();

                return {
                    __typename: "CitiesPayload",
                    cities: cities.map((city) => ({
                        __typename: "City",
                        ...city,
                    })),
                };
            } catch (err) {
                return {
                    __typename: "InternalError",
                    message: "Произошла внутреняя ошибка на стороне сервера"
                };
            }
        },
    },
};
