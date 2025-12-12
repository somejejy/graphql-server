export type City = {
    id: number;
    name: string;
};

export const MOCK_CITIES: City[] = [
    { id: 1, name: "Москва" },
    { id: 2, name: "Санкт-Питербург" },
    { id: 3, name: "Владивосток" },
];

export async function getCities(): Promise<City[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_CITIES), 3000);
    });
}
