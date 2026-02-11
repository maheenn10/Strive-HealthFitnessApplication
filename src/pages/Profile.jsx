import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar_Mobile from "../components/ui/Navbar-mobile";
import "./Profile.css";

function Profile() {
    const navigate = useNavigate();
    const [profileImage, setProfileImage] = useState(null);
    const [profileData, setProfileData] = useState({
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '1990-04-01',
        gender: 'Male',
        weight: '68',
        height: '172'
    });
    const [isEditing, setIsEditing] = useState(null);

    useEffect(() => {
        // Load saved profile image
        const savedImage = localStorage.getItem('userProfileImage');
        if (savedImage) {
            setProfileImage(savedImage);
        }

        // Load saved profile data
        const savedData = localStorage.getItem('userProfileData');
        if (savedData) {
            setProfileData(JSON.parse(savedData));
        }
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const imageData = reader.result;
                setProfileImage(imageData);
                localStorage.setItem('userProfileImage', imageData);
                window.dispatchEvent(new Event('profileImageUpdate'));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFieldEdit = (field) => {
        setIsEditing(field);
    };

    const handleFieldChange = (field, value) => {
        setProfileData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFieldSave = () => {
        localStorage.setItem('userProfileData', JSON.stringify(profileData));
        setIsEditing(null);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        const month = months[date.getMonth()];
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    };

    return (
        <div className="Profile">
            {/* Header */}
            <div className="profile-header">
                <h1 className="profile-title">Account</h1>
                <button className="back-button" onClick={() => navigate(-1)}>
                    <i className="fa-solid fa-chevron-left"></i>
                </button>
            </div>

            {/* Profile Picture Section */}
            <div className="profile-picture-section">
                <div className="profile-picture-container">
                    {profileImage ? (
                        <img src={profileImage} alt="Profile" className="profile-picture-large" />
                    ) : (
                        <div className="profile-picture-placeholder-large">
                            <i className="fa-solid fa-user"></i>
                        </div>
                    )}
                </div>
                
                <label htmlFor="profile-upload" className="camera-button">
                    <i className="fa-solid fa-camera"></i>
                </label>
                
                <input
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                />
            </div>

            {/* Profile Information Card */}
            <div className="profile-info-card">
                <div className="profile-info-content">
                    {/* Name Field */}
                    <ProfileField
                        label="Name"
                        value={`${profileData.firstName} ${profileData.lastName}`}
                        isEditing={isEditing === 'name'}
                        onEdit={() => handleFieldEdit('name')}
                        onSave={handleFieldSave}
                        renderEditContent={() => (
                            <div className="name-edit-container">
                                <input
                                    type="text"
                                    className="profile-input"
                                    placeholder="First Name"
                                    value={profileData.firstName}
                                    onChange={(e) => handleFieldChange('firstName', e.target.value)}
                                    autoFocus
                                />
                                <input
                                    type="text"
                                    className="profile-input"
                                    placeholder="Last Name"
                                    value={profileData.lastName}
                                    onChange={(e) => handleFieldChange('lastName', e.target.value)}
                                />
                            </div>
                        )}
                    />

                    {/* Date of Birth Field */}
                    <ProfileField
                        label="Date of Birth"
                        value={formatDate(profileData.dateOfBirth)}
                        isEditing={isEditing === 'dateOfBirth'}
                        onEdit={() => handleFieldEdit('dateOfBirth')}
                        onSave={handleFieldSave}
                        renderEditContent={() => (
                            <input
                                type="date"
                                className="profile-input"
                                value={profileData.dateOfBirth}
                                onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                                autoFocus
                            />
                        )}
                    />

                    {/* Gender Field */}
                    <ProfileField
                        label="Gender"
                        value={profileData.gender}
                        isEditing={isEditing === 'gender'}
                        onEdit={() => handleFieldEdit('gender')}
                        onSave={handleFieldSave}
                        renderEditContent={() => (
                            <select
                                className="profile-select"
                                value={profileData.gender}
                                onChange={(e) => handleFieldChange('gender', e.target.value)}
                                autoFocus
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Non-binary">Non-binary</option>
                                <option value="Prefer not to say">Prefer not to say</option>
                            </select>
                        )}
                    />

                    {/* Weight Field */}
                    <ProfileField
                        label="Weight"
                        value={`${profileData.weight}kg`}
                        isEditing={isEditing === 'weight'}
                        onEdit={() => handleFieldEdit('weight')}
                        onSave={handleFieldSave}
                        renderEditContent={() => (
                            <div className="input-with-unit">
                                <input
                                    type="number"
                                    className="profile-input"
                                    value={profileData.weight}
                                    onChange={(e) => handleFieldChange('weight', e.target.value)}
                                    autoFocus
                                />
                                <span className="unit-label">kg</span>
                            </div>
                        )}
                    />

                    {/* Height Field */}
                    <ProfileField
                        label="Height"
                        value={`${profileData.height}cm`}
                        isEditing={isEditing === 'height'}
                        onEdit={() => handleFieldEdit('height')}
                        onSave={handleFieldSave}
                        renderEditContent={() => (
                            <div className="input-with-unit">
                                <input
                                    type="number"
                                    className="profile-input"
                                    value={profileData.height}
                                    onChange={(e) => handleFieldChange('height', e.target.value)}
                                    autoFocus
                                />
                                <span className="unit-label">cm</span>
                            </div>
                        )}
                        isLast={true}
                    />
                </div>
            </div>

            <Navbar_Mobile />
        </div>
    );
}

// Reusable Profile Field Component
function ProfileField({ label, value, isEditing, onEdit, onSave, renderEditContent, isLast }) {
    return (
        <div className={`profile-field ${isLast ? 'profile-field-last' : ''}`}>
            <div className="profile-field-label">{label}</div>
            
            {isEditing ? (
                <div className="profile-field-edit">
                    {renderEditContent()}
                    <button className="save-button" onClick={onSave}>
                        <i className="fa-solid fa-check"></i>
                    </button>
                </div>
            ) : (
                <div className="profile-field-value" onClick={onEdit}>
                    <span className="value-text">{value}</span>
                    <i className="fa-solid fa-chevron-right chevron-icon"></i>
                </div>
            )}
        </div>
    );
}

export default Profile;