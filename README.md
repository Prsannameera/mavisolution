# MaViSolution — Full-Stack Website Clone

A complete replica of MaViSolution.com with Login, Signup, Dashboard, and MySQL storage.

## Tech Stack
- **Backend**: Node.js + Express.js
- **Templating**: EJS
- **Database**: MySQL
- **Auth**: bcryptjs + express-session
- **Styling**: Custom CSS (dark tech aesthetic matching original)

## Project Structure
```
mavisolution/
├── server.js              # Entry point
├── config/
│   ├── db.js              # MySQL connection pool
│   └── setup.sql          # Database schema
├── middleware/
│   └── auth.js            # Session authentication guards
├── routes/
│   ├── auth.js            # Login / Signup / Logout
│   └── dashboard.js       # Dashboard + profile update
├── views/
│   ├── index.ejs          # Homepage (MaViSolution replica)
│   ├── login.ejs          # Login page
│   ├── signup.ejs         # Sign up page
│   ├── dashboard.ejs      # User dashboard
│   └── partials/
│       └── nav.ejs        # Shared navbar
└── public/
    ├── css/style.css      # All styles
    └── js/main.js         # Navbar, particles, animations
```

## Setup Instructions

### 1. MySQL Database
Open MySQL and run:
```sql
SOURCE config/setup.sql;
```
Or run manually:
```sql
CREATE DATABASE mavisolution_db;
USE mavisolution_db;
-- Then paste contents of config/setup.sql
```

### 2. Configure Database Credentials
Edit `config/db.js`:
```js
host: 'localhost',
user: 'root',
password: 'YOUR_MYSQL_PASSWORD',
database: 'mavisolution_db'
```

Or use environment variables:
```bash
export DB_HOST=localhost
export DB_USER=root
export DB_PASS=your_password
export DB_NAME=mavisolution_db
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Server
```bash
npm start
```

Visit: **http://localhost:3000**

## Pages

| Route        | Description                    |
|-------------|-------------------------------|
| `/`          | Homepage (MaViSolution replica)|
| `/login`     | Login page                    |
| `/signup`    | Sign up page                  |
| `/dashboard` | Protected user dashboard      |
| `/logout`    | Session logout                |

## Features
- ✅ Pixel-faithful dark tech aesthetic from MaViSolution
- ✅ Animated hero with floating particles
- ✅ All original sections: Services, About, Tech Stack, Contact
- ✅ Secure login with bcrypt password hashing
- ✅ Session-based authentication
- ✅ Protected dashboard route
- ✅ User profile editing
- ✅ Activity log stored in MySQL
- ✅ Flash messages for feedback
- ✅ Fully responsive (mobile-friendly)
- ✅ Smooth scroll animations & counter effects
