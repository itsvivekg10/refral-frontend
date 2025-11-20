import React from "react";
import "./NavBar.css";

const NavBar = ({flag,setFlag}) => {
    function openDailouge(){
        console.log("clicked")
        setFlag(!flag)
    }
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo Section */}
        <div className="nav-logo">
          <h2>Referral<span>Hub</span></h2>
        </div>

        {/* Right Side Button */}
        <div className="nav-right">
          <button className="refer-btn" onClick={openDailouge}>+ Refer Candidate</button>
        </div>

      </div>
    </nav>
  );
};

export default NavBar;
