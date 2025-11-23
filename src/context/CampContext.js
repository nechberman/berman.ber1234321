import React, { createContext, useState, useEffect } from 'react';
import { INITIAL_SCHEDULE, INITIAL_ROOMS, INITIAL_STAFF, ATTENDANCE_EVENTS } from '../data';

export const CampContext = createContext();

export const CampProvider = ({ children }) => {
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [tasks, setTasks] = useState([]);
  const [faults, setFaults] = useState([]);
  const [places, setPlaces] = useState([]);
  const [attendance, setAttendance] = useState({}); // { eventName: { studentName: 'present' | 'absent' } }

  // Initial Places Data
  useEffect(() => {
    setPlaces([
        { id: '1', name: 'שייט כנרת', op1: 'יוסי 050-0000000', payment: 'מזומן', paid: false, notes: 'להגיע בזמן' },
        { id: '2', name: 'קארטינג חיפה', op1: 'דני 052-1111111', payment: 'העברה', paid: true, notes: '' }
    ]);
  }, []);

  // Logic to auto-delete resolved faults after 30 mins
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setFaults(currentFaults => 
        currentFaults.filter(f => {
          if (f.status === 'בוצע' && f.completedAt) {
             return (now - f.completedAt) < 30 * 60 * 1000;
          }
          return true;
        })
      );
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const addFault = (fault) => {
    setFaults([...faults, { ...fault, id: Date.now().toString(), status: 'פתוח' }]);
  };

  const updateFaultStatus = (id, status) => {
    setFaults(faults.map(f => {
      if (f.id === id) {
        return { 
          ...f, 
          status, 
          completedAt: status === 'בוצע' ? Date.now() : null 
        };
      }
      return f;
    }));
  };

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString(), status: 'פתוח' }]);
  };

  const updateTaskStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const updateAttendance = (event, studentName, status) => {
    setAttendance(prev => ({
      ...prev,
      [event]: {
        ...(prev[event] || {}),
        [studentName]: status
      }
    }));
  };

  const markAllAttendance = (event, status) => {
      // Logic handled in screen usually, but helper here
  };

  return (
    <CampContext.Provider value={{
      schedule, setSchedule,
      rooms, setRooms,
      staff, setStaff,
      tasks, addTask, updateTaskStatus,
      faults, addFault, updateFaultStatus,
      places, setPlaces,
      attendance, updateAttendance,
      events: ATTENDANCE_EVENTS
    }}>
      {children}
    </CampContext.Provider>
  );
};
