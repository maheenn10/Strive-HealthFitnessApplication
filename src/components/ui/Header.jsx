import { useState, useEffect } from "react";
import "./Header.css";

function Header({ title, showProfileIcon = true, onProfileClick }) {
    const [currentDate, setCurrentDate] = useState(showDate(new Date()));

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDate(showDate(new Date()));
        }, 60000); //aka time updates every minute cuz 6000 miliseconds = 1 min

        return () => clearInterval(interval);
    }, []);

    return (
        <header className="header-container">
            <div className="header-text-stack">
                <div className="header-date">{currentDate}</div>
                <h1 className="header-title">{title}</h1>
            </div>
            
            {showProfileIcon && (
                <button 
                    className="profile-button" 
                    onClick={onProfileClick}
                    aria-label="Profile"
                >
                    <i className="fa-solid fa-user"></i> 
                </button>
            )}
        </header>
    );
}

function showDate(date) {
    const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
    const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    
    return `${DAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

export default Header;