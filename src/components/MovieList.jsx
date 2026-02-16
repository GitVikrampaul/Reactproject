import MovieCards from "./MovieCards";  
function MovieList({movies}) {
    if(movies.length === 0){
        return <p>No movies found.</p>
    }
  return (
    		<div className="movie-list">
            {movies.map(movie => (
                <MovieCards key={movie.imdbID} movie={movie}/>//pass movie data as props to MovieCards component
            ))}
		</div>

  )
}

export default MovieList;
