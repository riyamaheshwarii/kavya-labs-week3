# Kavya Labs — Week 3

## TaskFlow — Task Management & Admin Dashboard

This project is the Week 3 submission for the Kavya Labs development assignment.

Week 3 adds a functional **TaskFlow dashboard** for authenticated users along with an **Admin Dashboard** for user management and platform analytics.

The application uses Google authentication to provide separate user contexts and restrict administrative functionality to the configured administrator account.

---

## Features

### 🔐 Authentication

- Google OAuth authentication using Auth.js
- Secure user session handling
- Login and logout functionality
- Protected dashboard routes
- Admin-only access control
- Unauthorized users are redirected appropriately

---

## 📋 TaskFlow Dashboard

Authenticated users can manage their personal tasks through the TaskFlow dashboard.

### Task Management

- Create new tasks
- Mark tasks as completed
- Mark completed tasks as pending again
- Delete tasks
- Display task creation date
- Empty-state UI when there are no tasks

### 📊 Real-Time Task Statistics

The dashboard displays:

- **Total Tasks**
- **Completed Tasks**
- **Pending Tasks**

The statistics update immediately when tasks are created, completed, or deleted.

### 💾 Task Persistence

Tasks are persisted using browser `localStorage`.

Tasks are loaded again when the user refreshes the page, so task changes are not lost during normal browser refreshes.

Each user's tasks are stored using a user-specific storage key based on their authenticated email address.

---

## 👥 Admin Dashboard

Administrators can access a separate dashboard at:

```text
/admin
```

### Admin Overview

- Total users
- Active users
- Inactive users
- Platform usage
- System status

### Analytics

- User growth visualization
- Activity metrics
- Active sessions
- Returning users
- Feature adoption

### User Management

- View registered users
- Search users
- Filter users by Active/Inactive status
- Activate or deactivate users
- View individual user information

### Data Export

- Export user information as CSV
- Download generated file as `kavya-labs-users.csv`

---

## 🔒 User & Admin Access

The application separates normal user functionality from administrator functionality.

### Normal User

Authenticated users can access:

```text
/dashboard
```

They can only manage their own TaskFlow tasks.

### Administrator

The configured administrator account can access:

```text
/admin
```

Admin authorization is checked through the server-side:

```text
/api/admin/session
```

The administrator email is stored as an environment variable rather than being hard-coded into the application.

---

## 🎨 UI & UX

- Clean Kavya Labs visual design
- Responsive layouts
- Green and white visual theme
- Loading states
- Empty states
- Interactive task controls
- Responsive user management table
- Desktop sidebar navigation for the admin dashboard
- Mobile-friendly layouts

---

## Tech Stack

- **Next.js 16**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Auth.js / NextAuth**
- **Google OAuth**
- **Vercel**
- **Browser localStorage**

---

## Project Structure

```text
kavya-labs-week3/
├── app/
│   ├── admin/
│   │   └── page.tsx
│   │
│   ├── api/
│   │   ├── admin/
│   │   │   └── session/
│   │   │       └── route.ts
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts
│   │
│   ├── dashboard/
│   │   └── page.tsx
│   │
│   ├── login/
│   │   └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── auth.ts
├── .env.local
├── package.json
└── README.md
```

---

## Environment Variables

Create a `.env.local` file locally and configure the required authentication variables:

```env
AUTH_SECRET=your_auth_secret
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
ADMIN_EMAIL=your_admin_email
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| `AUTH_SECRET` | Secret used by Auth.js |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `ADMIN_EMAIL` | Google account authorized as administrator |

> Never commit `.env.local` or expose authentication credentials in the GitHub repository.

---

## Running Locally

Install dependencies:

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

---

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Kavya Labs landing page |
| `/login` | Google authentication |
| `/dashboard` | TaskFlow user dashboard |
| `/admin` | Administrator dashboard |

---

## TaskFlow Usage

After signing in with Google:

1. Open the TaskFlow dashboard.
2. Enter a task in the task input.
3. Click **+ Add Task**.
4. Use the checkbox to mark a task as completed.
5. Click the checkbox again to mark it as pending.
6. Use **Delete** to remove a task.
7. The Total, Completed, and Pending statistics update automatically.
8. Refreshing the page preserves the user's tasks.

---

## Admin Usage

Sign in using the configured administrator Google account and navigate to:

```text
http://localhost:3000/admin
```

The Admin Dashboard provides:

- Platform overview
- Analytics
- User management
- User search and filtering
- User status controls
- CSV export
- Administrator logout

---

## Security

The application uses authenticated sessions to protect user and administrative functionality.

Admin access is verified through the server-side admin session endpoint.

The application checks:

1. Whether the user is authenticated.
2. Whether the authenticated account matches the configured administrator email.
3. Whether the user should be granted administrator access.

Normal users are redirected away from the Admin Dashboard.

---

## Deployment

The application can be deployed using **Vercel**.

### Required Vercel Environment Variables

The following variables must be configured in the Vercel project:

```text
AUTH_SECRET
AUTH_GOOGLE_ID
AUTH_GOOGLE_SECRET
ADMIN_EMAIL
```

After configuring the environment variables, redeploy the application.

The production Google OAuth configuration must also include the appropriate production callback URL.

---

## Week 3 Deliverables

### TaskFlow

- ✅ Google authentication
- ✅ Create task
- ✅ Complete/uncomplete task
- ✅ Delete task
- ✅ Total Tasks statistic
- ✅ Completed Tasks statistic
- ✅ Pending Tasks statistic
- ✅ Real-time statistic updates
- ✅ Persistent tasks after page refresh
- ✅ User-specific task storage

### Admin Dashboard

- ✅ Admin authentication
- ✅ Admin-only route protection
- ✅ User overview
- ✅ User analytics
- ✅ User search
- ✅ Active/Inactive filtering
- ✅ User activation/deactivation
- ✅ User details
- ✅ CSV export
- ✅ Responsive admin interface

---

## Author

**Riya Maheshwari**

Kavya Labs — Week 3 Submission