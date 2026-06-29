class Movie {
  constructor(title, year, poster, id) {
    this.title = title;
    this.year = year;
    this.poster = poster;
    this.id = id;
  }
}

class MovieApp {
  constructor() {
    this.searchInput = document.getElementById('searchInput');
    this.searchBtn = document.getElementById('searchBtn');
    this.moviesContainer = document.getElementById('moviesContainer');
    this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    this.init();
  }

  init() {
    this.searchBtn.addEventListener('click', () => this.searchMovies());
  }

  async searchMovies() {
    const query = this.searchInput.value.trim();
    if (!query) return alert('Please enter a movie or show name!');

    try {
      const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
      const data = await response.json();

      const movies = data.map(item => new Movie(
        item.show.name,
        item.show.premiered ? item.show.premiered.split('-')[0] : 'N/A',
        item.show.image ? item.show.image.medium : 'https://via.placeholder.com/210x295',
        item.show.id
      ));

      this.displayMovies(movies);
    } catch (error) {
      console.error('Error fetching movies:', error);
      this.moviesContainer.innerHTML = `<p>Failed to fetch movies. Try again later.</p>`;
    }
  }

  displayMovies(movies) {
    this.moviesContainer.innerHTML = '';
    movies.forEach(movie => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p>${movie.year}</p>
        <button class="fav-btn">Add to Favorites</button>
      `;
      card.querySelector('.fav-btn').addEventListener('click', () => this.addToFavorites(movie));
      this.moviesContainer.appendChild(card);
    });
  }

  addToFavorites(movie) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (favorites.some(fav => fav.id === movie.id)) {
      return alert('Already in favorites!');
    }
    favorites.push(movie);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert(`${movie.title} added to favorites!`);
  }
}

const app = new MovieApp();
