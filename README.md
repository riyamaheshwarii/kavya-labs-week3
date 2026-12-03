# Kavya Labs — Week 3

## Admin Dashboard — User Management & Analytics

This project is the Week 3 submission for the Kavya Labs weekly development assignment.

Week 3 extends the Kavya Labs application with a secure **Admin Dashboard** for monitoring platform activity, managing users, and viewing basic analytics.

## Features

### 🔐 Admin Authentication
- Google authentication using Auth.js
- Admin-only access to the `/admin` route
- Unauthenticated users are redirected to the login page
- Non-admin users are redirected to the user dashboard

### 📊 Admin Overview
- Total users
- Active users
- Inactive users
- Platform usage
- System operational status

### 📈 Analytics
- User growth visualization
- Monthly user activity
- Active sessions
- Returning users
- Feature adoption

### 👥 User Management
- View registered users
- Search users by name or email
- Filter users by Active/Inactive status
- Activate or deactivate users
- View individual user information

### 📥 Data Export
- Export the user management data as a CSV file
- Downloaded file: `kavya-labs-users.csv`

### 🎨 Responsive UI
- Clean Kavya Labs visual style
- Responsive layout
- Desktop sidebar navigation
- Mobile-friendly user management table
- Green and white interface consistent with previous weeks

## Tech Stack

- **Next.js 16**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Auth.js / NextAuth**
- **Google OAuth**
- **Vercel**

## Project Structure

```text
kavya-labs-week3/
├── app/
│   ├── admin/
│   │   └── page.tsx
│   ├── api/
│   │   └── admin/
│   │       └── session/
│   │           └── route.ts
│   ├── login/
│   │   └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── auth.ts
├── .env.local
├── package.json
└── README.md
```

## Admin Access

The admin dashboard is available at:

```text
/admin
```

Admin access is restricted using the configured administrator Google account.

The administrator email is stored using an environment variable rather than being hard-coded into the application.

## Environment Variables

Create a `.env.local` file and configure the required authentication variables:

```env
AUTH_SECRET=your_auth_secret
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
ADMIN_EMAIL=your_admin_email
```

> Never commit `.env.local` or expose authentication credentials in the GitHub repository.

## Running Locally

Clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Admin Dashboard

After signing in with the authorized administrator Google account, navigate to:

```text
http://localhost:3000/admin
```

The dashboard provides access to user management, analytics, and platform overview features.

## Security

Admin access is verified on the server through the admin session API.

The application checks:

1. Whether the user is authenticated.
2. Whether the authenticated Google account matches the configured administrator email.
3. Whether the user should be allowed to access the Admin Dashboard.

Unauthorized users cannot access the admin dashboard.

## Deployment

The application can be deployed using **Vercel**.

### Production Checklist

- Configure all required environment variables in Vercel.
- Add the production URL to the Google OAuth configuration.
- Verify Google authentication.
- Verify admin access.
- Test `/admin` after deployment.

## Week 3 Outcome

The Week 3 implementation adds an administrative layer to Kavya Labs, allowing administrators to monitor platform usage and manage users through a dedicated dashboard.

### Key Deliverables

- Secure Admin Dashboard
- User management
- User search and filtering
- User activation/deactivation
- Analytics section
- CSV export
- Admin authentication and authorization
- Responsive UI

## Author

**Riya Maheshwari**

Kavya Labs — Week 3 Submission