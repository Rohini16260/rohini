import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  const age = 20;

  return (
    <div className="container">

      <h1> My Practice App</h1>

     
      <h2>{age >= 18 ? "Adult" : "Minor"}</h2>

     
      {loading && <h2>Loading...</h2>}
      <button className="btn" onClick={() => setLoading(false)}>
        Stop Loading
      </button>

     
      <h2>{isLoggedIn ? "Welcome User " : "Please Login "}</h2>

      <button
        className={`btn ${isLoggedIn ? "logout" : ""}`}
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>

     
      {isLoggedIn && <p>You are successfully logged in ✅</p>}

    </div>
  );
}

export default App;