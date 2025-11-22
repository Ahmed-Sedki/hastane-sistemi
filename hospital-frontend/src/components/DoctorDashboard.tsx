import { useState, useEffect } from 'react';
import { appointmentApi, doctorApi } from '../services/api';
import type { Appointment, Doctor } from '../types';
import './DoctorDashboard.css';

export default function DoctorDashboard() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    if (selectedDoctor) {
      loadAppointments();
    }
  }, [selectedDoctor, filterDate]);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const response = await doctorApi.getAll();
      setDoctors(response.data);
      if (response.data.length > 0) {
        setSelectedDoctor(response.data[0]);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const loadAppointments = async () => {
    try {
      const response = await appointmentApi.getAll();
      let doctorAppointments = response.data.filter(
        (apt) => apt.doctor_id === selectedDoctor?.id
      );

      // Filter by date if selected
      if (filterDate) {
        doctorAppointments = doctorAppointments.filter(
          (apt) => apt.appointment_date === filterDate
        );
      }

      setAppointments(doctorAppointments);
    } catch (err: any) {
      console.error('Failed to load appointments:', err);
    }
  };

  const handleConfirmAppointment = async (id: number) => {
    try {
      setLoading(true);
      await appointmentApi.confirm(id);
      await loadAppointments();
      alert('Appointment confirmed successfully!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to confirm appointment');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'green';
      case 'pending': return 'orange';
      case 'cancelled': return 'red';
      case 'completed': return 'blue';
      default: return 'gray';
    }
  };

  const getAppointmentStats = () => {
    const total = appointments.length;
    const pending = appointments.filter((a) => a.status === 'pending').length;
    const confirmed = appointments.filter((a) => a.status === 'confirmed').length;
    const cancelled = appointments.filter((a) => a.status === 'cancelled').length;
    const completed = appointments.filter((a) => a.status === 'completed').length;

    return { total, pending, confirmed, cancelled, completed };
  };

  const stats = getAppointmentStats();

  if (loading && doctors.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="doctor-dashboard">
      <h2>Doctor Dashboard</h2>

      {error && <div className="error-message">{error}</div>}

      {/* Doctor Selector */}
      <div className="doctor-selector">
        <label>Select Doctor:</label>
        <select
          value={selectedDoctor?.id || ''}
          onChange={(e) => {
            const doctor = doctors.find((d) => d.id === parseInt(e.target.value));
            setSelectedDoctor(doctor || null);
          }}
        >
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name} - {doctor.specialization}
            </option>
          ))}
        </select>
      </div>

      {selectedDoctor && (
        <div className="dashboard-content">
          {/* Doctor Info */}
          <div className="doctor-info">
            <h2>Doctor Information</h2>
            <p><strong>Name:</strong> {selectedDoctor.name}</p>
            <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>
            <p><strong>Email:</strong> {selectedDoctor.email}</p>
            <p><strong>Phone:</strong> {selectedDoctor.phone}</p>
          </div>

          {/* Statistics */}
          <div className="stats-section">
            <h2>Appointment Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number stat-value">{stats.total}</div>
                <div className="stat-label">Total Appointments</div>
              </div>
              <div className="stat-card pending">
                <div className="stat-number stat-value">{stats.pending}</div>
                <div className="stat-label">Pending</div>
              </div>
              <div className="stat-card confirmed">
                <div className="stat-number stat-value">{stats.confirmed}</div>
                <div className="stat-label">Confirmed</div>
              </div>
            </div>
          </div>

          {/* Appointments List */}
          <div className="appointments-section">
            <div className="section-header">
              <h3>Appointments</h3>
              <div className="filter-group">
                <label>Filter by Date:</label>
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />
                {filterDate && (
                  <button onClick={() => setFilterDate('')} className="clear-btn">
                    Clear
                  </button>
                )}
              </div>
            </div>

            {appointments.length === 0 ? (
              <p className="no-data">No appointments found.</p>
            ) : (
              <div className="appointments-list">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-header">
                      <div>
                        <h3>Appointment #{appointment.id}</h3>
                        <p className="patient-info">Patient: {appointment.patient_id}</p>
                      </div>
                      <span
                        className={`status-badge ${appointment.status}`}
                        style={{ backgroundColor: getStatusColor(appointment.status) }}
                      >
                        {appointment.status}
                      </span>
                    </div>
                    <div className="appointment-details">
                      <p><strong>Date:</strong> {appointment.appointment_date}</p>
                      <p><strong>Time:</strong> {appointment.appointment_time}</p>
                      {appointment.notes && (
                        <p><strong>Notes:</strong> {appointment.notes}</p>
                      )}
                    </div>
                    {appointment.status === 'pending' && (
                      <button
                        className="confirm-btn"
                        onClick={() => handleConfirmAppointment(appointment.id)}
                        disabled={loading}
                      >
                        Confirm
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

