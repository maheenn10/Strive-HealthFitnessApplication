import { useState, useEffect } from "react";
import Header from "../components/ui/Header";
import FoodMetricDashboard from "../components/ui/Food/FoodMetricDashboard";
import FoodEntry from "../components/ui/Food/FoodEntry";
import DateNavigator from "../components/ui/Food/DateNavigator";
import "./Food.css";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

function Food() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [foodEntries, setFoodEntries] = useState({});
    const [userGoals, setUserGoals] = useState({
        calories: 1780,
        protein: 120,
        caloriesBurnt: 410
    });

    // Load food entries from localStorage on mount
    useEffect(() => {
        const savedEntries = localStorage.getItem('foodEntries');
        if (savedEntries) {
            setFoodEntries(JSON.parse(savedEntries));
        }
    }, []);

    // Save food entries to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('foodEntries', JSON.stringify(foodEntries));
    }, [foodEntries]);

    const getDateKey = (date) => {
        return date.toISOString().split('T')[0];
    };

    const getCurrentDayEntries = () => {
        const key = getDateKey(selectedDate);
        return foodEntries[key] || {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: [],
            custom: []
        };
    };

    const addFoodEntry = (category, entry) => {
        const key = getDateKey(selectedDate);
        setFoodEntries(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [category]: [...(prev[key]?.[category] || []), entry]
            }
        }));
    };

    const removeFoodEntry = (category, index) => {
        const key = getDateKey(selectedDate);
        setFoodEntries(prev => ({
            ...prev,
            [key]: {
                ...prev[key],
                [category]: prev[key][category].filter((_, i) => i !== index)
            }
        }));
    };

    const calculateTotals = () => {
        const entries = getCurrentDayEntries();
        let totalCalories = 0;
        let totalProtein = 0;

        Object.values(entries).forEach(categoryEntries => {
            categoryEntries.forEach(entry => {
                totalCalories += entry.calories || 0;
                totalProtein += entry.protein || 0;
            });
        });

        return { totalCalories, totalProtein };
    };

    const handlePreviousDay = () => {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() - 1);
        setSelectedDate(newDate);
    };

    const handleNextDay = () => {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() + 1);
        setSelectedDate(newDate);
    };

    const handleDateSelect = (date) => {
        setSelectedDate(date);
        setShowDatePicker(false);
    };

    const { totalCalories, totalProtein } = calculateTotals();

    return (
        <div className="Food">
            <Header title="Nutrition" />

            <div className="food-content">
                <DateNavigator
                    selectedDate={selectedDate}
                    onPrevious={handlePreviousDay}
                    onNext={handleNextDay}
                    onCalendarClick={() => setShowDatePicker(!showDatePicker)}
                />

                {showDatePicker && (
                    <div className="date-picker-overlay" onClick={() => setShowDatePicker(false)}>
                        <div className="date-picker-container" onClick={(e) => e.stopPropagation()}>
                            <input
                                type="date"
                                value={getDateKey(selectedDate)}
                                onChange={(e) => handleDateSelect(new Date(e.target.value))}
                                className="date-picker-input"
                            />
                        </div>
                    </div>
                )}

                <FoodMetricDashboard
                    caloriesEaten={totalCalories}
                    caloriesGoal={userGoals.calories}
                    caloriesBurnt={userGoals.caloriesBurnt}
                    proteinEaten={totalProtein}
                    proteinGoal={userGoals.protein}
                />

                <div className="food-entries-section">
                    <FoodEntry
                        label="Breakfast"
                        icon="fa-solid fa-mug-saucer"
                        entries={getCurrentDayEntries().breakfast}
                        onAddEntry={(entry) => addFoodEntry('breakfast', entry)}
                        onRemoveEntry={(index) => removeFoodEntry('breakfast', index)}
                    />

                    <FoodEntry
                        label="Lunch"
                        icon="fa-solid fa-burger"
                        entries={getCurrentDayEntries().lunch}
                        onAddEntry={(entry) => addFoodEntry('lunch', entry)}
                        onRemoveEntry={(index) => removeFoodEntry('lunch', index)}
                    />

                    <FoodEntry
                        label="Dinner"
                        icon="fa-solid fa-pizza-slice"
                        entries={getCurrentDayEntries().dinner}
                        onAddEntry={(entry) => addFoodEntry('dinner', entry)}
                        onRemoveEntry={(index) => removeFoodEntry('dinner', index)}
                    />

                    <FoodEntry
                        label="Snacks"
                        icon="fa-solid fa-cookie-bite"
                        entries={getCurrentDayEntries().snacks}
                        onAddEntry={(entry) => addFoodEntry('snacks', entry)}
                        onRemoveEntry={(index) => removeFoodEntry('snacks', index)}
                    />

                    <FoodEntry
                        label="Custom"
                        icon="fa-solid fa-plus"
                        entries={getCurrentDayEntries().custom}
                        onAddEntry={(entry) => addFoodEntry('custom', entry)}
                        onRemoveEntry={(index) => removeFoodEntry('custom', index)}
                        isCustom={true}
                    />
                </div>
            </div>

            <Navbar_Mobile />
        </div>
    );
}

export default Food;