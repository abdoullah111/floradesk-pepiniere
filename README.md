# FloraDesk

FloraDesk is a Vanilla JavaScript web application for managing a nursery inventory.

## Features

- Load plants from a local JSON file
- Display plants dynamically as cards
- Add, edit, and delete plants
- Validate form fields with Regex
- Show a “Stock critique” badge when quantity is 5 or less
- Search plants by common or scientific name
- Filter plants by category
- Sort plants by name, price, or quantity
- Display dynamic KPIs: references, total stock, and total inventory value
- Get live weather data by city with the Open-Meteo API
- Display temperature, wind speed, precipitation, and watering advice
- Handle loading, empty, and error states

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Open-Meteo API
- Git and GitHub

## Installation

1. Clone the repository:

```bash
git clone https://github.com/abdoullah111/floradesk-pepiniere.git

```
## Project Structure
floradesk-pepiniere/
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── images/
├── js/
│   ├── api.js
│   ├── itemsService.js
│   ├── main.js
│   ├── render.js
│   └── weather.js
├── index.html
├── README.md
└── .gitignore

Weather API
The application uses Open-Meteo:
- Geocoding API: converts a city name into latitude and longitude.
- Forecast API: retrieves current weather data.