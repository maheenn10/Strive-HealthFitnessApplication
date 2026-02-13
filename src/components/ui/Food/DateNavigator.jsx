import "./DateNavigator.css";

function DateNavigator({ selectedDate, onPrevious, onNext, onCalendarClick }) {
    const formatDate = (date) => {
        const day = date.getDate();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months[date.getMonth()];
        return `${day} ${month} Intake`;
    };

    return (
        <div className="date-navigator">
            <button className="nav-button" onClick={onPrevious}>
                <i className="fa-solid fa-chevron-left"></i>
            </button>

            <div className="date-display" onClick={onCalendarClick}>
                <span className="date-text">{formatDate(selectedDate)}</span>
                <i className="fa-solid fa-calendar"></i>
            </div>

            <button className="nav-button" onClick={onNext}>
                <i className="fa-solid fa-chevron-right"></i>
            </button>
        </div>
    );
}

export default DateNavigator;