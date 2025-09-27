-- Create consultation_bookings table
CREATE TABLE IF NOT EXISTS consultation_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Business Information
  business_name VARCHAR(255) NOT NULL,
  business_type VARCHAR(100) NOT NULL,
  industry VARCHAR(100) NOT NULL,
  business_stage VARCHAR(50) NOT NULL,
  
  -- Contact Information
  contact_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  
  -- Service Requirements
  services TEXT[] NOT NULL,
  budget_range VARCHAR(50) NOT NULL,
  timeline VARCHAR(50) NOT NULL,
  
  -- Additional Details
  current_online_presence TEXT,
  specific_requirements TEXT,
  preferred_contact_method VARCHAR(20) DEFAULT 'email',
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending',
  notes TEXT
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_consultation_bookings_created_at ON consultation_bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_consultation_bookings_status ON consultation_bookings(status);
