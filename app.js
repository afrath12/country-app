// --- STATE MANAGEMENT ---
// Acts as the "single source of truth" holding the complete list of country objects from the API
let allCountries = []; 

// --- DOM ELEMENTS ---
const cardsDiv = document.querySelector("#cards");
const statusP = document.querySelector("#status");
const searchInput = document.querySelector("#search");

/**
 * Render an array of countries as cards.
 * This function accepts any array of countries, meaning it can render the full list OR a filtered subset.
 * @param {Array} countries - The list of country objects to display
 */
function renderCards(countries) {
  // Clear out any previously rendered cards to prepare for the fresh list
  cardsDiv.innerHTML = "";

  // Loop through each country object to build its individual HTML card
  countries.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";
    
    // Inject the country data dynamically using template literals
    card.innerHTML = `
      <img src="${country.flags.svg}" alt="${country.name.common} flag">
      <div class="card-body">
        <h3>${country.name.common}</h3>
        <p>Population: ${country.population.toLocaleString()}</p>
        <p>Region: ${country.region}</p>
      </div>
    `;
    
    // Append the newly created card into the main grid container
    cardsDiv.appendChild(card);
  });
}

// --- API FETCHING ---
/**
 * Fetches country data from the REST Countries API,
 * stores it in the state, and triggers the initial render.
 */
async function loadCountries() {
  try {
    statusP.textContent = "Loading countries...";
    
    // Change this line inside your loadCountries function:
const response = await fetch("https://restcountries.com/v3.1/all?fields=name,population,region,flags");
    
    // If the server returns a 400 or any other error, jump to the catch block
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    allCountries = await response.json();
    statusP.textContent = `Showing ${allCountries.length} countries`;
    renderCards(allCountries);
    
  } catch (error) {
    console.error("Failed to fetch countries:", error);
    
    // --- FALLBACK BACKUP DATA ---
    statusP.textContent = "API is currently offline. Loading cached data...";
    
    // Hardcoded fallback data so your app still functions visually
    allCountries = [
      { name: { common: "United States" }, population: 331002651, region: "Americas", flags: { svg: "https://flagcdn.com/us.svg" } },
      { name: { common: "Canada" }, population: 38005238, region: "Americas", flags: { svg: "https://flagcdn.com/ca.svg" } },
      { name: { common: "United Kingdom" }, population: 67215293, region: "Europe", flags: { svg: "https://flagcdn.com/gb.svg" } },
      { name: { common: "Japan" }, population: 125836021, region: "Asia", flags: { svg: "https://flagcdn.com/jp.svg" } }
    ];
    
    // Render the backup data instead
    renderCards(allCountries);
  }
}

// --- EVENT LISTENERS ---

/**
 * Filter cards as the user types in the search box.
 * Fires instantly on every single keystroke.
 */
searchInput.addEventListener("input", () => {
  // Convert input text to lowercase to ensure the search is case-insensitive
  const query = searchInput.value.toLowerCase();
  
  // Create a brand new array containing only countries that match the query text
  const filtered = allCountries.filter(c =>
    c.name.common.toLowerCase().includes(query)
  );
  
  // Update the status paragraph to show how many matches were found
  statusP.textContent = `Showing ${filtered.length} countries`;
  
  // Re-render the UI using only the filtered subset of countries
  renderCards(filtered);
});

// --- INITIALIZATION ---
// Start the app by fetching the data when the page loads
loadCountries();