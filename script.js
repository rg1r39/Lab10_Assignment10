const movieInput = document.getElementById('movieInput');
const addMovieBtn = document.getElementById('addMovieBtn');
const clearListBtn = document.getElementById('clearListBtn');
const movieList = document.getElementById('movieList');
const movieCount = document.getElementById('movieCount');

let movies = [];

// Function to update displayed list
function updateMovieList() {
  movieList.innerHTML = '';
  movies.forEach((movie, index) => {
    const li = document.createElement('li');
    li.textContent = movie;

    // Remove movie when clicked
    li.addEventListener('click', () => {
      movies.splice(index, 1);
      updateMovieList();
    });

    movieList.appendChild(li);
  });

  movieCount.textContent = `Total Movies: ${movies.length}`;
}

// Add movie event
addMovieBtn.addEventListener('click', () => {
  const movieName = movieInput.value.trim();
  if (movieName === '') {
    alert('Please enter a movie name!');
    return;
  }

  movies.push(movieName);
  movieInput.value = '';
  updateMovieList();
});

// Clear list event
clearListBtn.addEventListener('click', () => {
  movies = [];
  updateMovieList();
});

// Allow "Enter" key to add movie
movieInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addMovieBtn.click();
  }
});
