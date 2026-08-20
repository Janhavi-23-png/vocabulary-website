const favoriteButton = document.getElementById("favoriteButton");
const buttons = document.querySelectorAll(".alphabet-container button");
const wordList = document.getElementById("word-list");
const searchInput = document.getElementById("searchInput");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// ===============================
// Show Words
// ===============================

function showWords(words, headingText) {

    wordList.innerHTML = "";

    if (words.length === 0) {
        wordList.innerHTML = `
            <h2 class="letter-heading">${headingText}</h2>
            <p>No words found.</p>
        `;
        return;
    }

    let table = `
        <table class="vocabulary-table">

            <thead>
                <tr>
                    <th>#</th>
                    <th>Word</th>
                    <th>English Meaning</th>
                    <th>Hindi Meaning</th>
                    <th>Example</th>
                </tr>
            </thead>

            <tbody>
    `;

    words.forEach(function(item, index) {

        table += `
            <tr>

                <td>${index + 1}</td>

                <td>
                    <strong
                        class="clickable-word"
                        onclick="showDetails('${item.word}')">
                        ${item.word}
                    </strong>
                </td>

                <td>${item.english}</td>

                <td>${item.hindi}</td>

                <td>${item.example}</td>

            </tr>
        `;

    });

    table += `
            </tbody>
        </table>
    `;

    wordList.innerHTML = `
        <h2 class="letter-heading">${headingText}</h2>
        ${table}
    `;
}


// ===============================
// A-Z Buttons
// ===============================

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedLetter =
            button.textContent.toLowerCase();

        const filteredWords =
            vocabulary.filter(function(item) {

                return item.word
                    .toLowerCase()
                    .startsWith(selectedLetter);

            });

        showWords(
            filteredWords,
            selectedLetter.toUpperCase() +
            " — English Vocabulary Words"
        );

    });

});


// ===============================
// Search Box
// ===============================

searchInput.addEventListener("input", function() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    // If search box is empty
    if (searchText === "") {

        wordList.innerHTML = "";

        return;
    }

    const filteredWords =
        vocabulary.filter(function(item) {

            return (

                item.word
                    .toLowerCase()
                    .includes(searchText)

                ||

                item.english
                    .toLowerCase()
                    .includes(searchText)

                ||

                item.hindi
                    .toLowerCase()
                    .includes(searchText)

                ||

                item.example
                    .toLowerCase()
                    .includes(searchText)

            );

        });

    showWords(
        filteredWords,
        "Search Results"
    );

});


// ===============================
// Word Details
// ===============================

function showDetails(wordName) {

    const selectedWord =
        vocabulary.find(function(item) {

            return item.word.toLowerCase() ===
                   wordName.toLowerCase();

        });

    if (!selectedWord) {
        return;
    }

    const isFavorite =
        favorites.includes(selectedWord.word);

    wordList.innerHTML = `

        <div class="word-details">

            <h2>${selectedWord.word}</h2>

            <p>
                <strong>English Meaning:</strong>
                ${selectedWord.english}
            </p>

            <p>
                <strong>Hindi Meaning:</strong>
                ${selectedWord.hindi}
            </p>

            <p>
                <strong>Example:</strong>
                ${selectedWord.example}
            </p>

            <button onclick="speakWord('${selectedWord.word}')">
                🔊 Listen
            </button>

            <button onclick="toggleFavorite('${selectedWord.word}')">
                ${
                    isFavorite
                    ? "⭐ Remove Favorite"
                    : "☆ Add to Favorite"
                }
            </button>

            <button onclick="goBack()">
                ← Back to Vocabulary
            </button>

        </div>

    `;
}


// ===============================
// Pronunciation
// ===============================

function speakWord(word) {

    const speech =
        new SpeechSynthesisUtterance(word);

    speech.lang = "en-US";

    speech.rate = 0.8;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);
}


// ===============================
// Favorite / Bookmark
// ===============================

function toggleFavorite(wordName) {

    const index =
        favorites.indexOf(wordName);

    if (index === -1) {

        favorites.push(wordName);

    } else {

        favorites.splice(index, 1);

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    showDetails(wordName);
}


// ===============================
// Back Button
// ===============================

function goBack() {

    wordList.innerHTML = "";

}


// ===============================
// Favorite Button
// ===============================

favoriteButton.addEventListener("click", function() {

    const favoriteWords =
        vocabulary.filter(function(item) {

            return favorites.includes(item.word);

        });

    showWords(
        favoriteWords,
        "⭐ My Favorite Words"
    );

});


// ===============================
// Word of the Day
// ===============================

function showWordOfTheDay() {

    const wordOfDayContainer =
        document.getElementById("wordOfDay");

    if (
        !wordOfDayContainer ||
        vocabulary.length === 0
    ) {
        return;
    }

    const today = new Date();

    const startDate =
        new Date(today.getFullYear(), 0, 0);

    const difference =
        today - startDate;

    const oneDay =
        1000 * 60 * 60 * 24;

    const dayNumber =
        Math.floor(difference / oneDay);

    const index =
        dayNumber % vocabulary.length;

    const word =
        vocabulary[index];

    wordOfDayContainer.innerHTML = `

        <div class="word-of-day">

            <h2>🌟 Word of the Day</h2>

            <h3>${word.word}</h3>

            <p>
                <strong>English Meaning:</strong>
                ${word.english}
            </p>

            <p>
                <strong>Hindi Meaning:</strong>
                ${word.hindi}
            </p>

            <p>
                <strong>Example:</strong>
                ${word.example}
            </p>

            <button
                onclick="showDetails('${word.word}')">
                📖 Learn More
            </button>

        </div>

    `;
}


showWordOfTheDay();


// ===============================
// Total Word Counter
// ===============================

function updateWordCounter() {

    const wordCounter =
        document.getElementById("wordCounter");

    if (!wordCounter) {
        return;
    }

    wordCounter.innerHTML =
        `📚 Total Vocabulary Words: ${vocabulary.length}`;
}

updateWordCounter();