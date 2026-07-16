document.addEventListener("DOMContentLoaded", function() {

    // Select the main elements we'll need
    let form = document.querySelector(".searchform");
    let searchInput = document.getElementById("search");
    let searchBtn = document.getElementById("search-btn");
    let errorArea = document.getElementById("error");
    let resultsSection = document.getElementById("results");
    let favoritesSection = document.getElementById("favorites-section");
    let themeBtn = document.getElementById("dark_light");

    // Load and show any favorites already saved
    loadFavorites();

});



let form = document.querySelector(".searchform");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let word = document.getElementById("search").value;
    word = word.trim();

    if (word == "") {
        document.getElementById("error").textContent = "Please enter a word.";
        return;
    }

    document.getElementById("error").textContent = "";
    document.getElementById("meanings").textContent = "";

    document.getElementById("search-btn").disabled = true;
    document.getElementById("search-btn").textContent = "Searching...";

    fetchWord(word);
});


function fetchWord(word) {
    let encodedWord = encodeURIComponent(word);
    let url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + encodedWord;

    fetch(url)
        .then(function(response) {
            if (response.status === 404) {
                document.getElementById("error").textContent = "Word not found. Please try another word.";
                return null;
            }
            if (!response.ok) {
                document.getElementById("error").textContent = "Something went wrong. Please try again.";
                return null;
            }
            return response.json();
        })
        .then(function(data) {
            if (data) {
                displayWord(data);
            }
        })
        .catch(function(error) {
            document.getElementById("error").textContent = "Network error. Please check your connection.";
        })
        .finally(function() {
            document.getElementById("search-btn").disabled = false;
            document.getElementById("search-btn").textContent = "Search";
        });
}


function displayWord(data) {
    let entry = data[0];

    document.getElementById("word").textContent = entry.word;
    document.getElementById("word").hidden = false;

    let meaningsDiv = document.getElementById("meanings");
    meaningsDiv.innerHTML = "";

    for (let i = 0; i < entry.meanings.length; i++) {
        let meaning = entry.meanings[i];

        let heading = document.createElement("h3");
        heading.textContent = meaning.partOfSpeech;
        meaningsDiv.appendChild(heading);

        for (let j = 0; j < meaning.definitions.length; j++) {
            let def = meaning.definitions[j];

            let para = document.createElement("p");
            para.textContent = def.definition;
            meaningsDiv.appendChild(para);
        }
    }
}



let isDark = false;

dark_light.addEventListener("click", function() {
    if (isDark == false) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        isDark = true;
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        isDark = false;
    }
});

