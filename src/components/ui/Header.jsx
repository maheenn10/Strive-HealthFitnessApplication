import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";
import { TabArr } from "./navConfigMobile";

function Header({ title, showProfileIcon = true, onProfileClick }) {
    const [currentDate, setCurrentDate] = useState(showDate(new Date()));
    const [profileImage, setProfileImage] = useState(null);
    const navigate = useNavigate();

    const profileTab = TabArr.find(tab => tab.route === '/settings');

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDate(showDate(new Date()));
        }, 60000); // Updates every minute

        // Load profile image from localStorage
        const loadProfileImage = () => {
            const savedImage = localStorage.getItem('userProfileImage');
            setProfileImage(savedImage);
        };

        loadProfileImage();

        window.addEventListener('profileImageUpdate', loadProfileImage);

        return () => {
            clearInterval(interval);
            window.removeEventListener('profileImageUpdate', loadProfileImage);
        };
    }, []);

    const handleProfileClick = () => {
        if (onProfileClick) {
            onProfileClick();
        } else if (profileTab) {
            navigate(profileTab.route);
        }
    };

    return (
        <header className="header-container">
            <div className="header-text-stack">
                <div className="header-date">{currentDate}</div>
                <h1 className="header-title">{title}</h1>
            </div>
            
            {showProfileIcon && profileTab && (
                <button 
                    className="profile-button" 
                    onClick={handleProfileClick}
                    aria-label="Profile"
                >
                    {profileImage ? (
                        <img 
                            src={profileImage} 
                            alt="Profile" 
                            className="profile-image" 
                        />
                    ) : (
                        <i className={profileTab.icon}></i>
                    )}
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