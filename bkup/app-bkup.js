// Freelance Platform App - Fixed Version
class FreelanceApp {
    constructor() {
        this.currentLanguage = 'en';
        this.currentUser = null;
        this.currentPage = 'home';
        
        // In-memory data storage
        this.data = {
            users: [],
            jobs: [],
            applications: [],
            categories: [],
            languages: {}
        };
        
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }
    
    init() {
        console.log('Initializing FreelanceApp...');
        this.loadData();
        this.bindEvents();
        this.updateLanguage();
        this.showPage('home');
        console.log('FreelanceApp initialized successfully');
    }
    
    loadData() {
        // Load sample data
        this.data.categories = [
            {"id": "design", "name_en": "Graphic Design", "name_zh": "å¹³é¢è¨­è¨ˆ"},
            {"id": "web_dev", "name_en": "Web Development", "name_zh": "ç¶²é é–‹ç™¼"},
            {"id": "marketing", "name_en": "Digital Marketing", "name_zh": "æ•¸ç¢¼ç‡ŸéŠ·"},
            {"id": "writing", "name_en": "Content Writing", "name_zh": "å…§å®¹å¯«ä½œ"},
            {"id": "photography", "name_en": "Photography", "name_zh": "æ”å½±"},
            {"id": "video", "name_en": "Video Production", "name_zh": "å½±ç‰‡è£½ä½œ"},
            {"id": "accounting", "name_en": "Accounting", "name_zh": "æœƒè¨ˆ"},
            {"id": "translation", "name_en": "Translation", "name_zh": "ç¿»è­¯"}
        ];
        
        this.data.jobs = [
            {
                "id": "job_1",
                "clientId": "client_1",
                "title_en": "E-commerce Website Design",
                "title_zh": "é›»å­å•†å‹™ç¶²ç«™è¨­è¨ˆ",
                "description_en": "Looking for a talented web designer to create a modern e-commerce website for fashion retail business in Hong Kong.",
                "description_zh": "å°‹æ‰¾æ‰è¯æ©«æº¢çš„ç¶²é è¨­è¨ˆå¸«ï¼Œç‚ºé¦™æ¸¯æ™‚è£é›¶å”®æ¥­å‹™å‰µå»ºç¾ä»£é›»å­å•†å‹™ç¶²ç«™ã€‚",
                "category": "web_dev",
                "budget": 50000,
                "deadline": "2025-09-15",
                "status": "open",
                "applications": []
            },
            {
                "id": "job_2",
                "clientId": "client_2",
                "title_en": "Social Media Marketing Campaign",
                "title_zh": "ç¤¾äº¤åª’é«”ç‡ŸéŠ·æ´»å‹•",
                "description_en": "Need experienced digital marketer to run Instagram and Facebook campaigns for local restaurant chain.",
                "description_zh": "éœ€è¦ç¶“é©—è±å¯Œçš„æ•¸ç¢¼ç‡ŸéŠ·äººå“¡ç‚ºç•¶åœ°é€£éŽ–é¤å»³é‹ç‡ŸInstagramå’ŒFacebookæ´»å‹•ã€‚",
                "category": "marketing",
                "budget": 25000,
                "deadline": "2025-08-30",
                "status": "open",
                "applications": []
            },
            {
                "id": "job_3",
                "clientId": "client_1",
                "title_en": "Mobile App UI Design",
                "title_zh": "æ‰‹æ©Ÿæ‡‰ç”¨ç¨‹å¼UIè¨­è¨ˆ",
                "description_en": "Design modern and user-friendly interface for iOS and Android mobile application.",
                "description_zh": "ç‚ºiOSå’ŒAndroidæ‰‹æ©Ÿæ‡‰ç”¨ç¨‹å¼è¨­è¨ˆç¾ä»£ä¸”ç”¨æˆ¶å‹å¥½çš„ä»‹é¢ã€‚",
                "category": "design",
                "budget": 35000,
                "deadline": "2025-10-01",
                "status": "open",
                "applications": []
            }
        ];
        
        this.data.users = [
            {
                "id": "client_1",
                "type": "client",
                "name_en": "Tech Solutions HK",
                "name_zh": "é¦™æ¸¯ç§‘æŠ€è§£æ±ºæ–¹æ¡ˆ",
                "email": "info@techsolutions.hk",
                "company_en": "Tech Solutions Hong Kong Limited",
                "company_zh": "é¦™æ¸¯ç§‘æŠ€è§£æ±ºæ–¹æ¡ˆæœ‰é™å…¬å¸",
                "bio_en": "Leading technology company specializing in digital transformation for SMEs.",
                "bio_zh": "é ˜å…ˆçš„ç§‘æŠ€å…¬å¸ï¼Œå°ˆé–€ç‚ºä¸­å°ä¼æ¥­æä¾›æ•¸ç¢¼è½‰åž‹æœå‹™ã€‚",
                "rating": 4.8,
                "jobs_posted": 15
            },
            {
                "id": "freelancer_1",
                "type": "freelancer",
                "name_en": "Alice Wong",
                "name_zh": "çŽ‹æ„›éº—çµ²",
                "email": "alice.wong@example.com",
                "skills_en": ["Web Design", "UI/UX Design", "Graphic Design"],
                "skills_zh": ["ç¶²é è¨­è¨ˆ", "ç”¨æˆ¶ä»‹é¢/ç”¨æˆ¶é«”é©—è¨­è¨ˆ", "å¹³é¢è¨­è¨ˆ"],
                "bio_en": "Professional web designer with 8+ years experience serving clients across Asia-Pacific region.",
                "bio_zh": "å°ˆæ¥­ç¶²é è¨­è¨ˆå¸«ï¼Œæ“æœ‰8å¹´ä»¥ä¸Šç‚ºäºžå¤ªåœ°å€å®¢æˆ¶æœå‹™çš„ç¶“é©—ã€‚",
                "hourly_rate": 800,
                "rating": 4.9,
                "projects_completed": 127
            }
        ];
        
        this.data.languages = {
            "en": {
                "site_title": "HK Freelance Hub",
                "tagline": "Connect with Hong Kong's Best Freelance Talent",
                "nav_home": "Home",
                "nav_jobs": "Find Jobs",
                "nav_freelancers": "Find Freelancers",
                "nav_post_job": "Post a Job",
                "nav_login": "Login",
                "nav_register": "Register",
                "nav_profile": "My Profile",
                "nav_messages": "Messages",
                "nav_logout": "Logout",
                "btn_get_started": "Get Started",
                "btn_apply": "Apply Now",
                "btn_submit": "Submit",
                "btn_login": "Login",
                "btn_register": "Register",
                "btn_cancel": "Cancel",
                "form_name": "Full Name",
                "form_email": "Email Address",
                "form_password": "Password",
                "form_user_type": "I am a...",
                "form_client": "Client - I want to hire freelancers",
                "form_freelancer": "Freelancer - I want to find work",
                "form_company": "Company Name",
                "form_skills": "Skills",
                "form_hourly_rate": "Hourly Rate (HKD)",
                "form_bio": "About Me",
                "job_title": "Job Title",
                "job_description": "Job Description",
                "job_category": "Category",
                "job_budget": "Budget (HKD)",
                "job_deadline": "Deadline",
                "search_placeholder": "Search jobs or freelancers...",
                "all_categories": "All Categories",
                "budget_under_10k": "Under $10,000",
                "budget_10k_50k": "$10,000 - $50,000",
                "budget_50k_100k": "$50,000 - $100,000",
                "budget_over_100k": "Over $100,000",
                "no_jobs_found": "No jobs found matching your criteria",
                "no_freelancers_found": "No freelancers found matching your criteria",
                "welcome_message": "Welcome to Hong Kong's premier freelance platform, connecting businesses with top-tier talent across all industries.",
                "projects_completed": "projects completed",
                "rating_text": "Rating",
                "jobs_posted": "jobs posted"
            },
            "zh": {
                "site_title": "é¦™æ¸¯è‡ªç”±å·¥ä½œå¹³å°",
                "tagline": "è¯ç¹«é¦™æ¸¯æœ€å„ªç§€çš„è‡ªç”±å·¥ä½œäººæ‰",
                "nav_home": "é¦–é ",
                "nav_jobs": "æœå°‹å·¥ä½œ",
                "nav_freelancers": "æœå°‹äººæ‰",
                "nav_post_job": "ç™¼ä½ˆå·¥ä½œ",
                "nav_login": "ç™»å…¥",
                "nav_register": "è¨»å†Š",
                "nav_profile": "æˆ‘çš„å€‹äººè³‡æ–™",
                "nav_messages": "è¨Šæ¯",
                "nav_logout": "ç™»å‡º",
                "btn_get_started": "é–‹å§‹ä½¿ç”¨",
                "btn_apply": "ç«‹å³ç”³è«‹",
                "btn_submit": "æäº¤",
                "btn_login": "ç™»å…¥",
                "btn_register": "è¨»å†Š",
                "btn_cancel": "å–æ¶ˆ",
                "form_name": "å…¨å",
                "form_email": "é›»éƒµåœ°å€",
                "form_password": "å¯†ç¢¼",
                "form_user_type": "æˆ‘æ˜¯...",
                "form_client": "å®¢æˆ¶ - æˆ‘æƒ³è˜è«‹è‡ªç”±å·¥ä½œè€…",
                "form_freelancer": "è‡ªç”±å·¥ä½œè€… - æˆ‘æƒ³æ‰¾å·¥ä½œ",
                "form_company": "å…¬å¸åç¨±",
                "form_skills": "æŠ€èƒ½",
                "form_hourly_rate": "æ™‚è–ªï¼ˆæ¸¯å¹£ï¼‰",
                "form_bio": "é—œæ–¼æˆ‘",
                "job_title": "å·¥ä½œè·ä½",
                "job_description": "å·¥ä½œæè¿°",
                "job_category": "é¡žåˆ¥",
                "job_budget": "é ç®—ï¼ˆæ¸¯å¹£ï¼‰",
                "job_deadline": "æˆªæ­¢æ—¥æœŸ",
                "search_placeholder": "æœå°‹å·¥ä½œæˆ–è‡ªç”±å·¥ä½œè€…...",
                "all_categories": "æ‰€æœ‰é¡žåˆ¥",
                "budget_under_10k": "$10,000ä»¥ä¸‹",
                "budget_10k_50k": "$10,000 - $50,000",
                "budget_50k_100k": "$50,000 - $100,000",
                "budget_over_100k": "$100,000ä»¥ä¸Š",
                "no_jobs_found": "æ²’æœ‰æ‰¾åˆ°ç¬¦åˆæ¢ä»¶çš„å·¥ä½œ",
                "no_freelancers_found": "æ²’æœ‰æ‰¾åˆ°ç¬¦åˆæ¢ä»¶çš„è‡ªç”±å·¥ä½œè€…",
                "welcome_message": "æ­¡è¿Žä¾†åˆ°é¦™æ¸¯é¦–å±ˆä¸€æŒ‡çš„è‡ªç”±å·¥ä½œå¹³å°ï¼Œé€£æŽ¥ä¼æ¥­èˆ‡å„è¡Œå„æ¥­çš„é ‚å°–äººæ‰ã€‚",
                "projects_completed": "å·²å®Œæˆé …ç›®",
                "rating_text": "è©•åˆ†",
                "jobs_posted": "å·²ç™¼ä½ˆå·¥ä½œ"
            }
        };
        
        this.populateCategorySelects();
    }
    
    bindEvents() {
        console.log('Binding events...');
        
        // Language toggle
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.onclick = (e) => {
                e.preventDefault();
                this.toggleLanguage();
            };
        }
        
        // Brand/logo click
        const brandTitle = document.querySelector('.brand-title');
        if (brandTitle) {
            brandTitle.style.cursor = 'pointer';
            brandTitle.onclick = (e) => {
                e.preventDefault();
                this.showPage('home');
            };
        }
        
        // Navigation links
        document.querySelectorAll('[data-page]').forEach(link => {
            link.onclick = (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.showPage(page);
            };
        });
        
        // Auth buttons
        document.querySelectorAll('[data-action="login"]').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                this.showModal('loginModal');
            };
        });
        
        document.querySelectorAll('[data-action="register"]').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                this.showModal('registerModal');
            };
        });
        
        document.querySelectorAll('[data-action="logout"]').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                this.logout();
            };
        });
        
        // Modal close functionality
        document.querySelectorAll('.modal__close, .modal__backdrop').forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                const modal = e.target.closest('.modal');
                if (modal) this.hideModal(modal.id);
            };
        });
        
        // Forms
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleLogin(loginForm);
            };
        }
        
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleRegistration(registerForm);
            };
        }
        
        // User type selection
        const userTypeSelect = document.querySelector('select[name="userType"]');
        if (userTypeSelect) {
            userTypeSelect.onchange = (e) => {
                this.toggleUserTypeFields(e.target.value);
            };
        }
        
        // Search functionality
        const jobSearch = document.getElementById('jobSearch');
        if (jobSearch) {
            jobSearch.oninput = () => this.filterJobs();
        }
        
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.onchange = () => this.filterJobs();
        }
        
        const budgetFilter = document.getElementById('budgetFilter');
        if (budgetFilter) {
            budgetFilter.onchange = () => this.filterJobs();
        }
        
        const freelancerSearch = document.getElementById('freelancerSearch');
        if (freelancerSearch) {
            freelancerSearch.oninput = () => this.filterFreelancers();
        }
        
        console.log('Events bound successfully');
    }
    
    toggleLanguage() {
        console.log('Toggling language from', this.currentLanguage);
        this.currentLanguage = this.currentLanguage === 'en' ? 'zh' : 'en';
        this.updateLanguage();
    }
    
    updateLanguage() {
        console.log('Updating language to', this.currentLanguage);
        
        const langButton = document.getElementById('currentLang');
        if (langButton) {
            langButton.textContent = this.currentLanguage === 'en' ? 'EN' : 'ä¸­æ–‡';
        }
        
        document.documentElement.setAttribute('data-lang', this.currentLanguage);
        
        // Update all i18n elements
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const text = this.data.languages[this.currentLanguage]?.[key];
            if (text) {
                element.textContent = text;
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const text = this.data.languages[this.currentLanguage]?.[key];
            if (text) {
                element.placeholder = text;
            }
        });
        
        // Update page title
        document.title = this.data.languages[this.currentLanguage]['site_title'];
        
        // Re-render content if needed
        if (this.currentPage === 'jobs' || this.currentPage === 'home') {
            this.renderJobs();
            this.renderFeaturedJobs();
        }
        if (this.currentPage === 'freelancers') {
            this.renderFreelancers();
        }
        
        this.populateCategorySelects();
    }
    
    showPage(pageId) {
        console.log('Showing page:', pageId);
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.getElementById(pageId + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            
            // Update nav active state
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            document.querySelectorAll(`[data-page="${pageId}"]`).forEach(link => {
                link.classList.add('active');
            });
            
            // Load content
            this.loadPageContent(pageId);
        }
    }
    
    loadPageContent(pageId) {
        switch (pageId) {
            case 'home':
                this.renderFeaturedJobs();
                break;
            case 'jobs':
                this.renderJobs();
                break;
            case 'freelancers':
                this.renderFreelancers();
                break;
            case 'profile':
                this.renderProfile();
                break;
        }
    }
    
    showModal(modalId) {
        console.log('Showing modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    hideModal(modalId) {
        console.log('Hiding modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Reset forms
            const forms = modal.querySelectorAll('form');
            forms.forEach(form => form.reset());
            this.toggleUserTypeFields('');
        }
    }
    
    toggleUserTypeFields(userType) {
        const clientFields = document.getElementById('clientFields');
        const freelancerFields = document.getElementById('freelancerFields');
        
        if (clientFields && freelancerFields) {
            clientFields.classList.add('hidden');
            freelancerFields.classList.add('hidden');
            
            if (userType === 'client') {
                clientFields.classList.remove('hidden');
            } else if (userType === 'freelancer') {
                freelancerFields.classList.remove('hidden');
            }
        }
    }
    
    handleLogin(form) {
        const formData = new FormData(form);
        const email = formData.get('email');
        
        const user = this.data.users.find(u => u.email === email);
        if (user) {
            this.currentUser = user;
            this.updateAuthState();
            this.hideModal('loginModal');
            alert('Login successful!');
            this.showPage('profile');
        } else {
            alert('Invalid credentials. Try: info@techsolutions.hk or alice.wong@example.com');
        }
    }
    
    handleRegistration(form) {
        const formData = new FormData(form);
        
        const newUser = {
            id: 'user_' + Date.now(),
            type: formData.get('userType'),
            name_en: formData.get('name'),
            name_zh: formData.get('name'),
            email: formData.get('email'),
            bio_en: formData.get('bio') || '',
            bio_zh: formData.get('bio') || '',
            rating: 5.0
        };
        
        if (newUser.type === 'client') {
            newUser.company_en = formData.get('company') || '';
            newUser.company_zh = formData.get('company') || '';
            newUser.jobs_posted = 0;
        } else {
            const skills = formData.get('skills') ? formData.get('skills').split(',').map(s => s.trim()) : [];
            newUser.skills_en = skills;
            newUser.skills_zh = skills;
            newUser.hourly_rate = parseInt(formData.get('hourlyRate')) || 0;
            newUser.projects_completed = 0;
        }
        
        this.data.users.push(newUser);
        this.currentUser = newUser;
        this.updateAuthState();
        this.hideModal('registerModal');
        alert('Registration successful!');
        this.showPage('profile');
    }
    
    updateAuthState() {
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.getElementById('userMenu');
        
        if (this.currentUser) {
            if (authButtons) authButtons.classList.add('hidden');
            if (userMenu) userMenu.classList.remove('hidden');
            document.body.className = this.currentUser.type;
        } else {
            if (authButtons) authButtons.classList.remove('hidden');
            if (userMenu) userMenu.classList.add('hidden');
            document.body.className = '';
        }
    }
    
    logout() {
        this.currentUser = null;
        this.updateAuthState();
        this.showPage('home');
        alert('Logged out successfully!');
    }
    
    populateCategorySelects() {
        const selects = [
            document.getElementById('categoryFilter'),
            document.getElementById('freelancerCategoryFilter'),
            document.querySelector('select[name="category"]')
        ];
        
        selects.forEach(select => {
            if (!select) return;
            
            const firstOption = select.querySelector('option');
            const firstText = firstOption ? firstOption.textContent : 'All Categories';
            
            select.innerHTML = `<option value="">${firstText}</option>`;
            
            this.data.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.id;
                option.textContent = this.currentLanguage === 'en' ? category.name_en : category.name_zh;
                select.appendChild(option);
            });
        });
    }
    
    renderFeaturedJobs() {
        const container = document.getElementById('featuredJobs');
        if (!container) return;
        
        const featuredJobs = this.data.jobs.slice(0, 3);
        container.innerHTML = featuredJobs.map(job => this.createJobCard(job)).join('');
    }
    
    renderJobs() {
        const container = document.getElementById('jobsList');
        if (!container) return;
        
        const jobs = this.getFilteredJobs();
        
        if (jobs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>${this.data.languages[this.currentLanguage]['no_jobs_found']}</h3>
                </div>
            `;
        } else {
            container.innerHTML = jobs.map(job => this.createJobCard(job)).join('');
        }
    }
    
    renderFreelancers() {
        const container = document.getElementById('freelancersList');
        if (!container) return;
        
        const freelancers = this.getFilteredFreelancers();
        
        if (freelancers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>${this.data.languages[this.currentLanguage]['no_freelancers_found']}</h3>
                </div>
            `;
        } else {
            container.innerHTML = freelancers.map(freelancer => this.createFreelancerCard(freelancer)).join('');
        }
    }
    
    renderProfile() {
        const container = document.getElementById('profileContent');
        if (!container) return;
        
        if (!this.currentUser) {
            container.innerHTML = '<p>Please login to view your profile.</p>';
            return;
        }
        
        const name = this.currentLanguage === 'en' ? this.currentUser.name_en : this.currentUser.name_zh;
        const bio = this.currentLanguage === 'en' ? this.currentUser.bio_en : this.currentUser.bio_zh;
        
        let profileContent = `
            <div class="profile-card">
                <div class="profile-header">
                    <div class="profile-avatar">${name.charAt(0).toUpperCase()}</div>
                    <div class="profile-info">
                        <h2>${name}</h2>
                        <p>${this.currentUser.email}</p>
                        <p>${bio}</p>
                        <div class="profile-stats">
                            <div class="profile-stat">
                                <span class="profile-stat__value">${this.currentUser.rating}</span>
                                <span class="profile-stat__label">${this.data.languages[this.currentLanguage]['rating_text']}</span>
                            </div>
        `;
        
        if (this.currentUser.type === 'client') {
            profileContent += `
                            <div class="profile-stat">
                                <span class="profile-stat__value">${this.currentUser.jobs_posted || 0}</span>
                                <span class="profile-stat__label">${this.data.languages[this.currentLanguage]['jobs_posted']}</span>
                            </div>
            `;
        } else {
            profileContent += `
                            <div class="profile-stat">
                                <span class="profile-stat__value">${this.currentUser.projects_completed || 0}</span>
                                <span class="profile-stat__label">${this.data.languages[this.currentLanguage]['projects_completed']}</span>
                            </div>
                            <div class="profile-stat">
                                <span class="profile-stat__value">$${this.currentUser.hourly_rate || 0}</span>
                                <span class="profile-stat__label">HKD/hr</span>
                            </div>
            `;
        }
        
        profileContent += `
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = profileContent;
    }
    
    createJobCard(job) {
        const client = this.data.users.find(u => u.id === job.clientId) || {};
        const category = this.data.categories.find(c => c.id === job.category) || {};
        const title = this.currentLanguage === 'en' ? job.title_en : job.title_zh;
        const description = this.currentLanguage === 'en' ? job.description_en : job.description_zh;
        const categoryName = this.currentLanguage === 'en' ? category.name_en : category.name_zh;
        const clientName = this.currentLanguage === 'en' ? client.name_en : client.name_zh;
        
        const canApply = this.currentUser && this.currentUser.type === 'freelancer' && job.status === 'open';
        
        return `
            <div class="job-card" onclick="app.showJobDetails('${job.id}')">
                <div class="job-card__header">
                    <h3 class="job-card__title">${title}</h3>
                    <div class="job-card__company">${clientName || 'Anonymous Client'}</div>
                </div>
                
                <div class="job-card__description">${description}</div>
                
                <div class="job-card__meta">
                    <div class="job-card__budget">$${job.budget.toLocaleString()} HKD</div>
                    <div class="job-card__deadline">${new Date(job.deadline).toLocaleDateString()}</div>
                </div>
                
                <div class="job-card__category">${categoryName || job.category}</div>
                
                ${canApply ? `
                    <div class="job-card__actions">
                        <button class="btn btn--sm btn--primary" onclick="event.stopPropagation(); app.showApplicationModal('${job.id}')">${this.data.languages[this.currentLanguage]['btn_apply']}</button>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    createFreelancerCard(freelancer) {
        const name = this.currentLanguage === 'en' ? freelancer.name_en : freelancer.name_zh;
        const bio = this.currentLanguage === 'en' ? freelancer.bio_en : freelancer.bio_zh;
        const skills = this.currentLanguage === 'en' ? freelancer.skills_en : freelancer.skills_zh;
        
        return `
            <div class="freelancer-card">
                <div class="freelancer-card__avatar">${name.charAt(0).toUpperCase()}</div>
                <div class="freelancer-card__name">${name}</div>
                <div class="freelancer-card__skills">${skills ? skills.join(', ') : ''}</div>
                <div class="freelancer-card__bio">${bio}</div>
                
                <div class="freelancer-card__meta">
                    <div class="freelancer-card__rating">
                        <span class="rating-stars">â˜…</span>
                        <span>${freelancer.rating}</span>
                    </div>
                    <div class="freelancer-card__rate">$${freelancer.hourly_rate || 0}/hr</div>
                </div>
                
                <div class="freelancer-card__stats">
                    <small>${freelancer.projects_completed || 0} ${this.data.languages[this.currentLanguage]['projects_completed']}</small>
                </div>
            </div>
        `;
    }
    
    getFilteredJobs() {
        let jobs = [...this.data.jobs];
        
        const searchTerm = document.getElementById('jobSearch')?.value?.toLowerCase() || '';
        const categoryFilter = document.getElementById('categoryFilter')?.value || '';
        const budgetFilter = document.getElementById('budgetFilter')?.value || '';
        
        if (searchTerm) {
            jobs = jobs.filter(job => {
                const title = this.currentLanguage === 'en' ? job.title_en : job.title_zh;
                const description = this.currentLanguage === 'en' ? job.description_en : job.description_zh;
                return title.toLowerCase().includes(searchTerm) || 
                       description.toLowerCase().includes(searchTerm);
            });
        }
        
        if (categoryFilter) {
            jobs = jobs.filter(job => job.category === categoryFilter);
        }
        
        if (budgetFilter) {
            const [min, max] = budgetFilter.split('-').map(Number);
            jobs = jobs.filter(job => job.budget >= min && job.budget <= max);
        }
        
        return jobs;
    }
    
    getFilteredFreelancers() {
        let freelancers = this.data.users.filter(user => user.type === 'freelancer');
        
        const searchTerm = document.getElementById('freelancerSearch')?.value?.toLowerCase() || '';
        
        if (searchTerm) {
            freelancers = freelancers.filter(freelancer => {
                const name = this.currentLanguage === 'en' ? freelancer.name_en : freelancer.name_zh;
                const skills = this.currentLanguage === 'en' ? freelancer.skills_en : freelancer.skills_zh;
                const bio = this.currentLanguage === 'en' ? freelancer.bio_en : freelancer.bio_zh;
                
                return name.toLowerCase().includes(searchTerm) ||
                       (skills && skills.some(skill => skill.toLowerCase().includes(searchTerm))) ||
                       bio.toLowerCase().includes(searchTerm);
            });
        }
        
        return freelancers;
    }
    
    filterJobs() {
        this.renderJobs();
    }
    
    filterFreelancers() {
        this.renderFreelancers();
    }
    
    showJobDetails(jobId) {
        const job = this.data.jobs.find(j => j.id === jobId);
        if (!job) return;
        
        const client = this.data.users.find(u => u.id === job.clientId) || {};
        const category = this.data.categories.find(c => c.id === job.category) || {};
        
        const title = this.currentLanguage === 'en' ? job.title_en : job.title_zh;
        const description = this.currentLanguage === 'en' ? job.description_en : job.description_zh;
        const categoryName = this.currentLanguage === 'en' ? category.name_en : category.name_zh;
        const clientName = this.currentLanguage === 'en' ? client.name_en : client.name_zh;
        
        document.getElementById('jobModalTitle').textContent = title;
        document.getElementById('jobModalContent').innerHTML = `
            <div class="job-details">
                <div class="job-detail__section">
                    <h4>Client</h4>
                    <p>${clientName || 'Anonymous Client'}</p>
                </div>
                
                <div class="job-detail__section">
                    <h4>Description</h4>
                    <p>${description}</p>
                </div>
                
                <div class="job-detail__section">
                    <h4>Details</h4>
                    <p><strong>Category:</strong> ${categoryName}</p>
                    <p><strong>Budget:</strong> $${job.budget.toLocaleString()} HKD</p>
                    <p><strong>Deadline:</strong> ${new Date(job.deadline).toLocaleDateString()}</p>
                    <p><strong>Status:</strong> ${job.status}</p>
                </div>
            </div>
        `;
        
        this.showModal('jobModal');
    }
    
    showApplicationModal(jobId) {
        const jobIdInput = document.querySelector('input[name="jobId"]');
        if (jobIdInput) {
            jobIdInput.value = jobId;
        }
        this.hideModal('jobModal');
        this.showModal('applicationModal');
    }
}

// Create global app instance
window.app = new FreelanceApp();