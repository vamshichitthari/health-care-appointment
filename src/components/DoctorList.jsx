import React from 'react';
import { useAppContext } from '../context/AppContext.jsx';

const DoctorList = ({ onDoctorSelect }) => {
  const { getFilteredDoctors } = useAppContext();
  const doctors = getFilteredDoctors();

  return (
    <div className="doctors-grid">
      {doctors.map(doctor => (
        <div
          key={doctor.id}
          className="doctor-card"
          onClick={() => onDoctorSelect(doctor)}
        >
          <img
            src={doctor.image}
            alt={doctor.name}
            className="doctor-image"
          />
          <div className="doctor-info">
            <h3 className="doctor-name">{doctor.name}</h3>
            <p className="doctor-specialization">{doctor.specialization}</p>
            <p className="doctor-experience">{doctor.experience}</p>
            <span className={`availability-status ${doctor.availability}`}>
              {doctor.availability === 'available' ? 'Available' : 'Busy'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DoctorList;