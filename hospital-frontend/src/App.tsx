import { useState } from 'react';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

type DashboardType = 'patient' | 'doctor' | 'admin';

function App() {
  const [activeDashboard, setActiveDashboard] = useState<DashboardType>('patient');

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏥 Hospital Management System</h1>
        <nav className="nav-tabs">
          <button
            type="button"
            className={activeDashboard === 'patient' ? 'active' : ''}
            onClick={() => setActiveDashboard('patient')}
          >
            👤 Patient Portal
          </button>
          <button
            type="button"
            className={activeDashboard === 'doctor' ? 'active' : ''}
            onClick={() => setActiveDashboard('doctor')}
          >
            👨‍⚕️ Doctor Portal
          </button>
          <button
            type="button"
            className={activeDashboard === 'admin' ? 'active' : ''}
            onClick={() => setActiveDashboard('admin')}
          >
            📊 Admin Portal
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeDashboard === 'patient' && <PatientDashboard />}
        {activeDashboard === 'doctor' && <DoctorDashboard />}
        {activeDashboard === 'admin' && <AdminDashboard />}
      </main>

      <footer className="app-footer">
        <p>© 2024 Hospital Management System | Built with React + Rails</p>
      </footer>
    </div>
  );
}

export default App;
