import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import profilePic from "./images/profile.jpg"; 

function App() {
  const name = "Adithya V Anil";
  const description = "A passionate learner exploring the world of React and web development.";
  const externalImage = "https://wallpaperaccess.com/full/3909258.jpg";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="profile-card text-center shadow-lg p-4">
        <h2 className="mb-3">{name}</h2>
        <p>{description}</p>

        <img src={profilePic} alt="Profile" className="img-fluid mb-3" style={{ width: "200px", borderRadius: "50%" }}/>

        <img src={externalImage} alt="React Logo" className="img-fluid" style={{ width: "120px" }} />
      </div>
    </div>
  );
}

export default App;

