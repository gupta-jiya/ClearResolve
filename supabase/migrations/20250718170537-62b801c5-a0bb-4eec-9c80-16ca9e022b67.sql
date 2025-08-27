
-- Add RLS policies for the complaints table
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;

-- Policy for users to view their own complaints
CREATE POLICY "Users can view their own complaints" 
  ON public.complaints 
  FOR SELECT 
  USING (auth.uid() = user_id);

-- Policy for users to insert their own complaints
CREATE POLICY "Users can insert their own complaints" 
  ON public.complaints 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Policy for users to update their own complaints (limited fields)
CREATE POLICY "Users can update their own complaints" 
  ON public.complaints 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Create user roles table for admin functionality
CREATE TYPE public.user_role AS ENUM ('user', 'admin');

CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role user_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Policy for users to view their own roles
CREATE POLICY "Users can view their own roles" 
  ON public.user_roles 
  FOR SELECT 
  USING (auth.uid() = user_id);

-- Create a security definer function to check if user has admin role
CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 
    FROM public.user_roles 
    WHERE user_roles.user_id = $1 AND role = 'admin'
  );
$$;

-- Policy for admins to view all complaints
CREATE POLICY "Admins can view all complaints" 
  ON public.complaints 
  FOR SELECT 
  USING (public.is_admin(auth.uid()));

-- Policy for admins to update all complaints
CREATE POLICY "Admins can update all complaints" 
  ON public.complaints 
  FOR UPDATE 
  USING (public.is_admin(auth.uid()));

-- Add response field to complaints table for admin responses
ALTER TABLE public.complaints 
ADD COLUMN response TEXT,
ADD COLUMN assigned_to TEXT;

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_complaints_updated_at 
  BEFORE UPDATE ON public.complaints 
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert a default admin user role (you can change this email to your admin email)
INSERT INTO public.user_roles (user_id, role) 
SELECT id, 'admin' FROM auth.users WHERE email = 'admin@reil.com'
ON CONFLICT (user_id, role) DO NOTHING;
