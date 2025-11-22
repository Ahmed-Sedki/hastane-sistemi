Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # API routes
  namespace :api do
    namespace :v1 do
      resources :patients

      resources :doctors do
        collection do
          get 'available'
        end
      end

      resources :appointments do
        member do
          patch 'cancel'
          patch 'confirm'
        end
      end

      namespace :admin do
        get 'reports/dashboard', to: 'reports#dashboard'
        get 'reports/appointments', to: 'reports#appointments'
        get 'reports/doctors', to: 'reports#doctors'
        get 'reports/patients', to: 'reports#patients'
      end
    end
  end

  # Defines the root path route ("/")
  # root "posts#index"
end
