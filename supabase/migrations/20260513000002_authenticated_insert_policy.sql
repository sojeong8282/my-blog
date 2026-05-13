-- 1. Add user_id column to posts table to link posts to authors
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) DEFAULT auth.uid() ON DELETE CASCADE;

-- 2. Drop any previous insert policies
DROP POLICY IF EXISTS "Allow public insert access on posts" ON public.posts;
DROP POLICY IF EXISTS "Allow authenticated users to insert posts" ON public.posts;

-- 3. Create a new policy restricting INSERT to authenticated users
-- AND ensuring the user_id being inserted matches the authenticated user's ID
CREATE POLICY "Allow authenticated users to insert posts" 
ON public.posts 
FOR INSERT 
TO authenticated 
WITH CHECK (auth.uid() = user_id);

-- (Optional) Policy for Update
CREATE POLICY "Allow authenticated users to update their own posts"
ON public.posts
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- (Optional) Policy for Delete
CREATE POLICY "Allow authenticated users to delete their own posts"
ON public.posts
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
