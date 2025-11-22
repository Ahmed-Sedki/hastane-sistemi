import apiClient from '../config/api';
import type {
  Patient,
  Doctor,
  Appointment,
  CreatePatientRequest,
  CreateDoctorRequest,
  CreateAppointmentRequest,
  AvailabilityQuery,
  ReportQuery,
  DashboardReport,
  AppointmentReport,
  DoctorReport,
  PatientReport,
  AvailableDoctor,
} from '../types';

// Patient API
export const patientApi = {
  getAll: () => apiClient.get<Patient[]>('/patients'),
  getById: (id: number) => apiClient.get<Patient>(`/patients/${id}`),
  create: (data: CreatePatientRequest) => apiClient.post<Patient>('/patients', { patient: data }),
  update: (id: number, data: Partial<CreatePatientRequest>) => 
    apiClient.patch<Patient>(`/patients/${id}`, { patient: data }),
  delete: (id: number) => apiClient.delete(`/patients/${id}`),
};

// Doctor API
export const doctorApi = {
  getAll: () => apiClient.get<Doctor[]>('/doctors'),
  getById: (id: number) => apiClient.get<Doctor>(`/doctors/${id}`),
  create: (data: CreateDoctorRequest) => apiClient.post<Doctor>('/doctors', { doctor: data }),
  update: (id: number, data: Partial<CreateDoctorRequest>) => 
    apiClient.patch<Doctor>(`/doctors/${id}`, { doctor: data }),
  delete: (id: number) => apiClient.delete(`/doctors/${id}`),
  getAvailable: (params?: AvailabilityQuery) => 
    apiClient.get<AvailableDoctor[]>('/doctors/available', { params }),
};

// Appointment API
export const appointmentApi = {
  getAll: () => apiClient.get<Appointment[]>('/appointments'),
  getById: (id: number) => apiClient.get<Appointment>(`/appointments/${id}`),
  create: (data: CreateAppointmentRequest) => 
    apiClient.post<Appointment>('/appointments', { appointment: data }),
  update: (id: number, data: Partial<CreateAppointmentRequest>) => 
    apiClient.patch<Appointment>(`/appointments/${id}`, { appointment: data }),
  delete: (id: number) => apiClient.delete(`/appointments/${id}`),
  cancel: (id: number) => apiClient.patch<Appointment>(`/appointments/${id}/cancel`),
  confirm: (id: number) => apiClient.patch<Appointment>(`/appointments/${id}/confirm`),
};

// Admin Reports API
export const adminApi = {
  getDashboard: () => apiClient.get<DashboardReport>('/admin/reports/dashboard'),
  getAppointments: (params?: ReportQuery) => 
    apiClient.get<AppointmentReport>('/admin/reports/appointments', { params }),
  getDoctors: (params?: ReportQuery) => 
    apiClient.get<DoctorReport>('/admin/reports/doctors', { params }),
  getPatients: (params?: ReportQuery) => 
    apiClient.get<PatientReport>('/admin/reports/patients', { params }),
};

export default {
  patients: patientApi,
  doctors: doctorApi,
  appointments: appointmentApi,
  admin: adminApi,
};

