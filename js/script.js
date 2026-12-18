// IMPORT MODULES

import { fetchCountriesData } from "./apiService.js";
import "./theme.js";

// DOM ELEMENTS

const countriesContainer =
    document.getElementById("countries-container");

const statusMessage =
    document.getElementById("status-message");

const searchInput = document.getElementById("search-input");

const regionFilter = document.getElementById("region-filter");

// Store all countries
let countries = []

// INITIALIZE APPLICATION

async function initializeApp() {

    try {

        statusMessage.textContent = "Loading countries...";

        // Disable search and filter while loading
        searchInput.disabled = true;
        regionFilter.disabled = true;

        countries = await fetchCountriesData();

        // Countries with flags

        const countriesWithFlags = countries.filter(country =>
            country.flag?.url_svg || country.flag?.url_png
        );

        // Countries without flags

        const countriesWithoutFlags = countries.filter(country =>
            !country.flag?.url_svg && !country.flag?.url_png
        );

        // Combine both arrays

        countries = [
            ...countriesWithFlags,
            ...countriesWithoutFlags
        ];

        console.log("Total Countries:", countries.length);

        // Enable search and filter after successful loading
        searchInput.disabled = false;
        regionFilter.disabled = false;

        filterCountries();

    } catch (error) {

        statusMessage.textContent =
            "Unable to load countries. Please try again later.";

        console.error(error.message);

    }

}

// Helper function to create country information

function createInfo(label, value) {

    const paragraph = document.createElement("p");

    paragraph.classList.add("mb-1");

    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;

    paragraph.append(strong, value);

    return paragraph;

}

// Search and filter countries

function filterCountries() {

    //console.log([...new Set(countries.map(country => country.region))]);

    const searchTerm = searchInput.value.trim().toLowerCase();

    const selectedRegion = regionFilter.value;

    //console.log("Selected Region:", selectedRegion);

    const filteredCountries = countries.filter(country => {

        const matchesSearch = (country.names?.common || "")
            .toLowerCase()
            .includes(searchTerm);

        const matchesRegion =
            selectedRegion === "" ||
            (country.region || "").toLowerCase() ===
            selectedRegion.toLowerCase();

        return matchesSearch && matchesRegion;

    });

    //console.log("Filtered Countries Count", filteredCountries.length)

    displayCountries(filteredCountries);

}

// DISPLAY COUNTRY CARDS

function displayCountries(countriesList) {

    // Clear previously displayed countries

    countriesContainer.innerHTML = "";


    // Handle empty results

    if (countriesList.length === 0) {

        statusMessage.textContent = "No countries found.";

        return;

    }

    statusMessage.textContent = "";

    // Create a card for every country

    countriesList.forEach(country => {

        // Bootstrap column

        const column = document.createElement("div");

        column.classList.add("col");


        // Country card

        const card = document.createElement("a");

        card.className =
            "card country-card h-100 border-0 shadow-sm text-decoration-none";

        card.href =
            `country.html?code=${encodeURIComponent(country.codes.alpha_2)}`;


        // Country flag


        const flag = document.createElement("img");

        flag.className = "card-img-top country-flag";

        const flagUrl = country.flag?.url_svg ||
            country.flag?.url_png;

        flag.alt = flagUrl
            ? `Flag of ${country.names.common}`
            : "Flag not available";

        flag.loading = "lazy";

        // Handle broken image URLs

        flag.addEventListener("error", () => {

            flag.src = "./images/no-flag.jpg";
            flag.alt = "Flag not available";

        }, { once: true });

        flag.src = flagUrl || "./images/no-flag.jpg";

        // Card body

        const cardBody = document.createElement("div");

        cardBody.className = "card-body p-4";


        // Country name

        const title = document.createElement("h2");

        title.className = "card-title mb-3";

        title.textContent = country.names.common;


        // Country population

        const population = createInfo(
            "Population",
            country.population?.toLocaleString() ?? "N/A"
        );


        // Country region

        const region = createInfo(
            "Region",
            country.region || "N/A"
        );


        // Country capitals

        const capitals = (country.capitals || [])
            .map(capital => capital?.name)
            .filter(Boolean)
            .join(", ");


        const capital = createInfo(
            "Capital",
            capitals || "N/A"
        );


        // Append information to card body

        cardBody.append(
            title,
            population,
            region,
            capital
        );


        // Append elements

        card.append(flag, cardBody);

        column.appendChild(card);

        countriesContainer.appendChild(column);

    });
}

// Search countries while typing

searchInput.addEventListener("input", filterCountries);


// Filter countries when region changes

regionFilter.addEventListener("change", filterCountries);


// Initialize application

initializeApp();
