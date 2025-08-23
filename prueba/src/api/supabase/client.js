import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fjjfnqpmashfwdwmupzk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqamZucXBtYXNoZndkd211cHprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDg0NzYsImV4cCI6MjA3MDY4NDQ3Nn0.Z3JYyoYf5UnPYqf-hh1pt96PPYl6CixKUFfL2auolTE'
export const supabase = createClient(supabaseUrl, supabaseKey)




