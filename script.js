let form = document.querySelector(".searchform");
let search = document.getElementById("search");
let error = document.getElementById("error");
let meanings = document.getElementById("meanings");
let wordTitle = document.getElementById("word");
let searchBtn = document.getElementById("search-btn");
let audioBtn = document.getElementById("audio-btn");
let favoriteBtn = document.getElementById("favorite-btn");
let favoritesList = document.getElementById("favorites-list");
let darkBtn = document.getElementById("dark_light");

displayFavorites();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let word = search.value.trim();

    if (word == "") {
        error.textContent = "Please enter a word.";
        return;
    }

    error.textContent = "";
    meanings.innerHTML = "";
    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word))
        .then(function (res) {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(function (data) {
            showWord(data[0]);
        })
        .catch(function () {
            error.textContent = "Word not found.";
        })
        .finally(function () {
            searchBtn.disabled = false;
            searchBtn.textContent = "Search";
        });
});

function showWord(entry) {
    wordTitle.hidden = false;
    wordTitle.textContent = entry.word;
    meanings.innerHTML = "";

    entry.meanings.forEach(function (meaning) {
        let h3 = document.createElement("h3");
        h3.textContent = meaning.partOfSpeech;
        meanings.appendChild(h3);

        meaning.definitions.forEach(function (item) {
            let p = document.createElement("p");
            p.textContent = item.definition;
            meanings.appendChild(p);
        });
    });

    let audio = "";
    entry.phonetics.forEach(function (item) {
        if (item.audio && audio == "") audio = item.audio;
    });

    audioBtn.hidden = audio == "";
    audioBtn.onclick = function () {
        new Audio(audio).play();
    };

    favoriteBtn.hidden = false;
    favoriteBtn.onclick = function () {
        saveFavorite(entry.word, entry.phonetic);
        displayFavorites();
    };
}

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorite(word, phonetic) {
    let favorites = getFavorites();
    favorites.push({ word, phonetic });
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function displayFavorites() {
    favoritesList.innerHTML = "";

    getFavorites().forEach(function (item) {
        let li = document.createElement("li");
        li.textContent = item.word;
        favoritesList.appendChild(li);
    });
}

let dark = false;

darkBtn.addEventListener("click", function () {
    if (dark) {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    } else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    }

    dark = !dark;
});