# Supabase Setup Guide 🚀

To fully enable Supabase for the Optix project, you need to configure your database and update your environment variables.

## 1. Database Schema (SQL)

Run the following SQL in your **Supabase SQL Editor** to create the `products` table and set up row-level security.

```sql
-- Create the products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price NUMERIC NOT NULL,
  category TEXT NOT NULL,
  gender TEXT NOT NULL,
  stock INTEGER DEFAULT 0,
  image TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read products
CREATE POLICY "Allow public read access" ON products
  FOR SELECT USING (true);

-- Create a policy that strictly checks app_metadata for the admin role
CREATE POLICY "Allow admin to manage products" ON products
  FOR ALL 
  TO authenticated
  USING ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' )
  WITH CHECK ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );
```

## 2. Environment Variables

Update your [`.env.local`](file:///Users/virajkumar/Downloads/majestic-v1.0.1/.env.local) file with the credentials from your **Project Settings > API**.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
NEXT_PUBLIC_USE_SUPABASE=true
```

## 3. Authentication Setup

1.  In the Supabase Dashboard, go to **Authentication > Providers**.
2.  Ensure **Email** is enabled.
3.  (Optional) Disable "Confirm Email" if you want users to sign in immediately after registration for testing.

## 4. Storage (Optional)

If you want to host product images on Supabase:
1.  Go to **Storage > Buckets**.
2.  Create a public bucket named `product-images`.
3.  Update the `image` field in the `products` table with the public URL of the uploaded images.
