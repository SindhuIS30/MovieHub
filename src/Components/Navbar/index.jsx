// import React, { useState } from "react";
// import "./index.css";
// import { Link } from "react-router-dom";

// const Navbar = ({search , setSearch}) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="logo">MyWebsite</div>
//       <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
//         &#9776;
//       </div>
//       <ul className={isOpen ? "nav-links open" : "nav-links"}>
//         <li><input
//             className='searchBox'
//             placeholder="Search Movies"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           /></li>
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/about">About</Link></li>
//         <li><Link to="/contact">Contact</Link></li>
//         <li><Link to="/login">Login/Register</Link></li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from "react";
import "./index.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ search, setSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null); // store logged-in user

  const navigate = useNavigate();

  useEffect(() => {
    // Load user info from localStorage if available
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setIsProfileOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">Movie<span style={{color:'yellow'}}>Hub</span></div>

      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        &#9776;
      </div>

      <ul className={isOpen ? "nav-links open" : "nav-links"}>
        <li>
          <input
            className="searchBox"
            placeholder="Search Movies"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </li>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>

        {!user ? (
          <li>
            <Link to="/login">Login/Register</Link>
          </li>
        ) : (
          <li className="profile-menu">
            <button
              className="profile-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              👤 {user.name}
            </button>

            {/* Sidebar */}
            <div className={`profile-sidebar ${isProfileOpen ? "open" : ""}`}>
              <button
                className="close-btn"
                onClick={() => setIsProfileOpen(false)}
              >
                ✖
              </button>
              <ul>
                <li>
                  <Link to="/profile" onClick={() => setIsProfileOpen(false)}>
                   <p>Hi ! {user.name}</p>
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" onClick={() => setIsProfileOpen(false)}>
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/history" onClick={() => setIsProfileOpen(false)}>
                    History
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
