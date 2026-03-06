import { useState, useEffect } from "react";
import Header from "../components/ui/Header";
import FoodMetricDashboard from "../components/ui/Food/FoodMetricDashboard";
import FoodEntry from "../components/ui/Food/FoodEntry";
import DateNavigator from "../components/ui/Food/DateNavigator";
import "./Food.css";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

// ─── CalorieTracker Data ────────────────────────────────────────
const WEEK_DATA = [
  { day: "Sun", goal: 2000, actual: 1750 },
  { day: "Mon", goal: 2000, actual: 1870 },
  { day: "Tue", goal: 2000, actual: 1680 },
  { day: "Wed", goal: 2000, actual: 1920 },
  { day: "Thu", goal: 2000, actual: 2050 },
  { day: "Fri", goal: 2000, actual: 2100 },
  { day: "Sat", goal: 2000, actual: 1800 },
];

const PROTEIN_DATA = [
  { day: "Sun", goal: 110, actual: 85 },
  { day: "Mon", goal: 110, actual: 92 },
  { day: "Tue", goal: 110, actual: 73 },
  { day: "Wed", goal: 110, actual: 101 },
  { day: "Thu", goal: 110, actual: 112 },
  { day: "Fri", goal: 110, actual: 108 },
  { day: "Sat", goal: 110, actual: 90 },
];

// ─── CalorieTracker Components ──────────────────────────────────

function RingGauge({ eaten, burnt, remaining }) {
  const arcLength = 218;
  const filled = Math.min(Math.max(remaining, 0) / 2000, 1);
  const dashOffset = arcLength * (1 - filled);

  return (
    <div className="ct-gauge-wrap">
      <div className="ct-gauge-side">
        <div className="ct-gauge-value">{eaten}</div>
        <div className="ct-gauge-label">Eaten</div>
      </div>

      <div className="ct-ring-container">
        <svg width="100%" height="100%" viewBox="0 0 130 130" style={{ transform: "rotate(-210deg)" }}>
          <circle cx="65" cy="65" r="52"
            fill="none" stroke="#EBEBEB" strokeWidth="10"
            strokeDasharray={`${arcLength} 327`}
            strokeLinecap="round" />
          <circle cx="65" cy="65" r="52"
            fill="none" stroke="#8A38F5" strokeWidth="10"
            strokeDasharray={`${arcLength} 327`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round" />
        </svg>
        <div className="ct-ring-text">
          <span className="ct-ring-value">{remaining}</span>
          <span className="ct-ring-label">kCal</span>
        </div>
      </div>

      <div className="ct-gauge-side">
        <div className="ct-gauge-value">{burnt}</div>
        <div className="ct-gauge-label">Burnt</div>
      </div>
    </div>
  );
}

function BarChart({ data, maxVal }) {
  return (
    <div className="ct-bar-chart">
      {data.map((entry) => {
        const goalHeight = Math.round((entry.goal / maxVal) * 140);
        const actualHeight = Math.round((entry.actual / maxVal) * 140);
        return (
          <div key={entry.day} className="ct-bar-group">
            <div className="ct-bars">
              <div className="ct-bar-goal" style={{ height: goalHeight }} />
              <div className="ct-bar-actual" style={{ height: actualHeight }} />
            </div>
            <span className="ct-bar-label">{entry.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function ChartLegend({ onDetails }) {
  return (
    <div className="ct-chart-footer">
      <div className="ct-legend">
        <div className="ct-legend-item">
          <div className="ct-legend-dot ct-legend-dot--goal" />
          Goal
        </div>
        <div className="ct-legend-item">
          <div className="ct-legend-dot ct-legend-dot--actual" />
          Actual
        </div>
      </div>
      {onDetails && (
        <button className="ct-text-btn" onClick={onDetails}>Details →</button>
      )}
    </div>
  );
}

function Toast({ message }) {
  return (
    <div className={`ct-toast ${message ? "ct-toast--show" : ""}`}>
      {message}
    </div>
  );
}

function GoalsScreen({ onDetails, caloriesGoal, proteinGoal }) {
  return (
    <div className="ct-screen-inner">
      <div className="ct-section-title">Current Goals</div>
      <div className="ct-goal-item">
        <span className="ct-goal-label">Daily Calorie Limit:</span>
        <span><strong>{caloriesGoal}</strong> kCal</span>
      </div>
      <div className="ct-goal-item">
        <span className="ct-goal-label">Daily Protein Limit:</span>
        <span><strong>{proteinGoal}</strong> g</span>
      </div>

      <div className="ct-section-title" style={{ marginTop: 24 }}>Weekly Progress</div>

      <div className="ct-chart-block">
        <p className="ct-chart-sub">Calories</p>
        <div className="ct-chart-range">1890 – 1950 kCal</div>
        <div className="ct-chart-period">13 Oct – 19 Oct 2025</div>
        <div className="ct-chart-outer">
          <BarChart data={WEEK_DATA} maxVal={2200} />
          <div className="ct-y-labels">
            <span>2000</span><span>1000</span><span>0</span>
          </div>
        </div>
        <ChartLegend onDetails={onDetails} />
      </div>

      <div className="ct-chart-block">
        <p className="ct-chart-sub">Protein</p>
        <div className="ct-chart-range">73 – 112 g</div>
        <div className="ct-chart-period">13 Oct – 19 Oct 2025</div>
        <div className="ct-chart-outer">
          <BarChart data={PROTEIN_DATA} maxVal={130} />
          <div className="ct-y-labels">
            <span>110</span><span>55</span><span>0</span>
          </div>
        </div>
        <ChartLegend />
      </div>
    </div>
  );
}

function DetailScreen({ onBack }) {
  const [period, setPeriod] = useState("W");
  const periods = ["D", "W", "M", "Y"];

  return (
    <div className="ct-screen-inner">
      <div className="ct-period-tabs">
        {periods.map((p) => (
          <button
            key={p}
            className={`ct-period-tab ${period === p ? "ct-period-tab--active" : ""}`}
            onClick={() => setPeriod(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <p className="ct-chart-title">Calories</p>

      <div className="ct-chart-block">
        <div className="ct-chart-range">1890 – 1950 kCal</div>
        <div className="ct-chart-period">13 Oct – 19 Oct 2025</div>
        <div className="ct-chart-outer">
          <BarChart data={WEEK_DATA} maxVal={2200} />
          <div className="ct-y-labels">
            <span>2000</span><span>1000</span><span>0</span>
          </div>
        </div>

        <div className="ct-chart-footer">
          <div className="ct-legend">
            <div className="ct-legend-item">
              <div className="ct-legend-dot ct-legend-dot--goal" /> Goal
            </div>
            <div className="ct-legend-item">
              <div className="ct-legend-dot ct-legend-dot--actual" /> Actual
            </div>
          </div>
          <button className="ct-text-btn" onClick={onBack}>← Back</button>
        </div>
      </div>

      <div className="ct-insights">
        <p className="ct-insights-heading">For the week, you have:</p>
        <div className="ct-insight-item">Consumed 1910 kCal on average</div>
        <div className="ct-insight-item">Only exceeded the limit twice, on Thursday and Friday</div>
        <div className="ct-insight-item">
          Lunch had the most calories. On Friday your lunch consumed 1780 kCal — the most this week.
        </div>
      </div>
    </div>
  );
}

function CalorieTracker({ totalCalories, totalProtein, caloriesGoal, proteinGoal, caloriesBurnt }) {
  const [activeView, setActiveView] = useState("today");
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2000);
  };

  const remaining = caloriesGoal - totalCalories + caloriesBurnt;

  return (
    <div className="ct-container">
      <RingGauge eaten={totalCalories} burnt={caloriesBurnt} remaining={remaining} />

      <div className="ct-view-toggle">
        <button
          className={`ct-toggle-btn ${activeView === "today" ? "ct-toggle-btn--active" : ""}`}
          onClick={() => setActiveView("today")}
        >
          Today
        </button>
        <button
          className={`ct-toggle-btn ${activeView === "goals" ? "ct-toggle-btn--active" : ""}`}
          onClick={() => setActiveView("goals")}
        >
          Goals
        </button>
      </div>

      {activeView === "goals" && (
        <div className="ct-goals-wrapper">
          <GoalsScreen
            onDetails={() => setActiveView("detail")}
            caloriesGoal={caloriesGoal}
            proteinGoal={proteinGoal}
          />
        </div>
      )}

      {activeView === "detail" && (
        <div className="ct-goals-wrapper">
          <DetailScreen onBack={() => setActiveView("goals")} />
        </div>
      )}

      <Toast message={toastMessage} />
    </div>
  );
}

// ─── Main Food Component ────────────────────────────────────────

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

                <CalorieTracker
                    totalCalories={totalCalories}
                    totalProtein={totalProtein}
                    caloriesGoal={userGoals.calories}
                    proteinGoal={userGoals.protein}
                    caloriesBurnt={userGoals.caloriesBurnt}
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