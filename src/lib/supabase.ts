import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ndiewwtwyhlpndxogrmz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kaWV3d3R3eWhscG5keG9ncm16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5OTU2MTYsImV4cCI6MjA3NzU3MTYxNn0.awadf-KYc5wjN1kNdv_o6xmtDaQerv6OVn2JKR3KTc8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
