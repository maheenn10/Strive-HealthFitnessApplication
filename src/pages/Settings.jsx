import { useNavigate } from "react-router-dom";
import PageHeader from "../components/ui/Header";
import BottomNav from "../components/ui/Navbar-mobile";
import Dropdown from "../components/ui/Dropdown";
import "./Settings.css";
//VERY IMPORTANT console logs value are just dummy value aka no meaning just a name for now
//update to the supposed value in DB yeah
//

function Settings() {
    const navigate = useNavigate();

    const settingsItems = [
        {
            label: 'Notifications',
            icon: 'fa-solid fa-bell',
            children: [
                {
                    label: 'Receive notifications for streaks',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Streak notif:', value),
                    
                },
                {
                    label: 'Receive notifications for reminders',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Reminder notif:', value),
                    
                },
                {
                    label: 'Receive notifications for friends',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Friend notif:', value),
                    
                },
            ]
        },
        {
            label: 'Access',
            icon: 'fa-solid fa-gear',
            children: [
                {
                    label: 'Allow user to share location',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Location access:', value)
                
                },
                {
                    label: 'Allow user to share photos',
                    type: 'toggle',
                    defaultValue: false,
                    onChange: (value) => console.log('Photos access:', value)
                }
            ]
        },
        {
            label: 'Devices',
            icon: 'fa-solid fa-laptop',
            children: [
                {
                    label: 'Google Pixel Watch 2',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity:', value)
                },
                {
                    label: 'Apple iPhone 15 Pro',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity status:', value)
                },
                {
                    label: 'MacBook Air 13-inch (M4)',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity status:', value)
                }
            ]
        },
        {
            label: 'Display Settings',
            icon: 'fa-solid fa-mobile',
            children: [
                {
                    label: 'Google Pixel Watch 2',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity:', value)
                },
                {
                    label: 'Apple iPhone 15 Pro',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity status:', value)
                },
                {
                    label: 'MacBook Air 13-inch (M4)',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity status:', value)
                }
            ]
        },
        {
            label: 'Socials',
            icon: 'fa-solid fa-user-group',
            children: [
                {
                    label: 'Allow automatic approbal of friend requests',
                    type: 'toggle',
                    defaultValue: true,
                    onChange: (value) => console.log('Activity status:', value)
                }
            ]
            
        },
        {
            label: 'Help & Support',
            icon: 'fa-solid fa-circle-question',
            onClick: () => console.log('Help clicked') //would be funny if this redirecred user to github readme lol
        },
        {
            label: 'Log Out',
            icon: 'fa-solid fa-arrow-right-from-bracket',
            onClick: () => {
                // Handle logout
                console.log('Logging out...');
                navigate('/login');
            }
        }
    ];

    return (
        <div className="Settings">
            <PageHeader title="Settings" showProfileIcon={false} />
            <div className="Account">
                <p>Your account</p>
                <button 
                    className="account-item-container" 
                    onClick={() => navigate('/settings')}
                    aria-label="Open Account Centre"
                    >
                        <div className="account-content-left">
                            <i className="fa-solid fa-user"></i> 
                            <div className="account-text-group">
                                <span className="account-title">Account Centre</span>
                                <span className="account-subtitle">Password, security, personal details</span>
                            </div>
                        </div>
                </button>
            </div>
            <div className="settings-content">
                <p>Personalize</p>
                <Dropdown items={settingsItems} />
            </div>
            
            <BottomNav />
        </div>
    );
}

export default Settings;