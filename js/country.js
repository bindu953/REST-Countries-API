// IMPORT MODULES

import { fetchCountriesData } from "./apiService.js";
import "./theme.js";

// DOM ELEMENTS

const countryDetails = document.getElementById("country-details");
const countryFlag = document.getElementById("country-flag");
const countryName = document.getElementById("country-name");
const countryInfo = document.getElementById("country-info");
const additionalInfo = document.getElementById("additional-info");
const borderContainer = document.getElementById("border-countries");
const statusMessage = document.getElementById("status-message");


// Store all countries

let countries = [];


// INITIALIZE COUNTRY DETAILS PAGE

async function initializeCountryPage() {

    try {

        statusMessage.textContent = "Loading country details...";

        // Retrieve country code from URL

        const params = new URLSearchParams(window.location.search);

        const code = params.get("code");

        if (!code) {
            throw new Error("Country code is missing.");
        }

        // Fetch all countries from live API

        countries = await fetchCountriesData();

        // Find the selected country

        const country = countries.find(country =>
            country.codes?.alpha_2 === code.toUpperCase()
        );

        if (!country) {
            throw new Error("Country not found.");
        }

        console.log("Selected Country:", country);

        // Display country details

        displayCountryDetails(country);

        statusMessage.textContent = "";

        countryDetails.hidden = false;

    } catch (error) {

        statusMessage.textContent = error.message;

        console.error(error.message);

    }

}


// DISPLAY COUNTRY DETAILS

function displayCountryDetails(country) {

    // Country Flag

    countryFlag.addEventListener("error", () => {

        countryFlag.src = "./images/no-flag.jpg";

        countryFlag.alt = "Flag not available";

    }, { once: true });

    const flagUrl = country.flag?.url_svg ||
        country.flag?.url_png;

    countryFlag.src = flagUrl || "./images/no-flag.jpg";

    countryFlag.alt = flagUrl
        ? `Flag of ${country.names.common}`
        : "Flag not available";


    // Country Name

    countryName.textContent = country.names.common;


    // Native Names

    const nativeNames = Object.values(country.names?.native || {})
        .map(name => name?.common)
        .filter(Boolean)
        .join(", ");


    // Capital Cities

    const capitals = (country.capitals || [])
        .map(capital => capital?.name)
        .filter(Boolean)
        .join(", ");


    // Currencies

    const currencies = Object.values(country.currencies || {})
        .map(currency => currency.name)
        .filter(Boolean)
        .join(", ");


    // Languages

    const languages = Object.values(country.languages || {})
        .map(language => language.name)
        .filter(Boolean)
        .join(", ");


    // Top Level Domains

    const domains = (country.tlds || []).join(", ");


    // Display Primary Country Information

    countryInfo.append(

        createInfo("Native Name", nativeNames),

        createInfo("Population", country.population?.toLocaleString()),

        createInfo("Region", country.region),

        createInfo("Sub Region", country.subregion),

        createInfo("Capital", capitals)

    );


    // Display Additional Country Information

    additionalInfo.append(

        createInfo("Top Level Domain", domains),

        createInfo("Currencies", currencies),

        createInfo("Languages", languages)

    );


    // Display Border Countries

    displayBorderCountries(country.borders || []);


    // Update Browser Tab Title

    document.title = `${country.names.common} | REST Countries`;

}


// HELPER FUNCTION TO CREATE COUNTRY INFORMATION

function createInfo(label, value) {

    const paragraph = document.createElement("p");

    paragraph.classList.add("mb-2");

    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;

    paragraph.append(strong, value || "N/A");

    return paragraph;

}


// DISPLAY BORDER COUNTRIES

function displayBorderCountries(borders) {

    // Handle countries without borders

    if (borders.length === 0) {

        borderContainer.textContent = "No border countries";

        return;

    }

    borders.forEach(code => {

        // Find border country using three-letter country code

        const borderCountry = countries.find(country =>
            country.codes?.alpha_3 === code
        );

        if (borderCountry && borderCountry.codes.alpha_2) {

            // Create border country link


            const link = document.createElement("a");

            link.className = "btn border-btn shadow-sm";

            link.textContent = borderCountry.names.common;

            link.href =
                `country.html?code=${encodeURIComponent(borderCountry.codes.alpha_2)}`;

            borderContainer.appendChild(link);

        } else {

            const text = document.createElement("span");

            text.textContent = code;

            borderContainer.appendChild(text);

        }

    });

}


// INITIALIZE APPLICATION

initializeCountryPage();