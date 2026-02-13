import { useState } from "react";
import "./FoodEntry.css";

function FoodEntry({ label, icon, entries, onAddEntry, onRemoveEntry, isCustom }) {
    const [isOpen, setIsOpen] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [customLabel, setCustomLabel] = useState(label);
    const [newEntry, setNewEntry] = useState({
        name: '',
        calories: '',
        protein: '',
        image: null
    });

    const totalCalories = entries.reduce((sum, entry) => sum + (entry.calories || 0), 0);

    const handleAddEntry = () => {
        if (newEntry.name && newEntry.calories) {
            onAddEntry({
                ...newEntry,
                calories: parseFloat(newEntry.calories),
                protein: parseFloat(newEntry.protein) || 0,
                customLabel: isCustom ? customLabel : undefined
            });
            setNewEntry({ name: '', calories: '', protein: '', image: null });
            setShowAddForm(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewEntry({ ...newEntry, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="food-entry-container">
            <div className="food-entry-header" onClick={() => setIsOpen(!isOpen)}>
                <div className="entry-header-left">
                    <i className={icon}></i>
                    {isCustom ? (
                        <input
                            type="text"
                            value={customLabel}
                            onChange={(e) => setCustomLabel(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="custom-label-input"
                            placeholder="Custom label"
                        />
                    ) : (
                        <span className="entry-label">{label}</span>
                    )}
                </div>
                <div className="entry-header-right">
                    <i className={`fa-solid fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
                </div>
            </div>

            {isOpen && (
                <div className="food-entry-content">
                    {entries.map((entry, index) => (
                        <div key={index} className="food-item">
                            <div className="food-item-left">
                                {entry.image ? (
                                    <img src={entry.image} alt={entry.name} className="food-image" />
                                ) : (
                                    <div className="food-image-placeholder"></div>
                                )}
                                <div className="food-item-info">
                                    <div className="food-name">{entry.name}</div>
                                    <div className="food-stats">
                                        <span>{entry.calories} kCal</span>
                                        <span className="dot">•</span>
                                        <span>{entry.protein}g</span>
                                    </div>
                                </div>
                            </div>
                            <button className="delete-button" onClick={() => onRemoveEntry(index)}>
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    ))}

                    {showAddForm ? (
                        <div className="add-food-form">
                            <div className="form-row">
                                <label htmlFor={`image-${label}`} className="image-upload-label">
                                    {newEntry.image ? (
                                        <img src={newEntry.image} alt="Preview" className="image-preview" />
                                    ) : (
                                        <div className="image-upload-placeholder">
                                            <i className="fa-solid fa-camera"></i>
                                        </div>
                                    )}
                                </label>
                                <input
                                    id={`image-${label}`}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    style={{ display: 'none' }}
                                />
                                <input
                                    type="text"
                                    placeholder="Food name"
                                    value={newEntry.name}
                                    onChange={(e) => setNewEntry({ ...newEntry, name: e.target.value })}
                                    className="food-input"
                                />
                            </div>
                            <div className="form-row">
                                <input
                                    type="number"
                                    placeholder="Calories"
                                    value={newEntry.calories}
                                    onChange={(e) => setNewEntry({ ...newEntry, calories: e.target.value })}
                                    className="food-input small"
                                />
                                <input
                                    type="number"
                                    placeholder="Protein (g)"
                                    value={newEntry.protein}
                                    onChange={(e) => setNewEntry({ ...newEntry, protein: e.target.value })}
                                    className="food-input small"
                                />
                            </div>
                            <div className="form-actions">
                                <button onClick={() => setShowAddForm(false)} className="cancel-button">
                                    Cancel
                                </button>
                                <button onClick={handleAddEntry} className="save-button">
                                    Add
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button className="add-entry-button" onClick={() => setShowAddForm(true)}>
                            <i className="fa-solid fa-plus"></i>
                            Add Entry
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

export default FoodEntry;