// Import API configuration

import { API_KEY, API_URL } from "./config.js";


// Cache configuration

const CACHE_KEY = "countriesData";

const CACHE_DURATION = 60 * 60 * 1000;


// Fetch all countries from REST API

export async function fetchCountriesData() {

    // Check whether cached data is available

    try {

        const cachedData = sessionStorage.getItem(CACHE_KEY);

        if (cachedData) {

            const cache = JSON.parse(cachedData);

            const cacheAge = Date.now() - cache.timestamp;

            // Check whether cache is still valid

            if (cacheAge < CACHE_DURATION &&
                Array.isArray(cache.countries)) {

                console.log("Loading countries from cache");

                return cache.countries;

            }

        }

    } catch (error) {

        console.warn("Unable to read cached data:", error.message);

    }


    // Fetch from API if cache is unavailable or expired

    console.log("Loading countries from live API");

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

            // Convert JSON response into JavaScript object

            const result = await response.json();

            const countries = result.data?.objects;

            // Validate the API response

            if (!Array.isArray(countries)) {

                throw new Error("Invalid country data received from API.");

            }

            allCountries.push(...countries);

            if (typeof result.data.meta?.more !== "boolean") {

                throw new Error("Invalid pagination information.");

            }

            more = result.data.meta.more;

            offset += countries.length;

            if (countries.length === 0) {
                break;
            }

        }


        // Store country information in sessionStorage

        try {

            sessionStorage.setItem(
                CACHE_KEY,
                JSON.stringify({
                    countries: allCountries,
                    timestamp: Date.now()
                })
            );

            console.log("Country data cached successfully");

        } catch (error) {

            console.warn("Unable to cache country data:", error.message);

        }


        // Return all countries

        return allCountries;

    } catch (error) {

        console.error("Failed to fetch countries:", error.message);

        throw error;

    }

}