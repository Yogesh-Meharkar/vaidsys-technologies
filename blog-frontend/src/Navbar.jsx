import React from "react";

export default function Navbar(){
  return(
    <div className="navbar container">
      <div className="logo">Blogify</div>

      <div className="nav-links">
        <span>Home</span>
        <span>Blogs</span>
        <span>About</span>
      </div>
    </div>
  );
}