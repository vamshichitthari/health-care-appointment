import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import BookingForm from './BookingForm.jsx';

const DoctorProfile = ({ doctor, onBack }) => {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleTimeSlotSelect = (timeSlot) => {
    if (!doctor.unavailableSlots.includes(timeSlot)) {
      setSelectedTimeSlot(timeSlot);
    }
  };

  const handleBookAppointment = () => {
    if (selectedTimeSlot) {
      setShowBookingForm(true);
    }
  };

  const handleBookingComplete = () => {
    setShowBookingForm(false);
    setSelectedTimeSlot('');
  };

  if (showBookingForm) {
    return (
      <BookingForm
        doctor={doctor}
        selectedTimeSlot={selectedTimeSlot}
        onBack={() => setShowBookingForm(false)}
        onComplete={handleBookingComplete}
      />
    );
  }

  return (
    <div className="doctor-profile">
      <div className="container">
        <button onClick={onBack} className="back-btn">
          ← Back to Doctors
        </button>
        
        <div className="profile-header">
          <div className="container">
            <div className="profile-content">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="profile-image"
              />
              <div className="profile-details">
                <h1>{doctor.name}</h1>
                <p className="profile-specialization">{doctor.specialization}</p>
                <p className="profile-experience">{doctor.experience}</p>
                <p className="profile-description">{doctor.description}</p>
                <span className={`availability-status ${doctor.availability}`}>
                  {doctor.availability === 'available' ? 'Available Today' : 'Currently Busy'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {doctor.availability === 'available' && (
          <div className="availability-section">
            <h2 className="section-title">Available Time Slots</h2>
            <div className="time-slots">
              {doctor.timeSlots.map(timeSlot => (
                <div
                  key={timeSlot}
                  className={`time-slot ${
                    selectedTimeSlot === timeSlot ? 'selected' : ''
                  } ${
                    doctor.unavailableSlots.includes(timeSlot) ? 'unavailable' : ''
                  }`}
                  onClick={() => handleTimeSlotSelect(timeSlot)}
                >
                  {timeSlot}
                </div>
              ))}
            </div>
            <button
              onClick={handleBookAppointment}
              disabled={!selectedTimeSlot}
              className="book-appointment-btn"
            >
              Book Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;