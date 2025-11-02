const API_URL = "https://api.tvmaze.com/shows";
const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search");
const slider = document.getElementById("slider");
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");


burger?.addEventListener("click", () => {
  nav.classList.toggle("active");
});


async function loadMovies() {
  const res = await fetch(API_URL);
  const data = await res.json();
  displayMovies(data.slice(0, 50));
  createSlider(data.slice(0, 5));
}

function displayMovies(movies) {
  movieList.innerHTML = movies.map(movie => `
    <div class="movie" onclick="openDetails(${movie.id})">
      <img src="${movie.image?.medium}" alt="${movie.name}">
      <h3>${movie.name}</h3>
    </div>
  `).join("");
}

function openDetails(id) {
  window.location.href = `details.html?id=${id}`;
}


searchInput?.addEventListener("input", async (e) => {
  const query = e.target.value.trim();
  if (!query) {
    loadMovies();
    return;
  }
  const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
  const data = await res.json();
  displayMovies(data.map(item => item.show));
});


searchInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchInput.dispatchEvent(new Event('input'));
  }
});


function createSlider(movies) {
  slider.innerHTML = movies.map(m => `<img src="${m.image?.original}" alt="${m.name}">`).join("");
}

loadMovies();
