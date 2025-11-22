import { useState, useEffect } from 'react';
import { appointmentApi, doctorApi, patientApi } from '../services/api';
import type { Appointment, Doctor, Patient } from '../types';
import './PatientDashboard.css';

export default function PatientDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state for booking
  const [bookingForm, setBookingForm] = useState({
    doctor_id: '',
    appointment_date: '',
    appointment_time: '',
    notes: '',
  });

  useEffect(() => {
    loadPatients();
    loadDoctors();
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      loadAppointments();
    }
  }, [selectedPatient]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const response = await patientApi.getAll();
      setPatients(response.data);
      if (response.data.length > 0) {
        setSelectedPatient(response.data[0]);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const response = await doctorApi.getAll();
      setDoctors(response.data);
    } catch (err: any) {
      console.error('Failed to load doctors:', err);
    }
  };

  const loadAppointments = async () => {
    try {
      const response = await appointmentApi.getAll();
      const patientAppointments = response.data.filter(
        (apt) => apt.patient_id === selectedPatient?.id
      );
      setAppointments(patientAppointments);
    } catch (err: any) {
      console.error('Failed to load appointments:', err);
    }
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;

    try {
      setLoading(true);
      setError(null);
      await appointmentApi.create({
        patient_id: selectedPatient.id,
        doctor_id: parseInt(bookingForm.doctor_id),
        appointment_date: bookingForm.appointment_date,
        appointment_time: bookingForm.appointment_time,
        status: 'pending',
        notes: bookingForm.notes,
      });
      
      // Reset form
      setBookingForm({
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        notes: '',
      });
      
      // Reload appointments
      await loadAppointments();
      alert('Appointment booked successfully!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (id: number) => {
    if (!confirm('Are you sure you want to cancel this appointment?')) return;

    try {
      setLoading(true);
      await appointmentApi.cancel(id);
      await loadAppointments();
      alert('Appointment cancelled successfully!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to cancel appointment');
    } finally {
      setLoading(false);
    }
  };

  const getDoctorName = (doctorId: number) => {
    const doctor = doctors.find((d) => d.id === doctorId);
    return doctor?.name || 'Unknown Doctor';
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

  if (loading && patients.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="patient-dashboard">
      <h2>Patient Dashboard</h2>

      {error && <div className="error-message">{error}</div>}

      {/* Patient Selector */}
      <div className="patient-selector">
        <label>Select Patient:</label>
        <select
          value={selectedPatient?.id || ''}
          onChange={(e) => {
            const patient = patients.find((p) => p.id === parseInt(e.target.value));
            setSelectedPatient(patient || null);
          }}
        >
          {patients.map((patient) => (
            <option key={patient.id} value={patient.id}>
              {patient.name} ({patient.email})
            </option>
          ))}
        </select>
      </div>

      {selectedPatient && (
        <div className="dashboard-content">
          {/* Book Appointment Form */}
          <div className="booking-section">
            <h3>Book New Appointment</h3>
            <form onSubmit={handleBookAppointment}>
              <div className="form-group">
                <label>Doctor:</label>
                <select
                  name="doctor_id"
                  value={bookingForm.doctor_id}
                  onChange={(e) => setBookingForm({ ...bookingForm, doctor_id: e.target.value })}
                  required
                >
                  <option value="">Select a doctor</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Date:</label>
                <input
                  type="date"
                  name="appointment_date"
                  value={bookingForm.appointment_date}
                  onChange={(e) => setBookingForm({ ...bookingForm, appointment_date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label>Time:</label>
                <input
                  type="time"
                  name="appointment_time"
                  value={bookingForm.appointment_time}
                  onChange={(e) => setBookingForm({ ...bookingForm, appointment_time: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Notes (Optional):</label>
                <textarea
                  name="notes"
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  rows={3}
                  placeholder="Any special requirements or notes..."
                />
              </div>

              <button type="submit" disabled={loading}>
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          </div>

          {/* Appointments List */}
          <div className="appointments-section">
            <h3>Your Appointments</h3>
            {appointments.length === 0 ? (
              <p className="no-data">No appointments found.</p>
            ) : (
              <div className="appointments-list">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-header">
                      <h3>{getDoctorName(appointment.doctor_id)}</h3>
                      <span
                        className={`status-badge ${appointment.status}`}
                        style={{ backgroundColor: getStatusColor(appointment.status) }}
                      >
                        {appointment.status}
                      </span>
                    </div>
                    <div className="appointment-details">
                      <p><strong>Doctor:</strong> {getDoctorName(appointment.doctor_id)}</p>
                      <p><strong>Date:</strong> {appointment.appointment_date}</p>
                      <p><strong>Time:</strong> {appointment.appointment_time}</p>
                      {appointment.notes && (
                        <p><strong>Notes:</strong> {appointment.notes}</p>
                      )}
                    </div>
                    {appointment.status === 'pending' && (
                      <button
                        className="cancel-btn"
                        onClick={() => handleCancelAppointment(appointment.id)}
                        disabled={loading}
                      >
                        Cancel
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

