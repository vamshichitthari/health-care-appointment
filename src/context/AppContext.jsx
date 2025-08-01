import React, { createContext, useContext, useReducer } from 'react';
import doctor1 from '../assets/doctor1.jpg';
import doctor2 from '../assets/doctor2.jpg';
import doctor3 from '../assets/doctor3.jpg';
import doctor4 from '../assets/doctor4.jpg';
import doctor5 from '../assets/doctor5.jpg';
import doctor6 from '../assets/doctor6.jpg';

const AppContext = createContext();

const initialState = {
  doctors: [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'General Medicine',
      experience: '8 years experience',
      image: doctor1,
      availability: 'available',
      description: 'Dr. Sarah Johnson is a dedicated general practitioner with over 8 years of experience in providing comprehensive healthcare. She specializes in preventive care, chronic disease management, and family medicine.',
      timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      unavailableSlots: ['11:00 AM', '03:00 PM']
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialization: 'Cardiology',
      experience: '12 years experience',
      image: doctor2,
      availability: 'available',
      description: 'Dr. Michael Chen is a board-certified cardiologist with extensive experience in treating heart conditions. He specializes in interventional cardiology and has performed over 2000 successful procedures.',
      timeSlots: ['08:00 AM', '09:00 AM', '10:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'],
      unavailableSlots: ['09:00 AM', '02:00 PM']
    },
    {
      id: 3,
      name: 'Dr. Robert Williams',
      specialization: 'Orthopedics',
      experience: '15 years experience',
      image: doctor3,
      availability: 'busy',
      description: 'Dr. Robert Williams is a senior orthopedic surgeon with 15 years of experience. He specializes in joint replacement surgery and sports medicine.',
      timeSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
      unavailableSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
    },
    {
      id: 4,
      name: 'Dr. Emily Davis',
      specialization: 'Dermatology',
      experience: '10 years experience',
      image: doctor4,
      availability: 'available',
      description: 'Dr. Emily Davis is a skilled dermatologist focusing on both medical and cosmetic dermatology. She has expertise in treating skin conditions and anti-aging treatments.',
      timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '04:00 PM'],
      unavailableSlots: ['10:00 AM', '01:00 PM']
    },
    {
      id: 5,
      name: 'Dr. James Wilson',
      specialization: 'Neurology',
      experience: '14 years experience',
      image: doctor5,
      availability: 'available',
      description: 'Dr. James Wilson is a neurologist specializing in brain and nervous system disorders. He has extensive experience in treating migraines, epilepsy, and neurodegenerative diseases.',
      timeSlots: ['08:00 AM', '09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '04:00 PM'],
      unavailableSlots: ['11:00 AM', '04:00 PM']
    },
    {
      id: 6,
      name: 'Dr. Lisa Anderson',
      specialization: 'Pediatrics',
      experience: '9 years experience',
      image: doctor6,
      availability: 'available',
      description: 'Dr. Lisa Anderson is a compassionate pediatrician dedicated to providing excellent care for children. She specializes in childhood development and preventive care.',
      timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      unavailableSlots: ['02:00 PM']
    }
  ],
  appointments: [],
  selectedDoctor: null,
  searchTerm: ''
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH_TERM':
      return {
        ...state,
        searchTerm: action.payload
      };
    case 'SET_SELECTED_DOCTOR':
      return {
        ...state,
        selectedDoctor: action.payload
      };
    case 'ADD_APPOINTMENT':
      return {
        ...state,
        appointments: [...state.appointments, action.payload]
      };
    case 'UPDATE_DOCTOR_AVAILABILITY':
      return {
        ...state,
        doctors: state.doctors.map(doctor =>
          doctor.id === action.payload.doctorId
            ? {
                ...doctor,
                unavailableSlots: [...doctor.unavailableSlots, action.payload.timeSlot]
              }
            : doctor
        )
      };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setSearchTerm = (term) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  };

  const setSelectedDoctor = (doctor) => {
    dispatch({ type: 'SET_SELECTED_DOCTOR', payload: doctor });
  };

  const addAppointment = (appointment) => {
    dispatch({ type: 'ADD_APPOINTMENT', payload: appointment });
    dispatch({
      type: 'UPDATE_DOCTOR_AVAILABILITY',
      payload: {
        doctorId: appointment.doctorId,
        timeSlot: appointment.timeSlot
      }
    });
  };

  const getFilteredDoctors = () => {
    if (!state.searchTerm) return state.doctors;
    
    return state.doctors.filter(doctor =>
      doctor.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(state.searchTerm.toLowerCase())
    );
  };

  const value = {
    ...state,
    setSearchTerm,
    setSelectedDoctor,
    addAppointment,
    getFilteredDoctors
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};