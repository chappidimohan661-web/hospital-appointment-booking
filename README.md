# 🏥 Hospital Appointment Booking

A responsive and interactive **Hospital Appointment Booking** website built using **HTML5, CSS3, Vanilla JavaScript, Fetch API, and Vite**.

## 📌 Day 11 - Task 1

### Vite Configuration Environments

This task focuses on configuring the Hospital Appointment Booking project using **Vite** with separate development and production environments.

The project demonstrates **Vite configuration, environment variables, absolute import aliases, development and production servers, production build optimization, asset processing, API timeout handling, and security-focused configuration**.

---

## ✨ Features

### ⚙️ Vite Configuration

- Vite development server configuration
- Production preview server configuration
- Separate development and production environments
- Custom development port
- Custom preview port
- Strict port configuration
- Automatic browser opening in development

### 🌍 Environment Variables

The project uses environment-specific configuration files:

- `.env.development`
- `.env.production`

Environment variables include:

- Application name
- Application environment
- API timeout value

Example:

```env
VITE_APP_NAME=Hospital Appointment Booking
VITE_APP_ENV=development
VITE_API_TIMEOUT=10000
```

---

## 📦 Absolute Import Aliases

Vite aliases are configured for cleaner and easier imports.

Available aliases:

```text
@           → Project root
@components → components directory
@assets     → assets directory
```

This helps avoid long relative import paths and keeps the project structure cleaner.

---

## 🚀 Development Environment

The development environment is configured for easy local development.

Run:

```bash
npm run dev
```

The Vite development server runs on:

```text
http://localhost:5173
```

---

## 🏗️ Production Build

The project is configured to generate an optimized production build.

Run:

```bash
npm run build
```

The production files are generated inside:

```text
dist/
```

Production optimization includes:

- JavaScript minification
- CSS minification
- Optimized asset processing
- Clean production output
- Disabled source maps
- Automatic cleanup of the previous build

---

## 👀 Production Preview

The production build can be tested locally using:

```bash
npm run preview
```

The preview server runs on:

```text
http://localhost:4173
```

This allows the production build to be tested before deployment.

---

## 🔐 Security & Configuration Checks

The project includes basic security-focused configuration practices.

### `.gitignore`

The following files and folders are excluded from Git:

```text
node_modules/
dist/
.vite/
.env
.env.local
.vscode/
.idea/
*.log
```

This prevents unnecessary dependencies, build files, cache files, editor settings, and local environment files from being committed.

> **Note:** Vite variables beginning with `VITE_` are exposed to the client-side application. Sensitive information such as API secrets or passwords should never be stored in `VITE_*` variables.

---

## ⏱️ API Timeout Handling

The application includes API timeout handling using `AbortController`.

If the external API does not respond within the configured timeout period:

```text
API Request
     ↓
Wait for Response
     ↓
Timeout Reached
     ↓
Abort Request
     ↓
Display Error Message
```

This prevents the application from waiting indefinitely for an API response.

---

## 🔎 Search & Filtering

The application supports:

- Search doctors by name
- Search doctors by specialty
- Real-time search
- Specialty filtering
- Availability filtering
- Combined search and filter operations
- No-results handling

---

## 🩺 Dynamic Doctor Information

Doctor information is dynamically processed and displayed using JavaScript.

Each doctor card can display:

- Doctor name
- Medical specialty
- Experience
- Consultation fee
- Email
- City
- Availability status

---

## 🔄 Application Data Flow

```text
User Opens Website
        ↓
Load Vite Environment
        ↓
Read Environment Variables
        ↓
Fetch Doctor Data
        ↓
Show Loading State
        ↓
Validate API Response
        ↓
Create Doctor Cards
        ↓
Display Doctor Data
        ↓
Search / Filter Doctors
        ↓
Handle Errors / Empty Results
```

---

## ⚠️ Error Handling

The application handles different failure conditions:

- Network failure
- API request failure
- API timeout
- Invalid API response
- Empty response
- Unexpected data format
- No matching search results

When an API request fails, an appropriate error message is displayed and the user can retry the request.

---

## 🧪 Testing

The following areas were tested:

### Development Testing

- Vite development server
- Environment variables
- Doctor data loading
- Search functionality
- Filtering functionality
- Error handling
- API timeout handling
- Responsive layout

### Production Testing

- Production build using `npm run build`
- Optimized files generated in `dist/`
- Production preview using `npm run preview`
- Browser testing of the production build

The production build completed successfully.

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Async/Await
- AbortController
- DOM Manipulation
- Flexbox
- CSS Grid
- Vite
- npm
- Environment Variables

No external JavaScript UI libraries were used.

---

## 📂 Project Structure

```text
hospital-appointment-booking/
│
├── .env.development
├── .env.production
├── .gitignore
├── index.html
├── style.css
├── script.js
├── package.json
├── vite.config.js
├── README.md
└── dist/
```

> `dist/`, `node_modules/`, and `.vite/` are generated/local directories and should not be committed to Git.

---

## 🎯 Task Objectives

The main objectives of Day 11 Task 1 are:

- Understand Vite configuration
- Configure development and production environments
- Use environment variables
- Configure absolute import aliases
- Configure development and preview servers
- Optimize production builds
- Configure CSS and asset processing
- Implement API timeout handling
- Apply basic security practices
- Test development and production environments
- Document the complete configuration

---

## 📋 NPM Commands

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Create production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

---

## 📌 Conclusion

The Hospital Appointment Booking project was successfully configured with **Vite development and production environments**.

The task demonstrates practical usage of **environment variables, Vite aliases, build optimization, asset processing, development and preview servers, API timeout handling, and security-focused configuration**.

The application was tested in both development and production environments, and the production build completed successfully.

---

## 👨‍💻 Project

**Hospital Appointment Booking**

Built as part of the **Day 11 - Task 1: Vite Configuration Environments** assignment.