import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = 'https://dfdjlcbepuvbrnkmihwm.supabase.co'
   const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmZGpsY2JlcHV2YnJua21paHdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4MjU0MzEsImV4cCI6MjA3MDQwMTQzMX0.HX2eiFzgAw4qEzBRckm_KtxmnzlkRSojLgfrnGm-zns'

   export const supabase = createClient(supabaseUrl, supabaseKey)

   // Helper functions for the app
   export const auth = {
     async signUp(email, password, userData) {
       const { data, error } = await supabase.auth.signUp({
         email,
         password,
         options: {
           data: userData
         }
       })
       return { data, error }
     },

     async signIn(email, password) {
       const { data, error } = await supabase.auth.signInWithPassword({
         email,
         password
       })
       return { data, error }
     },

     async signOut() {
       const { error } = await supabase.auth.signOut()
       return { error }
     },

     async getUser() {
       const { data: { user } } = await supabase.auth.getUser()
       return user
     }
   }

   export const database = {
     // Jobs
     async getJobs(filters = {}) {
       let query = supabase
         .from('jobs')
         .select(`
           *,
           client:users!jobs_client_id_fkey(*)
         `)
         .order('created_at', { ascending: false })

       if (filters.category && filters.category !== 'all') {
         query = query.eq('category', filters.category)
       }

       if (filters.search) {
         query = query.or(`title_en.ilike.%${filters.search}%,title_zh.ilike.%${filters.search}%`)
       }

       const { data, error } = await query
       return { data, error }
     },

     async createJob(jobData) {
       const { data, error } = await supabase
         .from('jobs')
         .insert([jobData])
         .select()
       return { data, error }
     },

     // Users
     async getUsers(type = null) {
       let query = supabase
         .from('users')
         .select('*')
         .order('created_at', { ascending: false })

       if (type) {
         query = query.eq('user_type', type)
       }

       const { data, error } = await query
       return { data, error }
     },

     async createUser(userData) {
       const { data, error } = await supabase
         .from('users')
         .insert([userData])
         .select()
       return { data, error }
     },

     async updateUser(id, userData) {
       const { data, error } = await supabase
         .from('users')
         .update(userData)
         .eq('id', id)
         .select()
       return { data, error }
     },

     // Applications
     async createApplication(applicationData) {
       const { data, error } = await supabase
         .from('applications')
         .insert([applicationData])
         .select()
       return { data, error }
     },

     async getApplicationsForJob(jobId) {
       const { data, error } = await supabase
         .from('applications')
         .select(`
           *,
           freelancer:users!applications_freelancer_id_fkey(*)
         `)
         .eq('job_id', jobId)
       return { data, error }
     }
   }