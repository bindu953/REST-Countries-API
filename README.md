
# REST Countries API with Color Theme Switcher

## Project Overview

This project was developed as part of my assessment on HTML, CSS, and JavaScript. I chose the REST Countries API challenge from Frontend Mentor to practice my front-end development skills and learn how to work with a live API.

The application allows users to explore countries around the world, search for a specific country, filter countries by region, and view detailed country information. Users can also switch between light and dark themes.

## Live Demo

- [Live Website](https://bindu953.github.io/REST-Countries-API/)
- [GitHub Repository](https://github.com/bindu953/REST-Countries-API)

## Features

- Fetch country information dynamically from the live REST Countries API.
- Display country flags, names, population, regions, and capitals.
- Search for countries by name.
- Filter countries by region.
- View detailed information about a selected country.
- Navigate between neighboring countries using border country links.
- Switch between light and dark modes.
- Save the selected theme using localStorage.
- Cache country data using sessionStorage for one hour to reduce repeated API calls.
- Handle missing or broken flag images using a placeholder image.
- Display appropriate loading and error messages.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6+)
- REST Countries API (v5)
- Fetch API
- Font Awesome
- Google Fonts (Nunito Sans)
- Git and GitHub
- GitHub Pages

## Project Structure

```text
REST-Countries-API/
│
├── index.html
├── country.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── country.js
│   ├── apiService.js
│   ├── config.js
│   └── theme.js
│
├── images/
│   ├── favicon.png
│   └── no-flag.jpg
│
├── README.md
└── reflections.md
```

## File Description

| File | Description |
| --- | --- |
| index.html | Main page containing country cards, search, and region filter. |
| country.html | Displays detailed information about a selected country. |
| style.css | Contains custom styling, theme colors, and responsive design. |
| script.js | Handles country cards, search, and region filtering. |
| country.js | Displays country details and border country links. |
| apiService.js | Handles API requests, pagination, caching, and error handling. |
| config.js | Contains API configuration. |
| theme.js | Handles light and dark mode switching and theme preference. |

## How to Run the Project

1. Clone the repository.

   ```bash
   git clone https://github.com/bindu953/REST-Countries-API.git
   ```

2. Navigate to the project folder.

   ```bash
   cd REST-Countries-API
   ```

3. Open the project in Visual Studio Code.

4. Obtain a REST Countries API key and configure the API URL and API key in `js/config.js`.

5. Add `localhost` and `127.0.0.1` to the allowed hostnames in the REST Countries API dashboard.

6. Open `index.html` using the Live Server extension in Visual Studio Code.

An internet connection and a valid API key are required to retrieve live country data.

## API Integration

This project uses the REST Countries v5 API.

```text
https://api.restcountries.com/countries/v5
```

I used the Fetch API with async/await to retrieve country information. Since the API returns data in multiple pages, I implemented pagination using limit and offset to retrieve all available countries.

I also implemented sessionStorage caching to reduce unnecessary API requests when navigating between the main page and the country details page.


## Accessibility

I included basic accessibility practices such as:

- Semantic HTML elements.
- Alternative text for flag images.
- Accessible labels for search and filter controls.
- Keyboard-accessible links and buttons.
- Visible focus indicators.
- Accessible status messages.

## Challenges and Learnings

While working on this project, I faced challenges with retrieving all countries through pagination, handling missing country information, displaying border countries, and maintaining the selected theme across multiple pages.

Another challenge was handling CORS restrictions when deploying the application to GitHub Pages. I learned that the deployed hostname needs to be authorized in the REST Countries API settings.

This project helped me improve my understanding of API integration, asynchronous JavaScript, DOM manipulation, array methods, JavaScript modules, browser storage, responsive design, and deployment.

## Future Improvements

- Improve API key security using a backend or serverless function.
- Add more sorting and filtering options.
- Add loading skeletons for a better user experience.
- Improve accessibility and perform more cross-browser testing.
- Add interactive maps to the country details page.

## Deployment

This application is hosted using GitHub Pages.

I used Git and GitHub to manage my source code and track changes throughout the development process.

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) - Project challenge and design inspiration.
- [REST Countries](https://restcountries.com/) - Country information API.
- [Bootstrap](https://getbootstrap.com/) - Responsive layout and styling.
- [Font Awesome](https://fontawesome.com/) - Icons.
- [Google Fonts](https://fonts.google.com/) - Nunito Sans font.

## Author

Hima Danda

Developed as part of my HTML, CSS, and JavaScript assessment.
