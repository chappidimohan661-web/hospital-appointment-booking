# 🏥 Hospital Appointment Booking

A responsive and interactive **Hospital Appointment Booking** website built using **HTML5, CSS3, Vanilla JavaScript, and Fetch API**.

## 📌 Day 10 - Task 1

### Asynchronous Fetch Operations

This task extends the Hospital Appointment Booking website by integrating a **public external API** to dynamically retrieve and display doctor information.

The project demonstrates asynchronous JavaScript using **Fetch API, async/await, dynamic DOM rendering, loading states, error handling, search, and filtering**.

---

## ✨ Features

### ⚡ Asynchronous Fetch Operations

- Fetch doctor data from a public API
- Asynchronous data retrieval using `async/await`
- Dynamic doctor card generation
- Loading state while fetching data
- Error handling for failed API requests
- Retry option when API request fails
- Empty response handling
- Invalid response handling
- Dynamic status messages

### 🔎 Search & Filtering

- Search doctors by name
- Search doctors by specialty
- Real-time search functionality
- Specialty filtering
- Availability filtering
- Combined search and filter operations
- No-results message

### 🩺 Dynamic Doctor Information

Each dynamically generated doctor card displays:

- Doctor name
- Medical specialty
- Experience
- Consultation fee
- Email
- City
- Availability status

---

## 🔄 API Data Flow

```text
User Opens Website
        ↓
Fetch Doctor Data
        ↓
Show Loading State
        ↓
API Response Received
        ↓
Validate Response
        ↓
Create Doctor Cards
        ↓
Display Data
        ↓
Search / Filter Doctors
```

---

## ⚠️ Error Handling

The application handles different API situations:

- Network failure
- API request failure
- Invalid API response
- Empty doctor data
- Unexpected data format

When the API request fails, the application displays an error message and provides a **Try Again** option.

---

## 🔍 Search & Filter Flow

```text
Doctor Data
     ↓
Search by Name/Specialty
     ↓
Apply Specialty Filter
     ↓
Apply Availability Filter
     ↓
Matching Doctors
     ↓
Display Doctor Cards
```

If no doctor matches the selected search or filters, a **No Results** message is displayed.

---

## 🧪 Testing

The following cases were tested:

- API data loading
- Loading state display
- Successful API response
- Doctor card rendering
- Doctor search
- Specialty filtering
- Availability filtering
- Combined filtering
- No matching results
- API error handling
- Retry functionality
- Responsive layout

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Async/Await
- DOM Manipulation
- Flexbox
- CSS Grid
- Vite

No external JavaScript libraries were used.

---

## 📱 Responsive Design

The website is designed to work across:

- Desktop
- Laptop
- Tablet
- Mobile devices

CSS media queries are used to provide a responsive layout for different screen sizes.

---

## 📂 Project Structure

```text
hospital-appointment-booking/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🎯 Task Objective

The main objective of Day 10 Task 1 is to understand and implement:

- Asynchronous JavaScript
- Fetch API
- API integration
- Dynamic DOM rendering
- Loading states
- Error handling
- Search and filtering
- Edge-case handling
- Responsive user interface

---

## 👨‍💻 Project

**Hospital Appointment Booking**

Built as part of the **Day 10 - Task 1: Asynchronous Fetch Operations** assignment.