class Api::V1::DoctorsController < ApplicationController
  before_action :set_doctor, only: [:show, :update, :destroy]

  # GET /api/v1/doctors
  def index
    @doctors = Doctor.all
    render json: @doctors, status: :ok
  end

  # GET /api/v1/doctors/:id
  def show
    render json: @doctor, status: :ok
  end

  # GET /api/v1/doctors/available - Check doctor availability
  def available
    date = params[:date] ? Date.parse(params[:date]) : Date.today
    time = params[:time]
    specialization = params[:specialization]

    doctors = Doctor.all
    doctors = doctors.where(specialization: specialization) if specialization.present?

    available_doctors = doctors.select do |doctor|
      if time.present?
        doctor.available?(date, time)
      else
        true
      end
    end

    render json: {
      date: date,
      time: time,
      specialization: specialization,
      available_doctors: available_doctors
    }, status: :ok
  rescue ArgumentError => e
    render json: { error: "Invalid date format" }, status: :bad_request
  end

  # POST /api/v1/doctors
  def create
    @doctor = Doctor.new(doctor_params)

    if @doctor.save
      render json: @doctor, status: :created
    else
      render json: { errors: @doctor.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /api/v1/doctors/:id
  def update
    if @doctor.update(doctor_params)
      render json: @doctor, status: :ok
    else
      render json: { errors: @doctor.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /api/v1/doctors/:id
  def destroy
    @doctor.destroy
    head :no_content
  end

  private

  def set_doctor
    @doctor = Doctor.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Doctor not found' }, status: :not_found
  end

  def doctor_params
    params.require(:doctor).permit(:name, :email, :specialization, :phone)
  end
end
