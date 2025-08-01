import React, { useState } from 'react';
import { AppProvider } from '../context/AppContext';
import DoctorList from '../components/DoctorList';
import DoctorProfile from '../components/DoctorProfile';
import SearchBar from '../components/SearchBar';
import '../styles/main.css';

const Index = () => {
  const [currentView, setCurrentView] = useState('list');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('profile');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedDoctor(null);
  };

  return (
    <AppProvider>
      <div style={{ minHeight: '100vh' }}>
        {currentView === 'list' ? (
          <>
            <header className="header">
              <div className="container">
                <h1>HealthCare Appointments</h1>
                <p>Book appointments with qualified doctors</p>
              </div>
            </header>

            <SearchBar />

            <main>
              <div className="container">
                <DoctorList onDoctorSelect={handleDoctorSelect} />
              </div>
            </main>
          </>
        ) : (
          <DoctorProfile
            doctor={selectedDoctor}
            onBack={handleBackToList}
          />
        )}
      </div>
    </AppProvider>
  );
};

export default Index;
