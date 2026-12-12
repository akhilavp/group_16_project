
const movieDb = document.getElementById('moviedb');
console.log(movieDb);


const movies = document.getElementsByClassName('movie');
console.log(movies);


const secondMovie = movies[1];
console.log(secondMovie);


const oddMovies = document.querySelectorAll('li:nth-child(odd)');
console.log(oddMovies);


const movieTitles = document.querySelectorAll('.title');
movieTitles.forEach((title) => console.log(title.textContent));


console.log(movieDb.href);


movieDb.addEventListener('click', (event) => {
    event.preventDefault();
    movieDb.href = 'https://www.google.com';
    window.location.href = movieDb.href;
});


movieDb.addEventListener('dblclick', (event) => {
    event.preventDefault();
    movieDb.removeAttribute('href');
});


const movieList = document.getElementById('movielist');
const newMovie = document.createElement('li');
newMovie.className = 'movie';
newMovie.innerHTML = '<span class="title">Jana Gana Mana</span> <span class="delete">Delete</span>';
movieList.appendChild(newMovie);


document.addEventListener('click', function (e) {
    if (e.target && e.target.classList.contains('delete')) {
        const movieItem = e.target.parentElement;
        movieItem.remove();
    }
});


const movieToRemove = [...movieTitles].find(
    (title) => title.textContent.includes('Nna Thaan Case Kodu')
);
if (movieToRemove) {
    movieToRemove.parentElement.remove();
}

let lastAddedMovie = null;


const movieForm = document.getElementById('movieform');
movieForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    const movieName = document.getElementById('moviename').value.trim();
    if (movieName !== '') {
        if (lastAddedMovie) {
            lastAddedMovie.querySelector('.title').textContent = lastAddedMovie.querySelector('.title').textContent.replace(' (new)', '');
        }
        const newMovieItem = document.createElement('li');
        newMovieItem.className = 'movie';
        newMovieItem.innerHTML = `<span class="title">${movieName} (new)</span> <span class="delete">Delete</span>`;
        movieList.appendChild(newMovieItem);
        lastAddedMovie = newMovieItem;
        document.getElementById('moviename').value = '';
    }
});
