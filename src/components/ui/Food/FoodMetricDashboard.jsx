import { useState, /*useEffect*/ } from "react";
import "./FoodMetricDashboard.css";

function FoodMetricDashboard({ 
    caloriesEaten, 
    caloriesGoal, 
    caloriesBurnt,
    proteinEaten,
    proteinGoal 
}) {
    const [currentMetric, setCurrentMetric] = useState('calories'); // 'calories' or 'protein'
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    // Auto-switch every 5 seconds
    //useEffect(() => {
    //    const interval = setInterval(() => {
    //       setCurrentMetric(prev => prev === 'calories' ? 'protein' : 'calories');
    //    }, 5000);

    //    return () => clearInterval(interval);
    //}, []);

    // Swipe handling
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            setCurrentMetric('protein');
        } else if (isRightSwipe) {
            setCurrentMetric('calories');
        }
    };

    const calculateProgress = () => {
        if (currentMetric === 'calories') {
            const netCalories = caloriesEaten - caloriesBurnt;
            return Math.min((netCalories / caloriesGoal) * 100, 100);
        } else {
            return Math.min((proteinEaten / proteinGoal) * 100, 100);
        }
    };

    const progress = calculateProgress();

    return (
        <div 
            className="food-metric-dashboard"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {currentMetric === 'calories' ? (
                <>
                    <div className="metric-stat">
                        <div className="stat-value">{caloriesEaten}</div>
                        <div className="stat-label">Eaten</div>
                    </div>

                    <div className="metric-circle-container">
                        <svg className="progress-ring" width="135" height="135">
                            <circle
                                className="progress-ring-background"
                                cx="67.5"
                                cy="67.5"
                                r="60"
                            />
                            <circle
                                className="progress-ring-progress"
                                cx="67.5"
                                cy="67.5"
                                r="60"
                                style={{
                                    strokeDasharray: `${2 * Math.PI * 60}`,
                                    strokeDashoffset: `${2 * Math.PI * 60 * (1 - progress / 100)}`
                                }}
                            />
                        </svg>
                        <div className="metric-center">
                            <div className="metric-goal">{caloriesGoal}</div>
                            <div className="metric-unit">kCal</div>
                        </div>
                        <div className="metric-indicators">
                            <div className={`indicator ${currentMetric === 'calories' ? 'active' : ''}`}></div>
                            <div className={`indicator ${currentMetric === 'protein' ? 'active' : ''}`}></div>
                        </div>
                    </div>

                    <div className="metric-stat">
                        <div className="stat-value">{caloriesBurnt}</div>
                        <div className="stat-label">Burnt</div>
                    </div>
                </>
            ) : (
                <>
                    <div className="metric-stat">
                        <div className="stat-value">{proteinEaten}g</div>
                        <div className="stat-label">Eaten</div>
                    </div>

                    <div className="metric-circle-container">
                        <svg className="progress-ring" width="135" height="135">
                            <circle
                                className="progress-ring-background"
                                cx="67.5"
                                cy="67.5"
                                r="60"
                            />
                            <circle
                                className="progress-ring-progress protein"
                                cx="67.5"
                                cy="67.5"
                                r="60"
                                style={{
                                    strokeDasharray: `${2 * Math.PI * 60}`,
                                    strokeDashoffset: `${2 * Math.PI * 60 * (1 - progress / 100)}`
                                }}
                            />
                        </svg>
                        <div className="metric-center">
                            <div className="metric-goal">{proteinGoal}</div>
                            <div className="metric-unit">g</div>
                        </div>
                        <div className="metric-indicators">
                            <div className={`indicator ${currentMetric === 'calories' ? 'active' : ''}`}></div>
                            <div className={`indicator ${currentMetric === 'protein' ? 'active' : ''}`}></div>
                        </div>
                    </div>

                    <div className="metric-stat">
                        <div className="stat-value">{proteinGoal - proteinEaten}g</div>
                        <div className="stat-label">Remaining</div>
                    </div>
                </>
            )}
        </div>
    );
}

export default FoodMetricDashboard;