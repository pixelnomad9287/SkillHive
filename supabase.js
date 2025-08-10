import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = createClient(supabaseUrl, supabaseKey)

/* ---------- AUTH HELPERS ---------- */
export const auth = {
  signUp:   (email, pass, userData = {}) =>
    supabase.auth.signUp({ email, password: pass, options: {  userData }}),

  signIn:   (email, pass) => supabase.auth.signInWithPassword({ email, password: pass }),
  signOut:  ()            => supabase.auth.signOut(),
  getUser:  ()            => supabase.auth.getUser().then(r => r.data.user)
}

/* ---------- DB HELPERS ---------- */
export const database = {
  /* USERS */
  getUsers: (type = null) => {
    let q = supabase.from('users').select('*').order('created_at', { ascending: false })
    if (type) q = q.eq('user_type', type)
    return q
  },
  getUserByEmail: email   =>
    supabase.from('users').select('*').eq('email', email).single(),
  createUser:     data    =>
    supabase.from('users').insert([{ ...data, created_at: new Date() }]).select().single(),

  /* JOBS */
  getJobs: (filters={}) => {
    let q = supabase.from('jobs')
      .select('*, client:users!jobs_client_id_fkey(*)')
      .order('created_at', { ascending:false })
    if (filters.category && filters.category!=='all') q = q.eq('category', filters.category)
    if (filters.search)
      q = q.or(`title_en.ilike.%${filters.search}%,title_zh.ilike.%${filters.search}%,description_en.ilike.%${filters.search}%`)
    return q
  },
  createJob:  data =>
    supabase.from('jobs').insert([{ ...data, created_at:new Date() }]).select().single(),

  /* APPLICATIONS */
  createApplication: data =>
    supabase.from('applications').insert([{ ...data, created_at:new Date() }]).select().single()
}
