import React from "react";
import "./header.css";
import userImg from "../images/wb1.jpg";

const Header = ({ ToggleActive }) => {
  return (
    <header>
      <a href="#" className="menu" onClick={ToggleActive}>
        <i class="bi bi-filter"></i>
      </a>
      <div className="useItems">
        <a href="#" className="icon">
          <i className="bi bi-bag"></i>
          <span className="bag">0</span>
        </a>
        <div className="Avatar">
          <a href="#">
            <img src={userImg} alt="user Image" />
          </a>
          <div className="user">
            <span>User Name</span>
            <a href="#">View profile</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
