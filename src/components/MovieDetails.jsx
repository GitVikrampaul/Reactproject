import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'


function MovieDetails() {
    const { id } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function fetchMovieDetails() {
            setLoading(true)
            const response = await fetch(`http://www.omdbapi.com/?apikey=d2199f20&i=${id}`)
            const data = await response.json()
            setMovie(data)
            setLoading(false)
        }
        fetchMovieDetails()
    }, [id])
    if (loading) {
        return <p>Loading...</p>
    }

  return (
    	<div className="movie-detail">
		<h2>{movie?.Title || "Movie Details"}</h2>
		<img alt={movie?.Title || "Movie"} src={movie?.Poster || "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"}/>
		<p><strong>Genre:</strong> {movie?.Genre || "N/A"}</p>
		<p><strong>Released:</strong> {movie?.Released || "N/A"}</p>
		<p><strong>Plot:</strong> {movie?.Plot || "No plot available."}</p>
	</div>

  )
}

export default MovieDetails
