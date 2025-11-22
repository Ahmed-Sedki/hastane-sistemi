class Api::V1::Admin::ReportsController < ApplicationController
  # GET /api/v1/admin/reports/dashboard - Overall statistics
  def dashboard
    render json: {
      total_patients: Patient.count,
      total_doctors: Doctor.count,
      total_appointments: Appointment.count,
      pending_appointments: Appointment.by_status('pending').count,
      confirmed_appointments: Appointment.by_status('confirmed').count,
      cancelled_appointments: Appointment.by_status('cancelled').count,
      completed_appointments: Appointment.by_status('completed').count,
      upcoming_appointments: Appointment.upcoming.count,
      past_appointments: Appointment.past.count
    }, status: :ok
  end

  # GET /api/v1/admin/reports/appointments - Detailed appointment report
  def appointments
    start_date = params[:start_date] ? Date.parse(params[:start_date]) : Date.today - 30.days
    end_date = params[:end_date] ? Date.parse(params[:end_date]) : Date.today

    appointments = Appointment.includes(:patient, :doctor)
                              .where(appointment_date: start_date..end_date)
                              .order(appointment_date: :desc)

    render json: {
      period: {
        start_date: start_date,
        end_date: end_date
      },
      total_appointments: appointments.count,
      appointments_by_status: {
        pending: appointments.by_status('pending').count,
        confirmed: appointments.by_status('confirmed').count,
        cancelled: appointments.by_status('cancelled').count,
        completed: appointments.by_status('completed').count
      },
      appointments: appointments.as_json(
        include: {
          patient: { only: [:id, :name, :email] },
          doctor: { only: [:id, :name, :specialization] }
        }
      )
    }, status: :ok
  rescue ArgumentError => e
    render json: { error: "Invalid date format" }, status: :bad_request
  end

  # GET /api/v1/admin/reports/doctors - Doctor performance report
  def doctors
    doctors = Doctor.includes(:appointments).all

    doctor_stats = doctors.map do |doctor|
      {
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization,
        phone: doctor.phone,
        total_appointments: doctor.appointments.count,
        upcoming_appointments: doctor.appointments.upcoming.count,
        completed_appointments: doctor.appointments.by_status('completed').count,
        cancelled_appointments: doctor.appointments.by_status('cancelled').count
      }
    end

    render json: {
      total_doctors: doctors.count,
      doctors: doctor_stats
    }, status: :ok
  end

  # GET /api/v1/admin/reports/patients - Patient statistics
  def patients
    patients = Patient.includes(:appointments).all

    patient_stats = patients.map do |patient|
      {
        id: patient.id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        date_of_birth: patient.date_of_birth,
        address: '',
        total_appointments: patient.appointments.count,
        upcoming_appointments: patient.appointments.upcoming.count,
        last_appointment: patient.appointments.order(appointment_date: :desc).first&.appointment_date
      }
    end

    render json: {
      total_patients: patients.count,
      patients: patient_stats
    }, status: :ok
  end
end
