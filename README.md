# 🏥 MediCare - Full Stack Healthcare App

A modern, full-stack healthcare management system built with **Next.js**, **Django**, and **Tailwind CSS**.

## ✨ Features
- 👤 **Role-based access:** Separate dashboards for Doctors and Patients.
- 📅 **Appointments:** Patients can book appointments; Doctors can confirm and manage them.
- 💊 **Prescriptions:** Doctors can write prescriptions, and Patients can view and download them as PDFs.
- 💳 **Payments:** Integrated with Stripe for secure invoice payments.
- 🌙 **Dark Mode:** Beautiful light/dark theme toggle across the entire app.
- 📧 **Email:** Real Gmail SMTP integration for password resets.

## 🛠️ Tech Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend:** Django, Django REST Framework, SimpleJWT.
- **Database:** SQLite (Development).
- **Other:** Stripe API, ReportLab (PDF generation), Celery (Tasks).

## 🚀 How to Run Locally
1. Clone the repo: `git clone https://github.com/Mengm2464ff4/medicare-app.git`
2. **Backend:**
   - `cd backend`
   - `python -m venv .venv`
   - `source .venv/bin/activate` (or `.venv\Scripts\activate` on Windows)
   - `pip install -r requirements.txt`
   - Create a `.env` file (see `.env.example` or ask the dev).
   - `python manage.py migrate`
   - `python manage.py runserver`
3. **Frontend:**
   - `cd frontend`
   - `npm install`
   - Create a `.env.local` file with your Stripe keys.
   - `npm run dev`

## 📸 Screenshots
(Add a few screenshots of your app here if you want to make it look professional!)
# 🏥 MediCare - Full Stack Healthcare App

🔴 **Live Demo:** [https://your-vercel-link.vercel.app](https://your-vercel-link.vercel.app)
⚙️ **Backend API:** [https://medicare-app-zzys.onrender.com](https://medicare-app-zzys.onrender.com)

...
