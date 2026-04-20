import type { Serie } from "./serie";
import { series } from "./data.js";

/**
 * Creates a table row element for a given Serie. Each row displays basic information
 * about the series and registers a click handler so that, when selected, the
 * corresponding detailed card is rendered in the right-hand column.
 *
 * @param serie The series to represent in the table
 */
function createSerieTr(serie: Serie): HTMLTableRowElement {
    const tr = document.createElement("tr");
    tr.classList.add("table-light");
    tr.innerHTML = `
        <th scope="row">${serie.id}</th>
        <td><a href="${serie.link}" class="text-primary text-decoration-none serie-link">${serie.name}</a></td>
        <td>${serie.channel}</td>
        <td>${serie.seasons}</td>
    `;
    // Attach click handler to anchor to show details without navigating away
    const linkElem = tr.querySelector(".serie-link") as HTMLAnchorElement;
    linkElem.addEventListener("click", (event) => {
        event.preventDefault();
        showSerieDetail(serie);
    });
    return tr;
}

/**
 * Renders all series in the table body. Delegates creation of individual rows
 * to {@link createSerieTr} and appends them to the #tablaSeries element. After
 * rendering, also computes and displays the average number of seasons.
 *
 * @param series Array of Serie objects to render
 */
function renderSeriesInTable(series: Serie[]): void {
    const tableBody = document.getElementById("tablaSeries") as HTMLTableSectionElement;
    series.forEach((serie) => {
        tableBody.appendChild(createSerieTr(serie));
    });
}

/**
 * Computes the average number of seasons across an array of series.
 *
 * @param series Array of Serie objects
 * @returns The average number of seasons
 */
function calculateAverageSeasons(series: Serie[]): number {
    const totalSeasons = series.reduce((total, serie) => total + serie.seasons, 0);
    return totalSeasons / series.length;
}

/**
 * Renders the average seasons into the #averageSeasons element. The average
 * is rounded to the nearest whole number for clarity.
 *
 * @param series Array of Serie objects
 */
function renderAverageSeasons(series: Serie[]): void {
    const averageSeasons = calculateAverageSeasons(series);
    const averageSeasonsElement = document.getElementById("averageSeasons") as HTMLParagraphElement;
    averageSeasonsElement.textContent = `Seasons average: ${Math.round(averageSeasons)}`;
}

/**
 * Builds a Bootstrap card element representing the detailed view of a series.
 * The card contains an image, title, description and a link to more
 * information. The component adheres to Bootstrap's card markup so that
 * existing Bootstrap CSS can style it appropriately.
 *
 * @param serie The series for which to build the card
 * @returns The constructed HTMLElement containing the card
 */
function createSerieDetailCard(serie: Serie): HTMLElement {
    const card = document.createElement("div");
    card.classList.add("card", "mb-3");
    card.style.maxWidth = "540px";
    card.innerHTML = `
        <div class="row g-0">
            <div class="col-md-4">
                <img src="${serie.image}" class="img-fluid rounded-start" alt="${serie.name}">
            </div>
            <div class="col-md-8">
                <div class="card-body">
                    <h5 class="card-title">${serie.name}</h5>
                    <p class="card-text">${serie.description}</p>
                    <p class="card-text"><small class="text-body-secondary">Seasons: ${serie.seasons} | Channel: ${serie.channel}</small></p>
                    <a href="${serie.link}" target="_blank" class="btn btn-primary">More info</a>
                </div>
            </div>
        </div>
    `;
    return card;
}

/**
 * Clears the detail container and renders a new card for the provided series.
 * If the container does not exist, this function does nothing.
 *
 * @param serie The series whose details should be displayed
 */
function showSerieDetail(serie: Serie): void {
    const cardContainer = document.getElementById("serie-card-container");
    if (!cardContainer) return;
    // Remove any previous content
    cardContainer.innerHTML = "";
    // Append new card
    cardContainer.appendChild(createSerieDetailCard(serie));
}

/**
 * Entry point. Renders the series list and the average seasons on page load.
 */
function main(): void {
    renderSeriesInTable(series);
    renderAverageSeasons(series);
}

main();