import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppProvider, useAppContext } from '../context/AppContext.jsx';
import '../styles/main.css';

const DoctorProfileContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors } = useAppContext();
  
  const doctor = doctors.find(d => d.id === parseInt(id));
  
  if (!doctor) {
    return (
      <div className="doctor-profile">
        <div className="container">
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Doctors
          </button>
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2>Doctor not found</h2>
          </div>
        </div>
      </div>
    );
  }

  const handleBookAppointment = () => {
    navigate(`/book/${doctor.id}`);
  };

  return (
    <div className="doctor-profile">
      <div className="container">
        <button onClick={() => navigate('/')} className="back-btn">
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
                    doctor.unavailableSlots.includes(timeSlot) ? 'unavailable' : ''
                  }`}
                >
                  {timeSlot}
                </div>
              ))}
            </div>
            <button
              onClick={handleBookAppointment}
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

const DoctorProfile = () => {
  return (
    <AppProvider>
      <DoctorProfileContent />
    </AppProvider>
  );
};

export default DoctorProfile;