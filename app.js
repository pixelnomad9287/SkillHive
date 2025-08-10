/* ---------- imports ---------- */
import { auth, database } from './supabase.js'

class FreelanceApp {
  constructor () {
    this.lang  = 'en'
    this.user  = null
    this.page  = 'home'
    document.addEventListener('DOMContentLoaded', () => this.init())
  }

  async init () {
    await this.checkSession()
    this.bindUI()
    this.goto('home')
  }

  /* ---------- session ---------- */
  async checkSession () {
    this.user = await auth.getUser()
    this.toggleAuthUI()
  }

  toggleAuthUI () {
    document.getElementById('authButtons').classList.toggle('hidden', !!this.user)
    document.getElementById('userMenu').classList.toggle('hidden', !this.user)
    document.body.className = this.user ? this.user.user_type : ''
  }

  /* ---------- UI binding ---------- */
  bindUI () {
    /* language */
    document.getElementById('langToggle')
      .addEventListener('click', () => { this.lang = this.lang==='en'?'zh':'en'; this.renderPage() })

    /* navigation */
    document.querySelectorAll('[data-page]')
      .forEach(a=>a.addEventListener('click', e=>{
        e.preventDefault(); this.goto(a.dataset.page)
      }))

    /* auth */
    document.querySelector('[data-action="login"]')
      .addEventListener('click', ()=>document.getElementById('loginModal').classList.remove('hidden'))

    document.querySelector('[data-action="register"]')
      .addEventListener('click', ()=>document.getElementById('registerModal').classList.remove('hidden'))

    document.querySelector('[data-action="logout"]')
      .addEventListener('click', async()=>{
        await auth.signOut(); this.user=null; this.toggleAuthUI(); this.goto('home')
      })

    /* login form */
    document.getElementById('loginForm').addEventListener('submit', async e=>{
      e.preventDefault()
      const f = new FormData(e.target)
      const { error } = await auth.signIn(f.get('email'), f.get('password'))
      if (error) return alert(error.message)
      await this.checkSession(); document.getElementById('loginModal').classList.add('hidden'); this.goto('profile')
    })

    /* register form */
    document.getElementById('registerForm').addEventListener('submit', async e=>{
      e.preventDefault()
      const f = new FormData(e.target)
      const email = f.get('email')
      const pass  = f.get('password')
      const type  = f.get('userType')
      const name  = f.get('name')
      const { error } = await auth.signUp(email, pass, { full_name:name, user_type:type })
      if (error) return alert(error.message)
      /* create profile row */
      await database.createUser({ id:(await auth.getUser()).id, email, full_name:name, user_type:type })
      await this.checkSession(); document.getElementById('registerModal').classList.add('hidden'); this.goto('profile')
    })

    /* post-job form */
    document.getElementById('postJobForm').addEventListener('submit', async e=>{
      e.preventDefault()
      const f = new FormData(e.target)
      const job = {
        client_id: this.user.id,
        title_en:  f.get('titleEn'),
        title_zh:  f.get('titleZh'),
        description_en: f.get('descEn'),
        description_zh: f.get('descZh'),
        category:  f.get('category'),
        budget:    Number(f.get('budget')),
        deadline:  f.get('deadline'),
        status:    'open'
      }
      const { error } = await database.createJob(job)
      if (error) return alert(error.message)
      alert('Job posted'); this.goto('jobs')
    })
  }

  /* ---------- navigation ---------- */
  goto (page) {
    this.page = page
    document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.id===`${page}Page`))
    this.renderPage()
  }

  /* ---------- rendering ---------- */
  async renderPage () {
    if (this.page==='jobs')  return this.renderJobs()
    if (this.page==='home')  return this.renderFeaturedJobs()
    if (this.page==='freelancers') return this.renderFreelancers()
    if (this.page==='profile') return this.renderProfile()
  }

  async renderFeaturedJobs () {
    const cont = document.getElementById('featuredJobs')
    const { data } = await database.getJobs()
    cont.innerHTML = data.slice(0,3).map(j=>this.cardJob(j)).join('')
  }

  async renderJobs () {
    const cont = document.getElementById('jobsList')
    const { data } = await database.getJobs()
    cont.innerHTML = data.map(j=>this.cardJob(j)).join('')
  }

  async renderFreelancers () {
    const cont = document.getElementById('freelancersList')
    const { data } = await database.getUsers('freelancer')
    cont.innerHTML = data.map(u=>`<div class="card"><h3>${u.full_name}</h3><p>${u.skills?.join(', ')||''}</p></div>`).join('')
  }

  renderProfile () {
    const cont = document.getElementById('profileContent')
    if (!this.user) return cont.innerHTML='<p>Please log in.</p>'
    cont.innerHTML = `<h2>${this.user.email}</h2><p>User type: ${this.user.user_type}</p>`
  }

  /* ---------- helpers ---------- */
  cardJob (j) {
    return `<div class="job-card">
      <div class="job-card__header">
        <h3 class="job-card__title">${j.title_en}</h3>
        <span class="job-card__budget">$${j.budget.toLocaleString()} HKD</span>
      </div>
      <p class="job-card__description">${j.description_en.slice(0,120)}…</p>
      <div class="job-card__footer">
        <button class="btn btn--sm btn--primary" data-job-id="${j.id}" data-action="apply">Apply</button>
      </div>
    </div>`
  }
}

/* ---------- kick-off ---------- */
new FreelanceApp()
