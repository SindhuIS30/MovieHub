import React, { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import MoviePage from "./Pages/MoviePage";
import Contact from "./Pages/Contact";
import Login from './Pages/Login';
import Register from  './Pages/Register';
import "./index.css";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const API_KEY = "953ab2035c38094c774a93d1f4478f0b";
  const BASE_URL = "https://api.themoviedb.org/3/";

  async function fetchMovies() {
    try {
      const params = {
        api_key: API_KEY,
        page: currentPage,
        query: search || undefined,
      };

      const url = search ? `${BASE_URL}search/movie` : `${BASE_URL}discover/movie`;
      const response = await axios.get(url, { params });

      setMovies(response.data.results);
      setTotalPages(response.data.total_pages);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, [search, currentPage]); // Removed `movies` from dependencies to prevent infinite loops

  function handleNext() {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }

  function handlePrev() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              movies={movies}
              handleNext={handleNext}
              handlePrev={handlePrev}
              currentPage={currentPage}
              totalPages={totalPages}
            />
          } 
        />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route  path="/register" element={<Register/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
