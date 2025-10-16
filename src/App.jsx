import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Predefined events array
  const events = [
    { date: '2025-10-05', title: 'Team Meeting', description: 'Weekly team sync meeting' },
    { date: '2025-10-12', title: 'Doctor Appointment', description: 'Annual checkup at 2:00 PM' },
    { date: '2025-10-15', title: 'Project Deadline', description: 'Submit final project deliverables' },
    { date: '2025-10-20', title: 'Birthday Party', description: 'John\'s birthday celebration' },
    { date: '2025-10-25', title: 'Conference', description: 'Tech conference downtown' },
    { date: '2025-10-25', title: 'Dinner with Friends', description: 'Restaurant reservation at 7:00 PM' },
  ];

  // Get events for selected date
  const getEventsForDate = (date) => {
    return events.filter(event => event.date === date);
  };

  // Format date as YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  // Calendar generation functions
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getMonthYearString = (date) => {
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const dateString = formatDate(date);
      const dayEvents = getEventsForDate(dateString);
      const hasEvents = dayEvents.length > 0;
      const isSelected = selectedDate === dateString;

      days.push(
        <div
          key={day}
          className={`calendar-day ${hasEvents ? 'has-events' : ''} ${isSelected ? 'selected' : ''}`}
          onClick={() => setSelectedDate(dateString)}
        >
          <span className="day-number">{day}</span>
          {hasEvents && <div className="event-indicator"></div>}
        </div>
      );
    }

    return days;
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="app">
      <h1>Interactive Calendar</h1>
      
      <div className="calendar-container">
        <div className="calendar-header">
          <button onClick={() => navigateMonth(-1)} className="nav-button">
            &lt; Prev
          </button>
          <h2>{getMonthYearString(currentMonth)}</h2>
          <button onClick={() => navigateMonth(1)} className="nav-button">
            Next &gt;
          </button>
        </div>

        <div className="calendar-weekdays">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="weekday">{day}</div>
          ))}
        </div>

        <div className="calendar-grid">
          {generateCalendarDays()}
        </div>
      </div>

      {selectedDate && (
        <div className="events-panel">
          <h3>Events for {new Date(selectedDate).toLocaleDateString()}</h3>
          {selectedDateEvents.length > 0 ? (
            <div className="events-list">
              {selectedDateEvents.map((event, index) => (
                <div key={index} className="event-card">
                  <h4>{event.title}</h4>
                  <p>{event.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-events">No events scheduled for this date.</p>
          )}
        </div>
      )}

      {!selectedDate && (
        <div className="no-date-selected">
          <p>Click on a date to view events</p>
        </div>
      )}
    </div>
  );
};

export default App;