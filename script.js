//The creatureDetailURLBase points to the API endpoint for fetching creature details by name or ID.
const creatureDetailURLBase = "https://rpg-creature-api.freecodecamp.rocks/api/creature/";

//These variables reference HTML elements for user input and displaying creature data.
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const creatureName = document.getElementById('creature-name');
const creatureID = document.getElementById('creature-id');
const weight = document.getElementById('weight');
const height = document.getElementById('height');
const types = document.getElementById('types');
const hp = document.getElementById('hp');
const attack = document.getElementById('attack');
const defense = document.getElementById('defense');
const specialAttack = document.getElementById('special-attack');
const specialDefense = document.getElementById('special-defense');
const speed = document.getElementById('speed');

//This function clears all displayed creature data from the HTML elements.
const clearFields = () => {
    creatureName.textContent = "";
    creatureID.textContent = "";
    weight.textContent = "";
    height.textContent = "";
    types.textContent = "";
    hp.textContent = "";
    attack.textContent = "";
    defense.textContent = "";
    specialAttack.textContent = "";
    specialDefense.textContent = "";
    speed.textContent = "";
};

//This asynchronous function fetches creature data based on user input and updates the HTML elements accordingly.
const fetchCreatureList = async () => {
    //A try-catch block is used to handle potential errors during code execution. This prevents the application from crashing and allows for graceful error handling.
    try {
        //This variable gets the search term entered and trimms whitespace.
        const term = searchInput.value.trim();
        //This enpoint variable uses a ternary expression to determine if the search term is a number (ID) or a string (name) and constructs the appropriate API endpoint URL.
        //An endpoint URL is a web address that specifies the location of a resource on a server, allowing clients to access specific data or services.
        const endpoint = isNaN(Number(term)) ? `${creatureDetailURLBase}${term.toLowerCase()}` : `${creatureDetailURLBase}${term}`;

        //The resDetail variable fetches the creature data from the constructed endpoint.
        const resDetail = await fetch(endpoint);
        //This if statement checks if the fetch was successful. If not, it alerts the user and clears any displayed data.
        if (!resDetail.ok) {
            alert("Creature not found");
            clearFields();
            return;
        }
        //The creature variable parses the JSON response to get the creature data. A json response is a structured format for data exchange that is easy for both humans and machines to read and write.
        const creature = await resDetail.json();

        //This line of code displays the creature's name in uppercase.
        creatureName.textContent = creature.name.toUpperCase();
        //This line of code displays the creature's ID.
        creatureID.textContent = creature.id;
        //This line of code displays the creature's weight in the table.
        weight.textContent = `Weight: ${creature.weight}`;
        //This line of code displays the creature's height in the table.
        height.textContent = `Height: ${creature.height}`;

        //This if statement ensures that the types property exists and is an array before attempting to process it.
        if (Array.isArray(creature.types)) {
            //This line clears any previously displayed types to avoid duplication.
            types.innerHTML = "";

            //This loop iterates over each type object in the types array, creates a span element for each type, sets its text content to the uppercase type name, and appends it to the types container.
            creature.types.forEach(typeObj => {
                //This ternary expression checks if typeObj is a string or an object and extracts the type name accordingly.
                const type = typeof typeObj === "string" ? typeObj : typeObj?.name;
                //A span element is needed to apply individual styling to each type.
                const typeElement = document.createElement("span");
                typeElement.className = "type";
                //This line of code sets the text content to use uppercase for consistency and visual emphasis.
                typeElement.textContent = type.toUpperCase();
                //This line of code appends the created span element to the types container in the HTML.
                types.appendChild(typeElement);
            });
        } else {
            //If the types property is missing or not an array, an error message is logged to the console.
            console.error("Invalid types data:", creature.types);
            //In addition, an "unknown types" error message is shown to the user.
            types.textContent = "Unknown types";
        }

        //This if statement ensures that the stats property exists and is an array before attempting to process it.
        if (Array.isArray(creature.stats)) {
            //This loop iterates over each stat object in the stats array and updates the corresponding HTML element based on the stat name.
            creature.stats.forEach(stat => {
                //This switch statement matches the stat name to update the appropriate HTML element with the base stat value.
                switch (stat.name) {
                    case 'hp':
                        hp.textContent = stat.base_stat;
                        break;
                    case 'attack':
                        attack.textContent = stat.base_stat;
                        break;
                    case 'defense':
                        defense.textContent = stat.base_stat;
                        break;
                    case 'special-attack':
                        specialAttack.textContent = stat.base_stat;
                        break;
                    case 'special-defense':
                        specialDefense.textContent = stat.base_stat;
                        break;
                    case 'speed':
                        speed.textContent = stat.base_stat;
                        break;
                }
            });
        } else {
            //If the stats property is missing or not an array, an error message is logged to the console. If you open the browser console, you can see these error messages for debugging purposes.
            console.error("Invalid stats data:", creature.stats);
            //In addition, "N/A" is displayed for each stat to indicate that the data is not available.
            hp.textContent = "HP: N/A";
            attack.textContent = "Attack: N/A";
            defense.textContent = "Defense: N/A";
            specialAttack.textContent = "Special Attack: N/A";
            specialDefense.textContent = "Special Defense: N/A";
            speed.textContent = "Speed: N/A";
        }

    //The catch block tells the program what to do if an error occurs in the try block.
    } catch (error) {
        //Log the error to the console for debugging purposes. It may indicate what went wrong during the fetch or data processing.
        console.error("Error fetching creature data:", error);
        //This will explain to the user that an error occurred and suggest possible reasons.
        creatureName.textContent = "An error occurred while searching for the creature. There are several possible reasons for this, whether it is a freeCodeCamp API change, a temporary outage, or a bug in the code on my end! Please try again later.";
    }
};

//This line adds a click event listener to the search button, triggering the fetchCreatureList function when clicked.
searchButton.addEventListener('click', fetchCreatureList);