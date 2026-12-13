# 🏥 Hospital Appointment Booking

A responsive and interactive **Hospital Appointment Booking** website built using **HTML5, CSS3, Vanilla JavaScript, Fetch API, and Vite**.

## 📌 Day 12 - Task 1

### State Persistence with Local Storage

This task adds **client-side state persistence** to the Hospital Appointment Booking website using the browser's **Local Storage API**.

The application remembers important user interactions even after refreshing the page.

---

## ✨ Features

### 💾 State Persistence

The application stores and restores:

- Doctor search/filter values
- Doctor availability filter
- Bookmarked doctors
- Appointment form inputs
- Saved appointment information

### 🔍 Search & Filters

Users can:

- Search doctors by name or specialization
- Filter doctors based on availability
- Retain filter settings after page refresh

### ⭐ Doctor Bookmarks

Users can bookmark doctors for quick access.

Bookmark state is stored in Local Storage and restored automatically when the page loads.

### 📅 Appointment Form Persistence

Appointment form information can be temporarily saved in the browser.

The saved state is restored after refreshing the page.

### 🗑️ Clear Saved State

A **Clear Saved State** button is provided to remove saved filters, bookmarks, and appointment information from Local Storage.

### 🌐 Fetch API

Doctor information is dynamically retrieved using a public API.

The application includes:

- Loading state
- Successful response handling
- Empty response handling
- Error handling
- Retry functionality
- Request timeout handling

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Local Storage API
- Vite
- Responsive Web Design

---

## 📱 Responsive Design

The website is optimized for:

- Desktop
- Laptop
- Tablet
- Mobile devices

Responsive breakpoints are implemented using CSS media queries.

---

## 🔐 Error Handling

The application handles:

- Invalid form inputs
- Invalid email addresses
- Invalid appointment dates
- Empty API responses
- API request failures
- API timeout
- Local Storage errors
- Invalid saved Local Storage data

---

## ♿ Accessibility

The application includes:

- Semantic HTML elements
- Accessible form labels
- Keyboard-friendly controls
- Focus states
- ARIA live regions
- Reduced-motion support
- Accessible color contrast

---

## 🧪 Testing

The following scenarios were tested:

- Search functionality
- Availability filtering
- Bookmark persistence
- Appointment form persistence
- Page refresh state restoration
- Clear saved state functionality
- API loading
- API error handling
- API timeout
- Empty API response
- Responsive mobile layout
- Production build

### Production Build

```bash
npm run build
```

The project successfully generates the production build using Vite.

---

## ⚖️ Trade-offs & Limitations

### Advantages

- Simple browser-based persistence
- No backend database required
- Fast access to saved state
- Works after page refresh
- Easy to implement and maintain

### Limitations

- Data is stored only in the user's browser
- Data is not synchronized between devices
- Clearing browser storage removes saved state
- Local Storage should not be used for sensitive information
- Storage capacity is limited

---

## 🚀 Future Improvements

Possible improvements include:

- Backend database integration
- User authentication
- Cloud-based appointment storage
- Multi-device synchronization
- Better appointment management
- Server-side validation
- Secure user accounts
- Production API integration

---

## ⚙️ Configuration

The project uses Vite environment files:

### Development

`.env.development`

```env
VITE_APP_NAME=Hospital Appointment Booking
VITE_APP_ENV=development
VITE_API_TIMEOUT=10000
```

### Production

`.env.production`

```env
VITE_APP_NAME=Hospital Appointment Booking
VITE_APP_ENV=production
VITE_API_TIMEOUT=10000
```

> `VITE_*` environment variables are client-visible and must not contain passwords, API secrets, or private credentials.

---

## ▶️ Run the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
hospital-appointment-booking/
│
├── index.html
├── style.css
├── script.js
├── package.json
├── vite.config.js
├── .env.development
├── .env.production
└── README.md
```

---

## 📌 Project Summary

The **Hospital Appointment Booking** project demonstrates how modern frontend techniques can be combined with browser storage and asynchronous JavaScript.

Day 12 focuses on **State Persistence using Local Storage**, allowing users to retain filters, bookmarks, and appointment form information across page refreshes while maintaining responsive design, accessibility, validation, error handling, and production-ready configuration.