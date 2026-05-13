-- 1. Add user_id column to posts table
ALTER TABLE public.posts
ADD COLUMN IF NOT EXISTS user_id UUID DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;

-- 2. Drop old insert policy
DROP POLICY IF EXISTS "Allow authenticated users to insert posts" ON public.posts;

-- 3. Create strict insert policy
CREATE POLICY "Allow authenticated users to insert posts"
ON public.posts
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
);