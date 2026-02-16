import {useState,useEffect,useRef} from 'react'
import MovieList from '../components/MovieList'
export default function Home() {
const [movies, setMovies] = useState([])
const [loading, setLoading] = useState(false)
const inputRef = useRef()

    useEffect(() => {
        const fetchMovies = async (query) => {
            setLoading(true)
            const response = await fetch(`http://www.omdbapi.com/?apikey=d2199f20&s=${query}`)//user input search query
            const data = await response.json()
            console.log(data);//for debugging{important}
            setMovies(data.Search || [])//if no movies found, set to empty array
            setLoading(false)
        }
        fetchMovies("Avengers")//default search
    }, [])


    const handleSearch = (e) => {
        e.preventDefault()
        const query = inputRef.current.value.trim()
        if(query){
            const fetchMovies = async (query) => {
                const response = await fetch(`http://www.omdbapi.com/?apikey=d2199f20&s=${query}`)
                const data = await response.json()
                console.log(data);
                setMovies(data.Search || [])
            }
            fetchMovies(query)
        }
    }

  return (
    <div className="home">
		<form onSubmit={handleSearch}>
			<input ref={inputRef} className="searchInput" placeholder="Search for a movie..."/>
			<button type="submit">Search 🔎</button>
		</form>
        {loading ? <p>Loading...</p> : movies.length > 0 ? <p>Found {movies.length} movies</p> : <p>No movies found.</p>}
        <MovieList movies={movies}/>
	</div>
  )
}