import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
//import { useState } from "react"
 import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetails from './components/MovieDetails'

function App() {

  return (
    <Router>
	<Routes>
		<Route path="/" element={<Home />} />
		<Route path="/movie/:id" element={<MovieDetails />} />
		
	</Routes>
    
	</Router>)
}

export default App
