-- Create admin user for brandxprt admin panel access
-- Email: ayusharma0xyz@gmail.com
-- Password: #Ay08557

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  confirmation_token,
  recovery_token
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'ayusharma0xyz@gmail.com',
  crypt('#Ay08557', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW(),
  '',
  ''
);
