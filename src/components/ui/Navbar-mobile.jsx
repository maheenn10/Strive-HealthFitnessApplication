import { useNavigate, useLocation } from "react-router-dom";
import { TabArr } from "./navConfigMobile";
import "./Navbar-Mobile.css";
import React from "react";

function Navbar_Mobile() {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (route) => location.pathname === route;

    // Filter to only show items where showInNav is true
    const visibleTabs = TabArr.filter(tab => tab.showInNav);

    return (
        <nav className="navbar">
            {visibleTabs.map((tab, index) => {
                const active = isActive(tab.route);
                const iconClass = active ? `${tab.type} ${tab.icon}` : tab.iconInactive;
                
                return (
                    <button
                        key={index}
                        className={`nav-item ${active ? 'active' : ''}`}
                        onClick={() => navigate(tab.route)}
                        aria-label={tab.label}
                    >
                        <i className={iconClass}></i>
                        <span className="nav-label">{tab.label}</span>
                    </button>
                );
            })}
        </nav>

    );
}

export default Navbar_Mobile;