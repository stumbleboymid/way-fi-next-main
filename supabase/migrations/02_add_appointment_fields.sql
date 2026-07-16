-- Add appointment structured columns to leads table
ALTER TABLE leads 
ADD COLUMN IF NOT EXISTS appointment_date DATE,
ADD COLUMN IF NOT EXISTS appointment_time TEXT,
ADD COLUMN IF NOT EXISTS chat_mode TEXT DEFAULT 'auto'; -- 'auto' or 'manual' to manage takeover
