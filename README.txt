Gym Tracker website

This folder is the gym-tracker GitHub repository.
Netlify deploys it automatically whenever a change is pushed to the main branch.

Files
- index.html          the app
- supabase.js         Supabase client library (591.supabase.js is part of it)
- manifest.webmanifest, *.png   home-screen name and icon

Data lives in your Supabase project (tables: public.workouts,
public.exercises and public.gym_plans). A gym plan is shown
only to the person whose row it is. The plan itself is read-only in the app; exercises
typed into it and bold on/off are saved in the "edits" column.
Sign in with the user you created under Authentication > Users.
