class FavoritesApp {
  constructor() {
    this.favoritesContainer = document.getElementById('favoritesContainer');
    this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    this.displayFavorites();
  }

  displayFavorites() {
    this.favoritesContainer.innerHTML = '';

    if (this.favorites.length === 0) {
      this.favoritesContainer.innerHTML = '<p style="text-align:center; width:100%;">No favorites yet! Go add some.</p>';
      return;
    }

    this.favorites.forEach(movie => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.innerHTML = `
        <img src="${movie.poster ? movie.poster : 'https://via.placeholder.com/210x295'}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p>${movie.year}</p>
        <button class="remove-btn">Remove from Favorites</button>
      `;

      // Add event listener for remove button
      card.querySelector('.remove-btn').addEventListener('click', () => {
        this.removeFromFavorites(movie.id);
      });

      this.favoritesContainer.appendChild(card);
    });
  }

  removeFromFavorites(id) {
    this.favorites = this.favorites.filter(movie => movie.id !== id);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
    this.displayFavorites(); // refresh the list
  }
}

const favoritesApp = new FavoritesApp();
