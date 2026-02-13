import React, { useState } from 'react';
import "./Appointment.css";
import Header from "../components/ui/Header";
import Navbar_Mobile from "../components/ui/Navbar-mobile";

import AutocompleteSearch from "../components/AutoSearch"; 
import Calendar from "../components/Calendar";
import AppointmentCard from "../components/AppointmentCard"; 
import hospitalsData from "../components/hospital.json"; //dummy data btw, change to link in supabase
function Appointment() {
    const [view, setView] = useState('list'); 
    const [selectedHospital, setSelectedHospital] = useState(null);
    const [appointments, setAppointments] = useState([]); 

    const handleHospitalSelect = (hospital) => {
        setSelectedHospital(hospital);
        setView('calendar'); 
    };

    const handleBookingConfirm = ({ date, time }) => {
        const newAppointment = {
            id: Date.now(),
            hospital: selectedHospital,
            date: date,
            time: time,
        };
        setAppointments([...appointments, newAppointment]); // Save it
        setView('list'); 
        setSelectedHospital(null); 
    };

    return (
        <div className="Appointment">
            <Header title="Appointments" />

            <div className="appointment-content">
                {view === 'list' && (
                    <div className="view-list">
                        {appointments.length === 0 ? (
                            <div className="empty-state">
                                <p>No upcoming appointments.</p>
                                <p>Tap "+" to book one.</p>
                            </div>
                        ) : (
                            <div className="appointment-grid">
                                {appointments.map(appt => (
                                    <AppointmentCard key={appt.id} appointment={appt} />
                                ))}
                            </div>
                        )}

                        <button className="fab-add" onClick={() => setView('search')}>
                            +
                        </button>
                    </div>
                )}

                {view === 'search' && (
                    <div className="view-search">
                        <button className="btn-back" onClick={() => setView('list')}>
                            ← Cancel
                        </button>
                        
                        <div className="search-container-wrapper">
                            <AutocompleteSearch
                                mode="hospitals"
                                data={hospitalsData.hospitals || []}
                                searchKeys={['name', 'specialties']}
                                placeholder="Search clinics..."
                                onSelect={handleHospitalSelect}
                                renderItem={(item) => (
                                    <div className="search-result-row">
                                        <strong>{item.name}</strong>
                                        <small>{item.type}</small>
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                )}

                {view === 'calendar' && (
                    <div className="view-calendar">
                        <button className="btn-back" onClick={() => setView('search')}>
                            ← Back
                        </button>
                        
                        <div className="booking-info">
                            Booking at: <strong>{selectedHospital?.name}</strong>
                        </div>

                        <Calendar onConfirm={handleBookingConfirm} />
                    </div>
                )}

            </div>
            
            <Navbar_Mobile />
        </div>
    );
}

export default Appointment;