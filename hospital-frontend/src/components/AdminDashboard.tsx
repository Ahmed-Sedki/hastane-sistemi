import { useState, useEffect } from 'react';
import { adminApi } from '../services/api';
import type { DashboardReport, AppointmentReport, DoctorReport, PatientReport } from '../types';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState<DashboardReport | null>(null);
  const [appointmentsReport, setAppointmentsReport] = useState<AppointmentReport | null>(null);
  const [doctorsReport, setDoctorsReport] = useState<DoctorReport | null>(null);
  const [patientsReport, setPatientsReport] = useState<PatientReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'doctors' | 'patients'>('dashboard');

  // Filters
  const [dateRange, setDateRange] = useState({ start_date: '', end_date: '' });
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    if (activeTab === 'appointments') {
      loadAppointmentsReport();
    } else if (activeTab === 'doctors') {
      loadDoctorsReport();
    } else if (activeTab === 'patients') {
      loadPatientsReport();
    }
  }, [activeTab, dateRange, statusFilter]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getDashboard();
      setDashboard(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const loadAppointmentsReport = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (dateRange.start_date) params.start_date = dateRange.start_date;
      if (dateRange.end_date) params.end_date = dateRange.end_date;
      if (statusFilter) params.status = statusFilter;

      const response = await adminApi.getAppointments(params);
      setAppointmentsReport(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load appointments report');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctorsReport = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getDoctors();
      setDoctorsReport(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load doctors report');
    } finally {
      setLoading(false);
    }
  };

  const loadPatientsReport = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getPatients();
      setPatientsReport(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load patients report');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setDateRange({ start_date: '', end_date: '' });
    setStatusFilter('');
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {loading && !dashboard && <div className="loading">Loading...</div>}

      {error && <div className="error-message">{error}</div>}

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          Appointments
        </button>
        <button
          className={activeTab === 'doctors' ? 'active' : ''}
          onClick={() => setActiveTab('doctors')}
        >
          Doctors
        </button>
        <button
          className={activeTab === 'patients' ? 'active' : ''}
          onClick={() => setActiveTab('patients')}
        >
          Patients
        </button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && dashboard && (
        <div className="dashboard-content">
          <h2>System Overview</h2>
          <div className="stats-grid">
            <div className="stat-card blue">
              <div className="stat-value">{dashboard.total_patients}</div>
              <div className="stat-label">Total Patients</div>
            </div>
            <div className="stat-card green">
              <div className="stat-value">{dashboard.total_doctors}</div>
              <div className="stat-label">Total Doctors</div>
            </div>
            <div className="stat-card purple">
              <div className="stat-value">{dashboard.total_appointments}</div>
              <div className="stat-label">Total Appointments</div>
            </div>
          </div>

          <h2>Appointment Status Breakdown</h2>
          <div className="stats-grid">
            <div className="stat-card orange">
              <div className="stat-value">{dashboard.pending_appointments}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card cyan">
              <div className="stat-value">{dashboard.confirmed_appointments}</div>
              <div className="stat-label">Confirmed</div>
            </div>
            <div className="stat-card red">
              <div className="stat-value">{dashboard.cancelled_appointments}</div>
              <div className="stat-label">Cancelled</div>
            </div>
          </div>
        </div>
      )}

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="report-content">
          <div className="filters">
            <h3>Filters</h3>
            <div className="filter-row">
              <div className="filter-group">
                <label>Start Date:</label>
                <input
                  type="date"
                  value={dateRange.start_date}
                  onChange={(e) => setDateRange({ ...dateRange, start_date: e.target.value })}
                />
              </div>
              <div className="filter-group">
                <label>End Date:</label>
                <input
                  type="date"
                  value={dateRange.end_date}
                  onChange={(e) => setDateRange({ ...dateRange, end_date: e.target.value })}
                />
              </div>
              <div className="filter-group">
                <label>Status:</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="">All</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <button onClick={clearFilters} className="clear-btn">Clear Filters</button>
            </div>
          </div>

          {appointmentsReport && (
            <>
              <div className="report-summary">
                <h3>Summary</h3>
                <p>Total Appointments: <strong>{appointmentsReport.total_appointments}</strong></p>
                {appointmentsReport.appointments_by_status && (
                  <div className="status-breakdown">
                    <span>Pending: {appointmentsReport.appointments_by_status.pending}</span>
                    <span>Confirmed: {appointmentsReport.appointments_by_status.confirmed}</span>
                    <span>Cancelled: {appointmentsReport.appointments_by_status.cancelled}</span>
                    <span>Completed: {appointmentsReport.appointments_by_status.completed}</span>
                  </div>
                )}
              </div>

              <div className="data-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Patient ID</th>
                      <th>Doctor ID</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointmentsReport.appointments.map((apt) => (
                      <tr key={apt.id}>
                        <td>{apt.id}</td>
                        <td>{apt.patient_id}</td>
                        <td>{apt.doctor_id}</td>
                        <td>{apt.appointment_date}</td>
                        <td>{apt.appointment_time}</td>
                        <td><span className={`badge ${apt.status}`}>{apt.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* Doctors Tab */}
      {activeTab === 'doctors' && doctorsReport && (
        <div className="report-content">
          <h2>Doctors Report</h2>
          <p>Total Doctors: <strong>{doctorsReport.total_doctors}</strong></p>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Specialization</th>
                  <th>Phone</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {doctorsReport.doctors.map((doctor) => (
                  <tr key={doctor.id}>
                    <td>{doctor.id}</td>
                    <td>{doctor.name}</td>
                    <td>{doctor.email || 'N/A'}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.phone || 'N/A'}</td>
                    <td>{(doctor.upcoming_appointments ?? 0) > 0 ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Patients Tab */}
      {activeTab === 'patients' && patientsReport && (
        <div className="report-content">
          <h2>Patients Report</h2>
          <p>Total Patients: <strong>{patientsReport.total_count}</strong></p>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date of Birth</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody>
                {patientsReport.patients.map((patient) => (
                  <tr key={patient.id}>
                    <td>{patient.id}</td>
                    <td>{patient.name}</td>
                    <td>{patient.email}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.date_of_birth}</td>
                    <td>{patient.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

