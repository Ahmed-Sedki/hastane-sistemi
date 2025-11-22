class CreateDoctors < ActiveRecord::Migration[8.0]
  def change
    create_table :doctors do |t|
      t.string :name
      t.string :email
      t.string :specialization
      t.string :phone

      t.timestamps
    end
  end
end
