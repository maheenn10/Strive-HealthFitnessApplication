import React, { useState } from 'react';
import "./Calendar.css";

export default function Calendar() {
    // BUG FIX: Set initial date to 2026 to match your dummy data year
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)); // Feb 2026
    const [selectedDate, setSelectedDate] = useState(new Date(2026, 1, 18));
    
    // Dummy marked dates (Feb 18 and 20, 2026)
    const [markedDates] = useState(new Set([
        '2026-2-18', '2026-2-20'
    ]));
  
    const appointmentTimes = {
        '2026-2-18': [
            { time: '5:30 PM', available: true },
            { time: '6:30 PM', available: true },
            { time: '7:30 PM', available: true },
            { time: '8:30 PM', available: true },
            { time: '9:30 PM', available: true }
        ],
        '2026-2-20': [
            { time: '10:00 AM', available: true },
            { time: '2:00 PM', available: true },
            { time: '4:00 PM', available: true }
        ]
    };

    const getDaysInMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };
  
    const getFirstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };
  
    const formatDateKey = (year, month, day) => {
        return `${year}-${month + 1}-${day}`;
    };
  
    const isToday = (year, month, day) => {
        const today = new Date(); 
        return today.getFullYear() === year && 
               today.getMonth() === month && 
               today.getDate() === day;
    };
  
    const isSelected = (year, month, day) => {
        return selectedDate.getFullYear() === year && 
            selectedDate.getMonth() === month && 
            selectedDate.getDate() === day;
    };

    const isMarked = (year, month, day) => {
        const key = formatDateKey(year, month, day);
        return markedDates.has(key);
    };
  
    const isPastDate = (year, month, day) => {
        const date = new Date(year, month, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Compare only date, not time
        return date < today;
    };
  
    const handleDateClick = (year, month, day) => {
        if (isPastDate(year, month, day)) return;
        setSelectedDate(new Date(year, month, day));
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };
  
    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };
  
    const handleTimeSelect = (time) => {
        console.log('Selected time:', time);
    };
  
    const renderCalendarDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(currentDate);
        const firstDay = getFirstDayOfMonth(currentDate);
        const days = [];
    
        // BUG FIX: Add empty slots for the beginning of the month
        // This ensures Feb 1st starts on the correct day of the week
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="calendar-day empty" />);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const isTodayDate = isToday(year, month, day);
            const isSelectedDate = isSelected(year, month, day);
            const isMarkedDate = isMarked(year, month, day);
            const isPast = isPastDate(year, month, day);
            
            days.push(
                <button
                    key={day}
                    className={`calendar-day ${isPast ? 'past' : 'clickable'} 
                             ${isSelectedDate ? 'selected' : ''} 
                             ${isMarkedDate && !isPast ? 'marked' : ''}`}
                    onClick={() => handleDateClick(year, month, day)}
                    disabled={isPast}
                >
                    <span className="day-number">{day}</span>
                    {isTodayDate && <span className="today-indicator" />}
                </button>
            );
        }
    
        return days;
    };

    const renderSidePanel = () => {
        const dateKey = formatDateKey(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate()
        );

        const times = appointmentTimes[dateKey] || [];

        return (
            <div className="side-panel">
                <h3>Slots for {selectedDate.toDateString()}</h3> 
                {times.length > 0 ? (
                    <div className="time-slots">
                        {times.map((slot, index) => (
                            <div key={index} className="time-slot">
                                <button className="time-button">{slot.time}</button>
                                <button 
                                    className="confirm-button"
                                    onClick={() => handleTimeSelect(slot.time)}
                                >
                                    Book
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="no-data">No available times for this date</p>
                )}
            </div>
        );
    };
    
    const monthName = currentDate.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
    });
    
    return(
        <div className="calendar-container">
            <div className="calendar-section">
                <div className="calendar-header">
                    <button className="nav-button prev" onClick={handlePrevMonth}>&lt;</button>
                    <div className="month-label">{monthName}</div>
                    <button className="nav-button next" onClick={handleNextMonth}>&gt;</button>
                </div>
        
                <div className="calendar-grid">
                    {/* UPDATED: Sun - Sat order */}
                    <div className="weekday-header">Sun</div>
                    <div className="weekday-header">Mon</div>
                    <div className="weekday-header">Tue</div>
                    <div className="weekday-header">Wed</div>
                    <div className="weekday-header">Thu</div>
                    <div className="weekday-header">Fri</div>
                    <div className="weekday-header">Sat</div>
                    {renderCalendarDays()}
                </div>
            </div>
            {renderSidePanel()}
        </div>
    );
}