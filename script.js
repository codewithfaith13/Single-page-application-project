//get information from html doc and brings to java script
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
//function to be called later as a callback
displayFavorites();
//prevent reloading of page
form.addEventListener("submit", function (e) {
    e.preventDefault();

    //reading the word the user typed and removing extra spaces
    let word = search.value.trim();

    if (word == "") {
        error.textContent = "Please enter a word.";
        return;//stop dont continue
    }

    error.textContent = "";
    //emptying the meanings box so no duplicates
    meanings.innerHTML = "";
    //once its searching disable the search button
    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";


    //
    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word))
    //if fetch finds something,,if everythings ok proceed ,,not throw error
        .then(function (res) {
            if (!res.ok) throw new Error();
            return res.json();
        })
        //apis dont send normal java script ,,send json package which has all information
        //first dictionary entry start at index 0
        .then(function (data) {
            showWord(data[0]);
        })
        //error message
        .catch(function () {
            error.textContent = "Word not found.";
        })
        //proceed with or without success
        .finally(function () {
            searchBtn.disabled = false;
            searchBtn.textContent = "Search";
        });
});

function showWord(entry) {
    wordTitle.hidden = false;
    wordTitle.textContent = entry.word;
    meanings.innerHTML = "";
//looping through every meaning one by one ,,creating h3 element in empty div 
    entry.meanings.forEach(function (meaning) {
        let h3 = document.createElement("h3");
        h3.textContent = meaning.partOfSpeech;
        meanings.appendChild(h3);


//looping through all definitions//item one ///item.def one definition
        meaning.definitions.forEach(function (item) {
            let p = document.createElement("p");
            p.textContent = item.definition;
            meanings.appendChild(p);
        });
    });

//set audio empty and store if found in the variable

    let audio = "";
    //go through diff audios //does it have audio contion,,//is audio "empty"if yes hasnt found
    entry.phonetics.forEach(function (item) {
        if (item.audio && audio == "") audio = item.audio;//stores audio link
    });

//unhides the btn and displays the audio
    audioBtn.hidden = audio == "";
    audioBtn.onclick = function () {
        new Audio(audio).play();
    };
//send values to savefavorite//calling the callback
    favoriteBtn.hidden = false;
    favoriteBtn.onclick = function () {
        saveFavorite(entry.word, entry.phonetic);
        displayFavorites();
    };
}
//json...change text back to javascript 
function getFavorites() {
    //retrive the word saved if no word saved return an empty array
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorite(word, phonetic) {
    let favorites = getFavorites();
    //add to list 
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
//starts being white //changes background and text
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