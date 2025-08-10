// Supabase Configuration and Helper Functions
import { createClient } from 'https://cdn.skypack.dev/@supabase/supabase-js@2';

// Replace these with your actual Supabase credentials
const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL_HERE';
const supabaseKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY_HERE';

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseKey);

// Authentication helpers
export const auth = {
    async signUp(email, password, userData = {}) {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: userData.fullName,
                        user_type: userData.userType
                    }
                }
            });
            return { data, error };
        } catch (error) {
            console.error('SignUp error:', error);
            return { data: null, error };
        }
    },

    async signIn(email, password) {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            return { data, error };
        } catch (error) {
            console.error('SignIn error:', error);
            return { data: null, error };
        }
    },

    async signOut() {
        try {
            const { error } = await supabase.auth.signOut();
            return { error };
        } catch (error) {
            console.error('SignOut error:', error);
            return { error };
        }
    },

    async getUser() {
        try {
            const { data: { user }, error } = await supabase.auth.getUser();
            return user;
        } catch (error) {
            console.error('GetUser error:', error);
            return null;
        }
    },

    async getCurrentSession() {
        try {
            const { data: { session }, error } = await supabase.auth.getSession();
            return session;
        } catch (error) {
            console.error('GetSession error:', error);
            return null;
        }
    },

    onAuthStateChange(callback) {
        return supabase.auth.onAuthStateChange((event, session) => {
            callback(event, session);
        });
    }
};

// Database helpers
export const database = {
    // Users operations
    async getUsers(userType = null) {
        try {
            let query = supabase
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });

            if (userType) {
                query = query.eq('user_type', userType);
            }

            const { data, error } = await query;
            return { data, error };
        } catch (error) {
            console.error('GetUsers error:', error);
            return { data: null, error };
        }
    },

    async getUserById(id) {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', id)
                .single();
            return { data, error };
        } catch (error) {
            console.error('GetUserById error:', error);
            return { data: null, error };
        }
    },

    async createUser(userData) {
        try {
            const { data, error } = await supabase
                .from('users')
                .insert([{
                    ...userData,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }])
                .select()
                .single();
            return { data, error };
        } catch (error) {
            console.error('CreateUser error:', error);
            return { data: null, error };
        }
    },

    async updateUser(id, userData) {
        try {
            const { data, error } = await supabase
                .from('users')
                .update({
                    ...userData,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select()
                .single();
            return { data, error };
        } catch (error) {
            console.error('UpdateUser error:', error);
            return { data: null, error };
        }
    },

    // Jobs operations
    async getJobs(filters = {}) {
        try {
            let query = supabase
                .from('jobs')
                .select(`
                    *,
                    client:users!jobs_client_id_fkey(*)
                `)
                .order('created_at', { ascending: false });

            if (filters.category && filters.category !== 'all') {
                query = query.eq('category', filters.category);
            }

            if (filters.search) {
                query = query.or(`title_en.ilike.%${filters.search}%,title_zh.ilike.%${filters.search}%,description_en.ilike.%${filters.search}%`);
            }

            if (filters.status) {
                query = query.eq('status', filters.status);
            }

            if (filters.clientId) {
                query = query.eq('client_id', filters.clientId);
            }

            const { data, error } = await query;
            return { data, error };
        } catch (error) {
            console.error('GetJobs error:', error);
            return { data: null, error };
        }
    },

    async getJobById(id) {
        try {
            const { data, error } = await supabase
                .from('jobs')
                .select(`
                    *,
                    client:users!jobs_client_id_fkey(*),
                    applications:applications(
                        *,
                        freelancer:users!applications_freelancer_id_fkey(*)
                    )
                `)
                .eq('id', id)
                .single();
            return { data, error };
        } catch (error) {
            console.error('GetJobById error:', error);
            return { data: null, error };
        }
    },

    async createJob(jobData) {
        try {
            const { data, error } = await supabase
                .from('jobs')
                .insert([{
                    ...jobData,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }])
                .select(`
                    *,
                    client:users!jobs_client_id_fkey(*)
                `)
                .single();
            return { data, error };
        } catch (error) {
            console.error('CreateJob error:', error);
            return { data: null, error };
        }
    },

    async updateJob(id, jobData) {
        try {
            const { data, error } = await supabase
                .from('jobs')
                .update({
                    ...jobData,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select(`
                    *,
                    client:users!jobs_client_id_fkey(*)
                `)
                .single();
            return { data, error };
        } catch (error) {
            console.error('UpdateJob error:', error);
            return { data: null, error };
        }
    },

    // Applications operations
    async getApplications(filters = {}) {
        try {
            let query = supabase
                .from('applications')
                .select(`
                    *,
                    job:jobs(*),
                    freelancer:users!applications_freelancer_id_fkey(*)
                `)
                .order('created_at', { ascending: false });

            if (filters.jobId) {
                query = query.eq('job_id', filters.jobId);
            }

            if (filters.freelancerId) {
                query = query.eq('freelancer_id', filters.freelancerId);
            }

            if (filters.status) {
                query = query.eq('status', filters.status);
            }

            const { data, error } = await query;
            return { data, error };
        } catch (error) {
            console.error('GetApplications error:', error);
            return { data: null, error };
        }
    },

    async createApplication(applicationData) {
        try {
            const { data, error } = await supabase
                .from('applications')
                .insert([{
                    ...applicationData,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }])
                .select(`
                    *,
                    job:jobs(*),
                    freelancer:users!applications_freelancer_id_fkey(*)
                `)
                .single();
            return { data, error };
        } catch (error) {
            console.error('CreateApplication error:', error);
            return { data: null, error };
        }
    },

    async updateApplication(id, applicationData) {
        try {
            const { data, error } = await supabase
                .from('applications')
                .update({
                    ...applicationData,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select(`
                    *,
                    job:jobs(*),
                    freelancer:users!applications_freelancer_id_fkey(*)
                `)
                .single();
            return { data, error };
        } catch (error) {
            console.error('UpdateApplication error:', error);
            return { data: null, error };
        }
    },

    // Messages operations (for future use)
    async createMessage(messageData) {
        try {
            const { data, error } = await supabase
                .from('messages')
                .insert([{
                    ...messageData,
                    created_at: new Date().toISOString()
                }])
                .select()
                .single();
            return { data, error };
        } catch (error) {
            console.error('CreateMessage error:', error);
            return { data: null, error };
        }
    },

    async getMessages(filters = {}) {
        try {
            let query = supabase
                .from('messages')
                .select(`
                    *,
                    from_user:users!messages_from_user_id_fkey(*),
                    to_user:users!messages_to_user_id_fkey(*),
                    job:jobs(*)
                `)
                .order('created_at', { ascending: false });

            if (filters.userId) {
                query = query.or(`from_user_id.eq.${filters.userId},to_user_id.eq.${filters.userId}`);
            }

            if (filters.jobId) {
                query = query.eq('job_id', filters.jobId);
            }

            const { data, error } = await query;
            return { data, error };
        } catch (error) {
            console.error('GetMessages error:', error);
            return { data: null, error };
        }
    }
};

// Export configuration check
export const checkSupabaseConfig = () => {
    if (supabaseUrl.includes('YOUR_SUPABASE_URL_HERE') || supabaseKey.includes('YOUR_SUPABASE_ANON_KEY_HERE')) {
        console.warn('⚠️  Please update your Supabase credentials in supabase.js');
        return false;
    }
    return true;
};
