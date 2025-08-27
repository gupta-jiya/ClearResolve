# ClearResolve – Complaint Management System

## Overview  
**ClearResolve** is a complaint management system built to streamline issue resolution between clients and organizations. It provides separate **User** and **Admin** panels, role-based access, and a simple workflow to lodge, manage, and resolve complaints efficiently.  
Admins can only log in using company emails ending with **`@reil.com`**, ensuring secure role separation.

---

## Features

### User Panel  
1. **Google Login** – Authenticate securely via Google OAuth 2.0 (Supabase Auth).  
2. **Submit Complaints** – File complaints with description and category.  
3. **Track Progress** – Check the status of complaints (Open, In Progress, Resolved).  
4. **History** – View complaint history with timestamps.  

### Admin Panel  
1. **Domain-Restricted Login** – Only `@reil.com` emails are granted admin access.  
2. **Manage Complaints** – Assign, update, and close complaints.  
3. **Dashboard View** – Overview of pending and resolved complaints.  
4. **User Communication** – Update complaint status with instant feedback to users.  

---

## Tech Stack  
- **Frontend**: React + TypeScript + Tailwind CSS + shadcn-ui  
- **Backend**: Supabase (SQL Database + Auth)  
- **Authentication**: Google OAuth 2.0 (Supabase Auth)  
- **Development Tooling**: Vite  

---

## Installation & Setup

### Prerequisites  
- Node.js (>= 18)  
- npm or yarn  
- Supabase project (with SQL DB and Auth enabled)  

### Steps

1. **Clone the repository**  
git clone <YOUR_GIT_URL>
cd clearresolve



2. **Install dependencies**  
npm install



3. **Configure environment variables**  
Create a `.env` file in the root directory and add:  
VITE_SUPABASE_URL=<your_supabase_url>
VITE_SUPABASE_ANON_KEY=<your_supabase_anon_key>



4. **Start the development server**  
npm run dev



5. **Open the application**  
Open your browser and go to:  
http://localhost:5173



---

## Usage

### User Login  
- Click Login with Google.  
- Authenticate with any valid Gmail account.  
- Submit new complaints.  
- Track the progress and view history.  

### Admin Login  
- Click Login with Google.  
- Authenticate with an email ending in `@reil.com`.  
- Access the Admin Panel.  
- Manage and resolve complaints.  

---

## Roadmap  
- Add Field Engineer role with restricted permissions.  
- Enable email notifications for complaint updates.  
- Provide analytics dashboard with trends.  
- Implement advanced search and filters. 