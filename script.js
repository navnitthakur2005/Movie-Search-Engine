const button = document.getElementById("searchBtn");
const result = document.getElementById("result");
const input = document.getElementById("movieInput");

button.addEventListener("click", searchMovie);

input.addEventListener("keypress", function(event){

    if(event.key==="Enter"){
        searchMovie();
    }

});

async function searchMovie(){

    const movieName = input.value.trim();

    if(movieName===""){
        alert("Please enter a movie name.");
        return;
    }

    result.innerHTML="<h2 class='loading'>Loading...</h2>";

    const apiKey = "75df57ae";

    const url=`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try{

        const response=await fetch(url);

        const data=await response.json();

        if(data.Response==="False"){

            result.innerHTML="<h2 class='error'>Movie Not Found</h2>";

            return;

        }

        result.innerHTML=`

        <div class="movie-card">

            <img src="${data.Poster}" alt="Poster">

            <div class="movie-info">

                <h2>${data.Title}</h2>

                <p><strong>Year:</strong> ${data.Year}</p>

                <p><strong>Genre:</strong> ${data.Genre}</p>

                <p><strong>Language:</strong> ${data.Language}</p>

                <p><strong>Runtime:</strong> ${data.Runtime}</p>

                <p><strong>IMDb Rating:</strong>  ${data.imdbRating}</p>

                <p><strong>Actors:</strong> ${data.Actors}</p>

                <p><strong>Director:</strong> ${data.Director}</p>

                <p><strong>Plot:</strong> ${data.Plot}</p>

            </div>

        </div>

        `;

    }

    catch(error){

        result.innerHTML="<h2 class='error'>Something went wrong.</h2>";

    }

}