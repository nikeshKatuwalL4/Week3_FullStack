const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');

let allMovies = [];

function renderMovies(moviesToDisplay) {
    movieListDiv.innerHTML = '';

    if (moviesToDisplay.length === 0) {
        movieListDiv.innerHTML = '<p>No movies found.</p>';
        return;
    }

    moviesToDisplay.forEach(movie => {
        const movieElement = document.createElement('div');
        movieElement.classList.add('movie-item');

        const text = document.createElement('p');
        text.innerHTML = `<strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}`;

        const btnBox = document.createElement('div');

        const editBtn = document.createElement('button');
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");
        editBtn.addEventListener("click", () => {
            editMoviePrompt(movie);
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", () => {
            deleteMovie(movie.id);
        });

        btnBox.appendChild(editBtn);
        btnBox.appendChild(deleteBtn);

        movieElement.appendChild(text);
        movieElement.appendChild(btnBox);

        movieListDiv.appendChild(movieElement);
    });
}
// Function to fetch all movies and store them (READ) 
function fetchMovies() {
    fetch(API_URL)
        .then(res => res.json())
        .then(movies => {
            allMovies = movies;
            renderMovies(allMovies);
        });
}

fetchMovies();

searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    const filtered = allMovies.filter(m =>
        m.title.toLowerCase().includes(term) ||
        m.genre.toLowerCase().includes(term)
    );
    renderMovies(filtered);
});

form.addEventListener('submit', event => {
    event.preventDefault();

    const newMovie = {
        title: document.getElementById('title').value,
        genre: document.getElementById('genre').value,
        year: parseInt(document.getElementById('year').value)
    };

    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMovie)
    })
        .then(res => res.json())
        .then(savedMovie => {
            allMovies.push(savedMovie);
            renderMovies(allMovies);
            form.reset();
        });
});

function editMoviePrompt(movie) {
    const newTitle = prompt("Edit Title:", movie.title);
    const newYear = prompt("Edit Year:", movie.year);
    const newGenre = prompt("Edit Genre:", movie.genre);

    if (newTitle && newYear && newGenre) {
        const updated = {
            title: newTitle,
            year: parseInt(newYear),
            genre: newGenre
        };
        updateMovie(movie.id, updated);
    }
}

function updateMovie(id, updatedData) {
    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
    })
        .then(res => res.json())
        .then(() => {
            fetchMovies();
        });
}

function deleteMovie(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            allMovies = allMovies.filter(m => m.id !== id);
            renderMovies(allMovies);
        });
}
