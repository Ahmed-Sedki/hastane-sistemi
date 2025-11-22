class Api::V1::AppointmentsController < ApplicationController
  before_action :set_appointment, only: [:show, :update, :destroy]

  # GET /api/v1/appointments
  def index
    @appointments = Appointment.includes(:patient, :doctor).all

    # Filter by status if provided
    @appointments = @appointments.by_status(params[:status]) if params[:status].present?

    # Filter by patient if provided
    @appointments = @appointments.where(patient_id: params[:patient_id]) if params[:patient_id].present?

    # Filter by doctor if provided
    @appointments = @appointments.where(doctor_id: params[:doctor_id]) if params[:doctor_id].present?

    render json: @appointments.as_json(include: { patient: { only: [:id, :name, :email] }, doctor: { only: [:id, :name, :specialization] } }), status: :ok
  end

  # GET /api/v1/appointments/:id
  def show
    render json: @appointment.as_json(include: { patient: { only: [:id, :name, :email, :phone] }, doctor: { only: [:id, :name, :specialization, :phone] } }), status: :ok
  end

  # POST /api/v1/appointments - Book a new appointment
  def create
    @appointment = Appointment.new(appointment_params)

    if @appointment.save
      render json: {
        message: 'Appointment booked successfully',
        appointment: @appointment.as_json(include: { patient: { only: [:id, :name] }, doctor: { only: [:id, :name, :specialization] } })
      }, status: :created
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /api/v1/appointments/:id
  def update
    if @appointment.update(appointment_params)
      render json: {
        message: 'Appointment updated successfully',
        appointment: @appointment
      }, status: :ok
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /api/v1/appointments/:id
  def destroy
    @appointment.destroy
    render json: { message: 'Appointment cancelled successfully' }, status: :ok
  end

  # PATCH /api/v1/appointments/:id/cancel - Cancel an appointment
  def cancel
    @appointment = Appointment.find(params[:id])

    if @appointment.update(status: 'cancelled')
      render json: {
        message: 'Appointment cancelled successfully',
        appointment: @appointment
      }, status: :ok
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Appointment not found' }, status: :not_found
  end

  # PATCH /api/v1/appointments/:id/confirm - Confirm an appointment
  def confirm
    @appointment = Appointment.find(params[:id])

    if @appointment.update(status: 'confirmed')
      render json: {
        message: 'Appointment confirmed successfully',
        appointment: @appointment
      }, status: :ok
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Appointment not found' }, status: :not_found
  end

  private

  def set_appointment
    @appointment = Appointment.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Appointment not found' }, status: :not_found
  end

  def appointment_params
    params.require(:appointment).permit(:patient_id, :doctor_id, :appointment_date, :appointment_time, :status, :notes)
  end
end
