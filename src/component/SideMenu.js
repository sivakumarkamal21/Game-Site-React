import React, { useState } from "react";
import "./sideMenu.css";
import NavlistData from "../data/NavlistData";
import NavListItem from "./NavListItem";

const SideMenu = ({ active }) => {
  const [navData, setNavData] = useState(NavlistData);
  return (
    <div className={`sideMenu ${active ? "active" : undefined}`}>
      <a href="#" className="logo">
        <i className="bi bi-controller"></i>
        <span className="brand"> play </span>
      </a>
      <ul className="nav">
        {navData.map((item) => (
          <NavListItem key={item.id} item={item} />
        ))}
      </ul>
      <ul className="social">
        <li>
          <a href="#">
            <i className="bi bi-meta"></i>
          </a>
        </li>
        <li>
          <a href="#">
            <i className="bi bi-twitter"></i>
          </a>
        </li>
        <li>
          <a href="#">
            <i className="bi bi-youtube"></i>
          </a>
        </li>
        <li>
          <a href="#" className="share">
            <i className="bi bi-share"></i>
          </a>
        </li>
      </ul>
    </div>
  );
};

export default SideMenu;
