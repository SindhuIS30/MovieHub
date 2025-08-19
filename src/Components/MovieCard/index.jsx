import React, { useState } from "react";
import "./index.css";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import LazyLoad from "react-lazyload";

const MovieCard = ({ children }) => <div className="movie-card">{children}</div>;

MovieCard.Poster = ({ src, alt, onClick }) => {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const [loading, setLoading] = useState(true);
  return (
    <LazyLoad height={220} offset={100} once>
    
    <div className="poster-container">
        {loading && <div className="poster-loader"></div>}
        <img
          src={`${IMAGE_BASE_URL}${src}`}
          alt={alt}
          className={`movie-poster ${loading ? "hidden" : "visible"}`}
          onClick={onClick}
          onLoad={() => setLoading(false)}
        />
      </div>
    </LazyLoad>
  );
};

MovieCard.Title = ({ children }) => <h2 className="movie-title">{children}</h2>;
MovieCard.Year = ({ children }) => <p className="movie-year">{children}</p>;

MovieCard.Rating = ({ rating }) => (
  <div className="movie-rating">
    {Array(5)
      .fill(0)
      .map((_, i) => (
        <FaStar key={i} color={i < rating ? "gold" : "gray"} />
      ))}
  </div>
);

MovieCard.Description = ({ children }) => {
  const [showModal, setShowModal] = useState(false);
  const text = typeof children === "string" ? children : String(children);
  const words = text.split(" ");
  const shortDescription =
    words.slice(0, 6).join(" ") + (words.length > 6 ? "..." : "");

  return (
    <div className="movie-description-container">
      <p>
        {shortDescription}
        {words.length > 6 && (
          <button className="read-more-btn" onClick={() => setShowModal(true)}>
            Read More
          </button>
        )}
      </p>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Movie Description</h2>
            <p>{text}</p>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

MovieCard.Wishlist = () => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  return (
    <div className="wishlist-icon" onClick={() => setIsWishlisted(!isWishlisted)}>
      {isWishlisted ? <FaHeart color="red" /> : <FaRegHeart />}
    </div>
  );
};

export default MovieCard;


// import "./index.css";

// const MovieCard = ({ children }) => {
//   return <div className="movie-card">{children}</div>;
// };

// MovieCard.Poster = ({ src, alt }) => {
//   const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
//   return (
//     <img
//       onClick={() => navigate}
//       src={`${IMAGE_BASE_URL}${src}`}
//       alt={alt}
//       className="movie-poster"
//     />
//   );
// };

// MovieCard.Title = ({ children }) => {
//   return <h2 className="movie-title">{children}</h2>;
// };

// MovieCard.Year = ({ children }) => <p className="movie-year">{children}</p>;

// MovieCard.Description = ({ children }) => (
//   <p className="movie-description">{children}...</p>
// );

// MovieCard.Rating = ({ children }) => (
//   <div className="movie-rating">
//     <strong>Rating: </strong>
//     {children}/10
//   </div>
// );

// export default MovieCard;