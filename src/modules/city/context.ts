import { getCities } from './api/cities/getCities';

export const contextFactory = () => ({
    api: {
        cities: {
            getCities,
        },
    },
});

export type CityContextType = ReturnType<typeof contextFactory>;
