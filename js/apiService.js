// Import API configuration

import { API_KEY, API_URL } from "./config.js";

// Fetch all countries from REST API

export async function fetchCountriesData() {

    const allCountries = [];

    const limit = 100;
    let offset = 0;
    let more = true;

    try {

        while (more) {

            const response = await fetch(
                `${API_URL}?limit=${limit}&offset=${offset}`,
                {
                    headers: {
                        Authorization: `Bearer ${API_KEY}`
                    }
                }
            );

            if (!response.ok) {

                throw new Error(`HTTP Error: ${response.status}`);

            }

            const result = await response.json();

            const countries = result.data.objects;

            allCountries.push(...countries);

            more = result.data.meta.more;

            offset += countries.length;

            if (countries.length === 0) {
                break;
            }

        }

        return allCountries;

    } catch (error) {

        console.error("Failed to fetch countries:", error.message);

        throw error;

    }

}