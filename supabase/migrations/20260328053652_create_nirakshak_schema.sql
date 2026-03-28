/*
  # Nirakshak AI - Database Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `full_name` (text)
      - `role` (text) - 'officer' or 'admin'
      - `badge_number` (text)
      - `department` (text)
      - `created_at` (timestamptz)
      
    - `incidents`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `incident_text` (text)
      - `incident_type` (text)
      - `location` (text)
      - `extracted_entities` (jsonb)
      - `suggested_ipc_sections` (jsonb)
      - `risk_score` (integer)
      - `severity` (text)
      - `status` (text)
      - `created_at` (timestamptz)
      
    - `firs`
      - `id` (uuid, primary key)
      - `incident_id` (uuid, references incidents)
      - `user_id` (uuid, references profiles)
      - `fir_number` (text)
      - `complainant_name` (text)
      - `complainant_address` (text)
      - `complainant_contact` (text)
      - `incident_summary` (text)
      - `ipc_sections` (jsonb)
      - `location` (text)
      - `date_of_incident` (timestamptz)
      - `witness_details` (text)
      - `evidence_details` (text)
      - `officer_remarks` (text)
      - `status` (text)
      - `created_at` (timestamptz)
      
    - `ipc_sections`
      - `id` (uuid, primary key)
      - `section_number` (text)
      - `title` (text)
      - `description` (text)
      - `punishment` (text)
      - `category` (text)
      - `created_at` (timestamptz)
      
    - `legal_cases`
      - `id` (uuid, primary key)
      - `case_title` (text)
      - `case_number` (text)
      - `summary` (text)
      - `ipc_sections` (jsonb)
      - `verdict` (text)
      - `year` (integer)
      - `created_at` (timestamptz)
      
    - `chat_messages`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `message` (text)
      - `response` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text NOT NULL,
  role text DEFAULT 'officer',
  badge_number text,
  department text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create incidents table
CREATE TABLE IF NOT EXISTS incidents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  incident_text text NOT NULL,
  incident_type text,
  location text,
  extracted_entities jsonb DEFAULT '{}',
  suggested_ipc_sections jsonb DEFAULT '[]',
  risk_score integer DEFAULT 0,
  severity text DEFAULT 'low',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own incidents"
  ON incidents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create incidents"
  ON incidents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own incidents"
  ON incidents FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create firs table
CREATE TABLE IF NOT EXISTS firs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  incident_id uuid REFERENCES incidents(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  fir_number text NOT NULL,
  complainant_name text,
  complainant_address text,
  complainant_contact text,
  incident_summary text,
  ipc_sections jsonb DEFAULT '[]',
  location text,
  date_of_incident timestamptz,
  witness_details text,
  evidence_details text,
  officer_remarks text,
  status text DEFAULT 'draft',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE firs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own FIRs"
  ON firs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create FIRs"
  ON firs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own FIRs"
  ON firs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create ipc_sections table
CREATE TABLE IF NOT EXISTS ipc_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_number text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  punishment text,
  category text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ipc_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view IPC sections"
  ON ipc_sections FOR SELECT
  TO authenticated
  USING (true);

-- Create legal_cases table
CREATE TABLE IF NOT EXISTS legal_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_title text NOT NULL,
  case_number text,
  summary text,
  ipc_sections jsonb DEFAULT '[]',
  verdict text,
  year integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE legal_cases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view legal cases"
  ON legal_cases FOR SELECT
  TO authenticated
  USING (true);

-- Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  message text NOT NULL,
  response text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chat messages"
  ON chat_messages FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create chat messages"
  ON chat_messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
