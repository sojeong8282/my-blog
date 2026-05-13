-- Seed Categories
INSERT INTO public.categories (id, name, slug) VALUES 
('11111111-1111-1111-1111-111111111111', 'Technology', 'technology'),
('22222222-2222-2222-2222-222222222222', 'Design', 'design'),
('33333333-3333-3333-3333-333333333333', 'Lifestyle', 'lifestyle')
ON CONFLICT (slug) DO NOTHING;

-- Seed Posts
INSERT INTO public.posts (title, excerpt, content, image_url, category_id) VALUES 
('The Future of Web Development', 'Exploring new frameworks and the evolution of the web in 2026 and beyond.', 'Full content goes here...', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', '11111111-1111-1111-1111-111111111111'),
('Mastering UI/UX Design', 'Learn the core principles of creating intuitive and beautiful user interfaces.', 'Full content goes here...', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80', '22222222-2222-2222-2222-222222222222'),
('Balancing Work and Life', 'Tips on how to maintain a healthy work-life balance while working remotely.', 'Full content goes here...', 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80', '33333333-3333-3333-3333-333333333333'),
('Introduction to Supabase', 'Why Supabase is an excellent alternative to Firebase for your next big project.', 'Full content goes here...', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', '11111111-1111-1111-1111-111111111111'),
('Typography Matters', 'How selecting the right fonts can completely change the feel of your website.', 'Full content goes here...', 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80', '22222222-2222-2222-2222-222222222222'),
('Minimalism in 2026', 'A look into how minimalist lifestyle trends have shaped the current decade.', 'Full content goes here...', 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=80', '33333333-3333-3333-3333-333333333333'),
('Advanced React Patterns', 'Take your React skills to the next level with these advanced design patterns.', 'Full content goes here...', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', '11111111-1111-1111-1111-111111111111')
ON CONFLICT DO NOTHING;
