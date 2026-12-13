# 🏥 Hospital Appointment Booking

A responsive and interactive **Hospital Appointment Booking** website built using **HTML5, CSS3, Vanilla JavaScript, Fetch API, Local Storage, and Vite**.

---

# 📌 Day 12 - Task 1

## State Persistence with Local Storage

This task adds **client-side state persistence** to the Hospital Appointment Booking website using the browser's **Local Storage API**.

The application remembers important user interactions even after refreshing the page.

### ✨ Features

#### 💾 State Persistence

The application stores and restores:

- Doctor search/filter values
- Doctor availability filter
- Bookmarked doctors
- Appointment form inputs
- Saved appointment information

#### 🔍 Search & Filters

Users can:

- Search doctors by name or specialization
- Filter doctors based on availability
- Retain filter settings after page refresh

#### ⭐ Doctor Bookmarks

Users can bookmark doctors for quick access.

Bookmark state is stored in Local Storage and restored automatically when the page loads.

#### 📅 Appointment Form Persistence

Appointment form information can be temporarily saved in the browser.

The saved state is restored after refreshing the page.

#### 🗑️ Clear Saved State

A **Clear Saved State** button removes saved filters, bookmarks, and appointment information from Local Storage.

#### 🌐 Fetch API

Doctor information is dynamically retrieved using a public API.

The application includes:

- Loading state
- Successful response handling
- Empty response handling
- Error handling
- Retry functionality
- Request timeout handling

---

# ♿ Day 12 - Task 2

## Web Accessibility Audit

This task improves the Hospital Appointment Booking website using accessibility best practices and verifies the implementation through a **Lighthouse Accessibility audit**.

### ✨ Accessibility Improvements

The application includes:

- Semantic HTML5 structure
- Accessible navigation
- ARIA labels
- ARIA live regions
- Accessible form labels
- Accessible error messages
- Keyboard-navigable links and buttons
- Visible keyboard focus indicators
- Skip-to-main-content link
- Screen-reader-friendly hidden headings
- Accessible dynamic doctor sections
- Accessible status and error messages
- Reduced-motion support
- Accessible color contrast

### ⌨️ Keyboard Navigation

The website can be operated using the keyboard.

Tested interactions include:

- `Tab` for forward navigation
- `Shift + Tab` for backward navigation
- `Enter` for links and buttons
- Keyboard focus indicators
- Skip-to-main-content navigation

Native HTML links, buttons, inputs, and select controls are used to maintain standard keyboard accessibility.

### 🏷️ ARIA Implementation

ARIA attributes are used where additional information is required for assistive technologies.

Examples include:

- `aria-label`
- `aria-labelledby`
- `aria-describedby`
- `aria-live`
- `aria-atomic`
- `aria-hidden`
- `role="status"`
- `role="alert"`
- `role="region"`

### 🎨 Contrast & Visual Accessibility

The interface uses accessible text and background combinations and provides clear focus indicators for keyboard users.

The design also supports:

```css
@media (prefers-reduced-motion: reduce)
```

to reduce unnecessary animation for users who prefer reduced motion.

### 🔎 Lighthouse Audit

The website was tested using **Google Chrome Lighthouse**.

**Accessibility Score: 100/100 ✅**

The audit confirms that the implemented accessibility improvements meet the Lighthouse accessibility checks used during testing.

---

# ⚖️ Accessibility Trade-offs & Limitations

### Trade-offs

- ARIA attributes improve accessibility but add additional markup.
- Extra focus styles require additional CSS.
- Accessibility testing adds an additional validation step during development.
- Semantic structure may require more careful HTML organization.

### Limitations

- Lighthouse cannot completely replace testing with real assistive technologies.
- Accessibility behavior may vary between browsers and screen readers.
- Dynamic content still requires continuous accessibility testing when features change.
- Automated audits cannot identify every usability issue.

### Improvements for the Next Version

Future accessibility improvements could include:

- Testing with NVDA and VoiceOver
- More extensive screen-reader testing
- Manual accessibility testing with real users
- Improved accessible announcements for dynamic updates
- Accessibility testing as part of CI/CD
- Automated accessibility checks on every push

---

# 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Local Storage API
- Vite
- Responsive Web Design
- Chrome Lighthouse

---

# 📱 Responsive Design

The website is optimized for:

- Desktop
- Laptop
- Tablet
- Mobile devices

Responsive breakpoints are implemented using CSS media queries.

---

# 🔐 Error Handling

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

# 🧪 Testing

The following scenarios were tested:

### Functionality

- Search functionality
- Availability filtering
- Bookmark persistence
- Appointment form persistence
- Page refresh state restoration
- Clear saved state functionality

### API

- API loading state
- Successful API response
- API error handling
- API timeout
- Empty API response
- Retry functionality

### Accessibility

- Keyboard navigation
- Visible focus states
- Skip link
- Form labels
- ARIA labels
- ARIA live regions
- Error announcements
- Reduced-motion support
- Color contrast
- Lighthouse Accessibility audit

### Responsive Testing

- Desktop layout
- Tablet layout
- Mobile layout
- Navigation behavior
- Form responsiveness
- Doctor card responsiveness

### Production Testing

Production build was tested using:

```bash
npm run build
```

The project successfully generates the production build using Vite.

---

# ⚖️ Day 12 - Overall Trade-offs & Limitations

## Advantages

- Simple browser-based persistence
- No backend database required
- Fast access to saved state
- Works after page refresh
- Easy to implement and maintain
- Improved keyboard accessibility
- Better support for assistive technologies
- Lighthouse Accessibility score of 100

## Limitations

- Data is stored only in the user's browser
- Data is not synchronized between devices
- Clearing browser storage removes saved state
- Local Storage should not be used for sensitive information
- Storage capacity is limited
- Automated accessibility tools cannot detect every accessibility problem

---

# 🚀 Future Improvements

Possible improvements include:

- Backend database integration
- User authentication
- Cloud-based appointment storage
- Multi-device synchronization
- Better appointment management
- Server-side validation
- Secure user accounts
- Production API integration
- Screen-reader testing
- Automated accessibility testing in CI/CD

---

# ⚙️ Configuration

The project uses Vite environment files.

## Development

`.env.development`

```env
VITE_APP_NAME=Hospital Appointment Booking
VITE_APP_ENV=development
VITE_API_TIMEOUT=10000
```

## Production

`.env.production`

```env
VITE_APP_NAME=Hospital Appointment Booking
VITE_APP_ENV=production
VITE_API_TIMEOUT=10000
```

> `VITE_*` environment variables are client-visible and must not contain passwords, API secrets, or private credentials.

---

# ▶️ Run the Project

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

# 📂 Project Structure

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

# 🔒 Security Notes

- No passwords or API secrets are stored in frontend environment variables.
- `VITE_*` variables are treated as public client-side configuration.
- User input is validated before processing.
- Dynamic content is handled carefully to reduce unsafe HTML injection.
- Local Storage is not used for sensitive information.

---

# ⏱️ Performance & Production Readiness

The project supports a simple production workflow:

```bash
npm install
npm run build
npm run preview
```

Vite is used for optimized production builds and a consistent development workflow.

---

# 📌 Project Summary

The **Hospital Appointment Booking** project demonstrates modern frontend development techniques including responsive design, asynchronous JavaScript, browser-based state persistence, accessibility improvements, validation, error handling, and Vite configuration.

### Day 12 Summary

**Task 1:** Implemented **State Persistence using Local Storage**, allowing users to retain filters, bookmarks, and appointment information across page refreshes.

**Task 2:** Implemented **Web Accessibility improvements** including ARIA labels, keyboard navigation, focus indicators, semantic HTML, accessible forms, reduced-motion support, and contrast improvements.

The final accessibility implementation was verified using **Chrome Lighthouse with an Accessibility score of 100/100**.