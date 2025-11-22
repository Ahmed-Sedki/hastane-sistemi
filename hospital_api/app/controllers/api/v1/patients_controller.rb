class Api::V1::PatientsController < ApplicationController
  before_action :set_patient, only: [:show, :update, :destroy]

  # GET /api/v1/patients
  def index
    @patients = Patient.all
    render json: @patients, status: :ok
  end

  # GET /api/v1/patients/:id
  def show
    render json: @patient, status: :ok
  end

  # POST /api/v1/patients
  def create
    @patient = Patient.new(patient_params)

    if @patient.save
      render json: @patient, status: :created
    else
      render json: { errors: @patient.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /api/v1/patients/:id
  def update
    if @patient.update(patient_params)
      render json: @patient, status: :ok
    else
      render json: { errors: @patient.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /api/v1/patients/:id
  def destroy
    @patient.destroy
    head :no_content
  end

  private

  def set_patient
    @patient = Patient.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Patient not found' }, status: :not_found
  end

  def patient_params
    params.require(:patient).permit(:name, :email, :phone, :date_of_birth, :medical_history)
  end
end
