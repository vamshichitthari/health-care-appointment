import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';

const BookingForm = ({ doctor, selectedTimeSlot, onBack, onComplete }) => {
  const { addAppointment } = useAppContext();
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    date: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.date = 'Please select a future date';
      }
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const appointment = {
        id: Date.now(),
        doctorId: doctor.id,
        doctorName: doctor.name,
        patientName: formData.patientName,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        timeSlot: selectedTimeSlot,
        status: 'confirmed'
      };
      
      addAppointment(appointment);
      setIsSubmitted(true);
    }
  };

  const handleNewAppointment = () => {
    setIsSubmitted(false);
    setFormData({
      patientName: '',
      email: '',
      date: '',
      phone: ''
    });
    onComplete();
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (isSubmitted) {
    return (
      <div className="doctor-profile">
        <div className="container">
          <div className="booking-form">
            <div className="success-message">
              <h3>Appointment Confirmed!</h3>
              <p>Your appointment has been successfully booked.</p>
            </div>
            
            <div className="appointment-summary">
              <h3>Appointment Details:</h3>
              <div className="summary-item">
                <span className="summary-label">Doctor:</span>
                <span className="summary-value">{doctor.name}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Patient:</span>
                <span className="summary-value">{formData.patientName}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Date:</span>
                <span className="summary-value">{formData.date}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Time:</span>
                <span className="summary-value">{selectedTimeSlot}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Email:</span>
                <span className="summary-value">{formData.email}</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button onClick={handleNewAppointment} className="book-appointment-btn">
                Book Another Appointment
              </button>
              <button onClick={onBack} className="back-btn">
                Back to Doctors
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-profile">
      <div className="container">
        <button onClick={onBack} className="back-btn">
          ← Back to Doctor Profile
        </button>
        
        <div className="booking-form">
          <h2 className="section-title">Book Appointment</h2>
          
          <div className="appointment-summary">
            <div className="summary-item">
              <span className="summary-label">Doctor:</span>
              <span className="summary-value">{doctor.name}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Specialization:</span>
              <span className="summary-value">{doctor.specialization}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Time Slot:</span>
              <span className="summary-value">{selectedTimeSlot}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Patient Name *</label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleInputChange}
                className={`form-input ${errors.patientName ? 'error' : ''}`}
                placeholder="Enter patient full name"
              />
              {errors.patientName && <div className="error-message">{errors.patientName}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter email address"
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="Enter phone number"
              />
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Appointment Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={getTomorrowDate()}
                className={`form-input ${errors.date ? 'error' : ''}`}
              />
              {errors.date && <div className="error-message">{errors.date}</div>}
            </div>

            <button type="submit" className="book-appointment-btn" style={{ width: '100%' }}>
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;