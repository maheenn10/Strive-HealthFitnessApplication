import { useState, useRef, useEffect } from 'react';
import './Dropdown.css';
//realized the menu doesn auto collapse when clicking on another one, will deal with it later
function Dropdown({ items }) {
    return (
        <div className="dropdown-container">
            {items.map((item, index) => (
                <MenuItem key={index} item={item} />
            ))}
        </div>
    );
}

function MenuItem({ item }) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    if (item.children) {
        return (
            <div className="menu-item-container" ref={dropdownRef}>
                <button
                    className="menu-item"
                    onClick={() => setOpen(!open)}
                >
                    <div className="menu-item-left">
                        <div className="menu-icon">
                            <i className={item.icon}></i>
                        </div>
                        <div className="menu-label">
                            {item.label}
                        </div>
                    </div>
                    <div className="menu-arrow">
                        <i className={`fa-solid fa-chevron-${open ? 'up' : 'down'}`}></i>
                    </div>
                </button>

                {open && (
                    <div className="dropdown-menu">
                        {item.children.map((child, index) => (
                            <DropdownItem key={index} item={child} />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <button
            className="menu-item"
            onClick={item.onClick}
        >
            <div className="menu-item-left">
                <div className="menu-icon">
                    <i className={item.icon}></i>
                </div>
                <div className="menu-label">
                    {item.label}
                </div>
            </div>
            {item.rightContent && (
                <div className="menu-item-right">
                    {item.rightContent}
                </div>
            )}
        </button>
    );
}

function DropdownItem({ item }) {
    if (item.type === 'toggle') {
        return <ToggleItem item={item} />;
    }

    return (
        <button
            className="dropdown-item"
            onClick={item.onClick}
        >
            <div className="dropdown-item-left">
                {item.icon && (
                    <div className="dropdown-icon">
                        <i className={item.icon}></i>
                    </div>
                )}
                <span className="dropdown-label">{item.label}</span>
            </div>
            {item.rightContent && (
                <div className="dropdown-item-right">
                    {item.rightContent}
                </div>
            )}
        </button>
    );
}

function ToggleItem({ item }) {
    const [enabled, setEnabled] = useState(item.defaultValue || false);

    const handleToggle = () => {
        const newValue = !enabled;
        setEnabled(newValue);
        if (item.onChange) {
            item.onChange(newValue);
        }
    };

    return (
        <div className="dropdown-item toggle-item">
            <div className="dropdown-item-left">
                {item.icon && (
                    <div className="dropdown-icon">
                        <i className={item.icon}></i>
                    </div>
                )}
                <span className="dropdown-label">{item.label}</span>
            </div>
            <label className="toggle-switch">
                <input
                    type="checkbox"
                    checked={enabled}
                    onChange={handleToggle}
                />
                <span className="toggle-slider"></span>
            </label>
        </div>
    );
}

export default Dropdown;