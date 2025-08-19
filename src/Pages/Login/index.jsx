// import React,{useState} from 'react';
// import './index.css';
// import { Link } from "react-router-dom";

// const index = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email || !password) {
//       setError("Email and password are required!");
//       return;
//     }
//     setError("");
//     console.log("Logging in with", email, password);
   
//   };

//   return (
//     <div className='body'>
//     <div className="container">
//       <div className="box">
//         <h2 className='head'>LogIn</h2>
//         {error && <p className="text-red-500 text-sm text-center">{error}</p>}
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label className="mail">Email</label><br/>
//             <input
//               type="email"
//               className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>
//           <div className="mb-4">
//             <label className="pass">Password</label><br/>
//             <input
//               type="password"
//               className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>
//           <button
//             type="submit"
//             className="submitbtn"
//           >
//             Login
//           </button>
//           <p>Dont have account?</p>
//           <li><Link to="/register">Register</Link></li>
//         </form>
//       </div>
//     </div>
//     </div>
//   )
// }

// export default index
import React, { useState } from 'react';
import './index.css';
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email and password are required!");
      return;
    }
    setError("");

    // Mock login: in real app, replace with API call
    const name = email.split('@')[0]; // Use email prefix as name
    localStorage.setItem("loggedInUser", JSON.stringify({ name, email }));

    console.log("Logged in:", { name, email });

    // Redirect to home
    navigate('/');
  };

  return (
    <div className='body'>
      <div className="container">
        <div className="box">
          <h2 className='head'>LogIn</h2>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="mail">Email</label><br/>
              <input
                type="email"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="pass">Password</label><br/>
              <input
                type="password"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="submitbtn"
            >
              Login
            </button>
            <p>Don't have an account?</p>
            <li><Link to="/register">Register</Link></li>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login;
