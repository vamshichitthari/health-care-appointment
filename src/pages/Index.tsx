import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppProvider } from '../context/AppContext.jsx';
import DoctorList from '../components/DoctorList.jsx';
import SearchBar from '../components/SearchBar.jsx';
import '../styles/main.css';

const IndexContent = () => {
  const navigate = useNavigate();

  const handleDoctorSelect = (doctor) => {
    navigate(`/doctors/${doctor.id}`);
  };

  return (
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
  );
};

const Index = () => {
  return (
    <AppProvider>
      <div style={{ minHeight: '100vh' }}>
        <IndexContent />
      </div>
    </AppProvider>
  );
};

export default Index;