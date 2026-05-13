-- Allow public insert access on posts table
CREATE POLICY "Allow public insert access on posts" 
ON public.posts FOR INSERT 
WITH CHECK (true);
