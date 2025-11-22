export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  medical_history?: string;
  created_at: string;
  updated_at: string;
}

export interface Doctor {
  id: number;
  name: string;
  email: string;
  specialization: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  created_at: string;
  updated_at: string;
  patient?: Patient;
  doctor?: Doctor;
}

export interface Admin {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface DashboardReport {
  total_patients: number;
  total_doctors: number;
  total_appointments: number;
  pending_appointments: number;
  confirmed_appointments: number;
  cancelled_appointments: number;
  completed_appointments: number;
}

export interface AppointmentReport {
  appointments: Appointment[];
  total_appointments: number;
  appointments_by_status: {
    pending: number;
    confirmed: number;
    cancelled: number;
    completed: number;
  };
}

export interface DoctorStats {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  specialization: string;
  total_appointments: number;
  upcoming_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
}

export interface DoctorReport {
  doctors: DoctorStats[];
  total_doctors: number;
}

export interface PatientReport {
  patients: Patient[];
  total_count: number;
}

export interface AvailableDoctor extends Doctor {
  available_slots?: string[];
}

// API Request/Response types
export interface CreatePatientRequest {
  name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  medical_history?: string;
}

export interface CreateDoctorRequest {
  name: string;
  email: string;
  specialization: string;
  phone: string;
}

export interface CreateAppointmentRequest {
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  status?: string;
  notes?: string;
}

export interface AvailabilityQuery {
  date?: string;
  time?: string;
  specialization?: string;
}

export interface ReportQuery {
  start_date?: string;
  end_date?: string;
  status?: string;
  specialization?: string;
}

