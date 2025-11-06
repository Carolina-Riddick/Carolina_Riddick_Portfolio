/*
  # Create contact_messages table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `name` (text) - Name of the person submitting the form
      - `email` (text) - Email address of the sender
      - `message` (text) - The actual message content
      - `created_at` (timestamptz) - Timestamp when the message was submitted
  
  2. Security
    - Enable RLS on `contact_messages` table
    - Add policy to allow anyone to insert messages (public form submission)
    - No read policies (only admin can view through Supabase dashboard)
  
  3. Notes
    - Messages are stored for review in the Supabase dashboard
    - Table Editor path: Dashboard → Table Editor → contact_messages
    - All submitted contact form data will be preserved here
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);