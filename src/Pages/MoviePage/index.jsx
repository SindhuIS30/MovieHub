// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import YouTube from "react-youtube";
// import "./index.css";

// const MoviePage = () => {
//   const [specificMovie, setSpecificMovie] = useState({});
//   const [trailer, setTrailer] = useState([]);
//   const { id } = useParams();
//   const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

//   const opts = {
//     height: "390",
//     width: "640",
//     playerVars: {
//       autoplay: 1,
//     },
//   };

//   useEffect(() => {
//     fetch(
//       `https://api.themoviedb.org/3/movie/${id}?api_key=953ab2035c38094c774a93d1f4478f0b&language=en-US`
//     )
//       .then((res) => res.json())
//       .then((d) => setSpecificMovie(d));
//   }, [id]);

//   function fetchTrailer(id) {
//     fetch(
//       `https://api.themoviedb.org/3/movie/${id}/videos?api_key=953ab2035c38094c774a93d1f4478f0b`
//     )
//       .then((res) => res.json())
//       .then((data) => setTrailer(data.results[0].key));
//   }

//   return (
//     <div className="movie-container">
//       <div className="movie-images">
//         <img
//           src={`${IMAGE_BASE_URL}${specificMovie.backdrop_path}`}
//           alt={specificMovie.original_title}
//         />
//       </div>
//       <div className="movie-details">
//         <h1>{specificMovie.original_title}</h1>
//         <p>{specificMovie.overview}</p>
//         <ul>
//           <li>
//             <strong>Release Date:</strong> {specificMovie.release_date}
//           </li>
//           <li>
//             <strong>Rating:</strong> {specificMovie.vote_average}
//           </li>
//           <li>
//             <strong>Genres:</strong>{" "}
//             {specificMovie.genres?.map((genre) => genre.name).join(", ")}
//           </li>
//           <button onClick={() => fetchTrailer(id)}>Watch Trailer</button>
//         </ul>
//       </div>
//       <div className="movie-trailer">
//         //<YouTube videoId={trailer} opts={opts} />
//       </div>
//     </div>
//   );
// };

// export default MoviePage;

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import YouTube from "react-youtube";
import "./index.css";

const MoviePage = () => {
  const [specificMovie, setSpecificMovie] = useState({});
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const { id } = useParams();

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  const opts = {
    height: "400",
    width: "800",
    playerVars: {
      autoplay: 1,
    },
  };

  // Fetch details, cast, recommendations
  useEffect(() => {
    // Movie details
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=953ab2035c38094c774a93d1f4478f0b&language=en-US`
    )
      .then((res) => res.json())
      .then((d) => setSpecificMovie(d));

    // Cast
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=953ab2035c38094c774a93d1f4478f0b`
    )
      .then((res) => res.json())
      .then((data) => setCast(data.cast.slice(0, 6))); // top 6 actors

    // Recommendations
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=953ab2035c38094c774a93d1f4478f0b&language=en-US`
    )
      .then((res) => res.json())
      .then((data) => setRecommendations(data.results.slice(0, 6)));
  }, [id]);

  // Fetch trailer
  function fetchTrailer(movieId) {
    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=953ab2035c38094c774a93d1f4478f0b`
    )
      .then((res) => res.json())
      .then((data) => setTrailer(data.results[0]?.key));
  }

  return (
<div className="movie-container">

  {/* First Row: Poster + Details + Trailer */}
  <div className="movie-top">
    {/* Poster */}
    <div className="movie-images">
      <img
        src={`${IMAGE_BASE_URL}${specificMovie.poster_path}`}
        alt={specificMovie.original_title}
      />
    </div>

    {/* Details */}
    <div className="movie-details">
      <h1>{specificMovie.original_title}</h1>
      <p>{specificMovie.overview}</p>
      <ul>
        <li>
          <strong>Release Date:</strong> {specificMovie.release_date}
        </li>
        <li>
          <strong>Rating:</strong> {specificMovie.vote_average}
        </li>
        <li>
          <strong>Genres:</strong>{" "}
          {specificMovie.genres?.map((g) => g.name).join(", ")}
        </li>
      </ul>
      <button onClick={() => fetchTrailer(id)}>Watch Trailer</button>
    </div>

    {/* Trailer */}
    <div className="movie-trailer">
      {trailer && <YouTube videoId={trailer} opts={opts} />}
    </div>
  </div>

  {/* Cast Row */}
  <div className="movie-cast">
    <h2>Cast</h2>
    <div className="cast-list">
      {cast.map((actor) => (
        <div key={actor.id} className="cast-card">
          <img
            src={
              actor.profile_path
                ? `${IMAGE_BASE_URL}${actor.profile_path}`
                : "https://via.placeholder.com/150x220?text=No+Image"
            }
            alt={actor.name}
          />
          <p>{actor.name}</p>
          <span>as {actor.character}</span>
        </div>
      ))}
    </div>
  </div>

  {/* Recommendations Row */}
  <div className="movie-recommendations">
    <h2>Recommended Movies</h2>
    <div className="recommendation-list">
      {recommendations.map((rec) => (
        <Link
          key={rec.id}
          to={`/movie/${rec.id}`}
          className="recommendation-card"
        >
          <img
            src={
              rec.poster_path
                ? `${IMAGE_BASE_URL}${rec.poster_path}`
                : "https://via.placeholder.com/150x220?text=No+Image"
            }
            alt={rec.title}
          />
          <p>{rec.title}</p>
        </Link>
      ))}
    </div>
  </div>
</div>


  );
};

export default MoviePage;
