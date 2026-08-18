# 🔐 Supabase Authentication System

A modern and responsive **User Authentication System** built with **React, Vite, React Router, Supabase Authentication, and PostgreSQL**.

The application allows users to register with their name, email, and password, securely log in, view their profile information, and log out. User profile information is stored in a Supabase PostgreSQL database, while authentication and session management are handled by Supabase Auth.

---

## 🚀 Live Demo

**Live Application:**
Add your Render URL here after deployment.

Example:

`https://supabase-auth-4yld.onrender.com`

---

## 📌 Project Overview

This project demonstrates a complete authentication workflow using React and Supabase.

Users can:

* Create a new account
* Register using name, email, and password
* Prevent duplicate account registration
* Login using email and password
* View their authenticated user details
* Access a protected dashboard
* Logout securely
* Maintain authentication sessions
* Store profile information in PostgreSQL
* Restrict profile access using Row Level Security (RLS)

Supabase provides the cloud authentication and PostgreSQL backend, while React provides the frontend user interface.

---

## ✨ Features

### 👤 User Registration

Users can create an account using:

* Full Name
* Email
* Password

The authentication account is created using Supabase Auth.

Additional user information is stored in the `profiles` PostgreSQL table.

---

### 🔑 User Login

Registered users can login using:

* Email
* Password

Supabase Auth validates the credentials and creates an authenticated session.

Invalid credentials display an error message.

---

### 🚫 Duplicate User Detection

If a user attempts to register using an existing email address, the application displays:

> User already exists. Please login.

The user can then navigate to the Login page.

---

### 🏠 Protected Dashboard

After successful authentication, users are redirected to:

`/dashboard`

The dashboard displays:

* Full Name
* Email
* Role
* User ID
* Account Creation Date

Unauthenticated users cannot access the dashboard.

---

### 🔒 Row Level Security

Supabase Row Level Security (RLS) is used to protect user profile data.

A user can only access their own profile.

The main security condition is:

```sql
auth.uid() = id
```

This prevents one authenticated user from accessing another user's profile.

---

### 🚪 Logout

Users can securely logout from the dashboard.

After logout, the authentication session is removed and the user is redirected to the Login page.

---

### 📱 Responsive UI

The application includes a modern responsive interface that works on:

* Desktop
* Laptop
* Tablet
* Mobile

---

## 🛠️ Technologies Used

| Technology         | Purpose                    |
| ------------------ | -------------------------- |
| React              | Frontend UI                |
| Vite               | Development and build tool |
| React Router       | Client-side routing        |
| Supabase           | Cloud backend              |
| Supabase Auth      | Authentication             |
| PostgreSQL         | Database                   |
| Row Level Security | Database authorization     |
| JavaScript         | Application logic          |
| CSS                | Responsive UI              |
| Git                | Version control            |
| GitHub             | Source code hosting        |
| Render             | Frontend deployment        |

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │     React + Vite    │
                    │      Frontend       │
                    └──────────┬──────────┘
                               │
                               │ Supabase SDK
                               ▼
                    ┌─────────────────────┐
                    │      Supabase       │
                    │   Cloud Platform    │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
                    ▼                     ▼
             ┌─────────────┐       ┌─────────────┐
             │ Supabase    │       │ PostgreSQL  │
             │ Auth        │       │ Database    │
             └──────┬──────┘       └──────┬──────┘
                    │                     │
                    ▼                     ▼
               auth.users             profiles
```

---

## 🔄 Authentication Flow

### Registration

```text
User
 │
 │ Name + Email + Password
 ▼
React Register Page
 │
 ▼
Supabase Auth
 │
 ▼
auth.users
 │
 │ user.id
 ▼
profiles table
 │
 ▼
Registration Successful
 │
 ▼
Login Page
```

---

### Login

```text
User
 │
 │ Email + Password
 ▼
React Login Page
 │
 ▼
Supabase Auth
 │
 ├── Invalid ──► Error Message
 │
 └── Valid
       │
       ▼
   Authenticated Session
       │
       ▼
   /dashboard
```

---

### Dashboard

```text
Dashboard
    │
    ▼
Supabase Auth
    │
    ▼
Get Current User
    │
    ▼
Get User ID
    │
    ▼
profiles table
    │
    ▼
Display User Details
```

---

### Logout

```text
Dashboard
    │
    ▼
Logout
    │
    ▼
supabase.auth.signOut()
    │
    ▼
Session Removed
    │
    ▼
/login
```

---

## 🗄️ Database Structure

The application uses a PostgreSQL table called:

```text
profiles
```

### Profiles Table

| Column       | Type        | Description                |
| ------------ | ----------- | -------------------------- |
| `id`         | UUID        | Authentication user ID     |
| `full_name`  | TEXT        | User's full name           |
| `email`      | TEXT        | User's email               |
| `role`       | TEXT        | User role                  |
| `created_at` | TIMESTAMPTZ | Account creation timestamp |

Example:

```text
profiles
------------------------------------------------
id          | abc-123
full_name   | Jagadish
email       | jagadish@example.com
role        | user
created_at  | 2026-08-18
```

---

## 🔗 Authentication and Profile Relationship

Supabase automatically manages authenticated users inside:

```text
auth.users
```

The application stores additional user information inside:

```text
profiles
```

Both tables are connected through the user ID.

```text
auth.users.id
       │
       │ same UUID
       ▼
profiles.id
```

Example:

```text
auth.users

id: ABC123
email: jagadish@example.com
```

↓

```text
profiles

id: ABC123
full_name: Jagadish
email: jagadish@example.com
role: user
```

---

## 🔐 Row Level Security

Row Level Security is enabled on the `profiles` table.

### View Own Profile

```sql
CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = id);
```

### Insert Own Profile

```sql
CREATE POLICY "Users can insert own profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);
```

### Update Own Profile

```sql
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);
```

These policies ensure users can only work with their own profile data.

---

## 📂 Project Structure

```text
supabase-auth/
│
├── public/
│
├── src/
│   │
│   ├── lib/
│   │   └── supabase.js
│   │
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Move into the project:

```bash
cd YOUR_REPOSITORY
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Install Supabase

If not already installed:

```bash
npm install @supabase/supabase-js
```

---

### 4. Install React Router

```bash
npm install react-router-dom
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Example:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxx
```

Do **not** commit your `.env` file to GitHub.

Supabase's current React documentation uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Vite applications.

---

## 🧪 Run Locally

Start the development server:

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

---

## 🧭 Application Routes

| Route        | Page               | Access    |
| ------------ | ------------------ | --------- |
| `/`          | Redirects to Login | Public    |
| `/register`  | Registration       | Public    |
| `/login`     | Login              | Public    |
| `/dashboard` | User Dashboard     | Protected |

---

## 🧪 Testing

### Test 1 — New Registration

Go to:

```text
/register
```

Enter:

```text
Name: Jagadish
Email: test@example.com
Password: 12345678
```

Click:

```text
Register
```

Verify the user appears in:

**Supabase → Authentication → Users**

Also verify the profile appears in:

**Supabase → Table Editor → profiles**

---

### Test 2 — Duplicate Registration

Try registering with the same email again.

Expected result:

```text
User already exists. Please login.
```

---

### Test 3 — Login

Go to:

```text
/login
```

Enter the registered email and password.

Expected result:

```text
/dashboard
```

---

### Test 4 — Invalid Login

Enter an incorrect password.

Expected result:

```text
Invalid email or password.
```

---

### Test 5 — Dashboard

After login, verify:

```text
Name
Email
Role
User ID
Account Created
```

are displayed.

---

### Test 6 — Protected Route

Logout.

Then manually open:

```text
/dashboard
```

Expected result:

```text
/login
```

The dashboard should not be accessible without authentication.

---

### Test 7 — Logout

Click:

```text
Logout
```

Expected result:

```text
/dashboard
      ↓
   Logout
      ↓
   /login
```

---

## ☁️ Deployment

This project can be deployed using **Render Static Site** because the React application is a frontend/static build. Render supports deploying frontend applications from a Git repository and automatically redeploying when changes are pushed to the selected branch.

### Build Project

Before deployment, test the production build:

```bash
npm run build
```

Vite generates:

```text
dist/
```

---

### Deploy to Render

1. Push the project to GitHub.
2. Open Render.
3. Select **New → Static Site**.
4. Connect your GitHub repository.
5. Select the `main` branch.

Use:

```text
Build Command:
npm install && npm run build
```

Use:

```text
Publish Directory:
dist
```

Render provides environment variables for static sites at build time, so add the Supabase variables in the Render dashboard.

---

## 🔐 Render Environment Variables

Add:

```text
VITE_SUPABASE_URL
```

Value:

```text
Your Supabase Project URL
```

Add:

```text
VITE_SUPABASE_PUBLISHABLE_KEY
```

Value:

```text
Your Supabase Publishable Key
```

Do not add your Supabase secret/service-role key to the React frontend.

---

## 🔀 React Router on Render

Because this project uses React Router, configure a Render rewrite:

```text
Source:
 /*

Destination:
 /index.html

Action:
 Rewrite
```

This allows routes such as:

```text
/login
/register
/dashboard
```

to work correctly when the browser directly requests those paths. Render documents this rewrite requirement for client-side React routing.

---

## 🌐 Production Architecture

After deployment:

```text
                   Internet
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
     Render Cloud           Supabase Cloud
          │                       │
          │                       ├── Supabase Auth
          │                       │
          │                       └── PostgreSQL
          │                              │
          │                           profiles
          │
          ▼
     React Frontend
```

---

## 🔒 Security Notes

* Never commit `.env` to GitHub.
* Never put a Supabase secret/service-role key in React.
* Use the Supabase publishable key for the frontend.
* Enable Row Level Security on database tables.
* Restrict database access using RLS policies.
* Passwords should be handled by Supabase Auth rather than stored in your own table.

Supabase Auth integrates with PostgreSQL and RLS so authenticated requests can be authorized at the row level.

---

## 📸 Screenshots

Add screenshots of the application here.

### Login Page

```text
Add screenshot here
```

### Registration Page

```text
Add screenshot here
```

### Dashboard

```text
Add screenshot here
```

### Supabase Database

```text
Add screenshot here
```

---

## 🎯 Learning Outcomes

Through this project, the following concepts were implemented:

* React component development
* React state management
* React Router
* Authentication
* User registration
* User login
* User logout
* Authentication sessions
* PostgreSQL
* Supabase
* Row Level Security
* Cloud database integration
* Environment variables
* Protected routes
* Responsive UI design
* Git and GitHub
* Cloud deployment

---

## 🚀 Future Improvements

Possible future enhancements include:

* Forgot password functionality
* Password reset
* Email verification
* Google/GitHub OAuth
* Profile editing
* Profile picture upload
* Admin and user roles
* Admin dashboard
* User management
* Account deletion
* Two-factor authentication
* Supabase Storage integration

---

## 👨‍💻 Author

**Jagadish V**

M.Tech Integrated CSE — Data Science & Business Analytics

### Technologies

```text
React
Vite
JavaScript
Supabase
PostgreSQL
React Router
CSS
Git
GitHub
Render
```

---

## ⭐ If You Like This Project

If this project was useful, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is created for educational and development purposes.
