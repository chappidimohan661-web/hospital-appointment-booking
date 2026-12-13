/* =====================================================
   CAREPLUS HOSPITAL
   DAY 9 - TASK 2
   VANILLA JAVASCRIPT INTERACTIVITY
   ===================================================== */


/* =====================================================
   DOCTOR DATA
   ===================================================== */

const doctors = [
    {
        name: "Dr. Ananya Rao",
        specialty: "Cardiologist",
        experience: "12 years experience",
        fee: "₹800 Consultation",
        available: true,
        avatar: "👩‍⚕️"
    },
    {
        name: "Dr. Rahul Sharma",
        specialty: "Neurologist",
        experience: "10 years experience",
        fee: "₹900 Consultation",
        available: true,
        avatar: "👨‍⚕️"
    },
    {
        name: "Dr. Priya Reddy",
        specialty: "General Physician",
        experience: "8 years experience",
        fee: "₹500 Consultation",
        available: true,
        avatar: "👩‍⚕️"
    },
    {
        name: "Dr. Arjun Kumar",
        specialty: "Pediatrician",
        experience: "9 years experience",
        fee: "₹600 Consultation",
        available: false,
        avatar: "👨‍⚕️"
    },
    {
        name: "Dr. Sneha Patel",
        specialty: "Cardiologist",
        experience: "11 years experience",
        fee: "₹850 Consultation",
        available: false,
        avatar: "👩‍⚕️"
    },
    {
        name: "Dr. Vikram Singh",
        specialty: "Neurologist",
        experience: "14 years experience",
        fee: "₹950 Consultation",
        available: true,
        avatar: "👨‍⚕️"
    }
];


/* =====================================================
   GET HTML ELEMENTS
   ===================================================== */

const doctorSearch = document.getElementById("doctorSearch");
const specialtyFilter = document.getElementById("specialtyFilter");
const availabilityFilter = document.getElementById("availabilityFilter");

const doctorList = document.getElementById("doctorList");
const dashboardStatus = document.getElementById("dashboardStatus");
const noResults = document.getElementById("noResults");

const appointmentForm = document.getElementById("appointmentForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const dateInput = document.getElementById("date");
const departmentInput = document.getElementById("department");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const dateError = document.getElementById("dateError");
const departmentError = document.getElementById("departmentError");

const formMessage = document.getElementById("formMessage");


/* =====================================================
   DISPLAY DOCTORS
   ===================================================== */

function displayDoctors(filteredDoctors) {

    if (!doctorList) {
        return;
    }

    doctorList.innerHTML = "";

    if (filteredDoctors.length === 0) {

        if (noResults) {
            noResults.style.display = "block";
        }

        if (dashboardStatus) {
            dashboardStatus.textContent =
                "No doctors found matching your search.";
        }

        return;
    }

    if (noResults) {
        noResults.style.display = "none";
    }

    if (dashboardStatus) {
        dashboardStatus.textContent =
            `${filteredDoctors.length} doctor${filteredDoctors.length > 1 ? "s" : ""} found`;
    }

    filteredDoctors.forEach(function (doctor) {

        const doctorCard = document.createElement("article");

        doctorCard.className = "dynamic-doctor-card";

        doctorCard.innerHTML = `
            <div class="dynamic-doctor-top">

                <div class="dynamic-doctor-avatar">
                    ${doctor.avatar}
                </div>

                <div>
                    <h3 class="dynamic-doctor-name">
                        ${doctor.name}
                    </h3>

                    <p class="dynamic-doctor-specialty">
                        ${doctor.specialty}
                    </p>
                </div>

            </div>

            <div class="dynamic-doctor-details">

                <span>🎓 ${doctor.experience}</span>

                <span>💳 ${doctor.fee}</span>

            </div>

            <div class="doctor-availability ${
                doctor.available ? "available" : "unavailable"
            }">

                <span class="availability-indicator"></span>

                ${
                    doctor.available
                        ? "Available for Appointment"
                        : "Currently Unavailable"
                }

            </div>
        `;

        doctorList.appendChild(doctorCard);
    });
}


/* =====================================================
   FILTER DOCTORS
   ===================================================== */

function filterDoctors() {

    const searchText = doctorSearch
        ? doctorSearch.value.trim().toLowerCase()
        : "";

    const specialty = specialtyFilter
        ? specialtyFilter.value
        : "all";

    const availability = availabilityFilter
        ? availabilityFilter.value
        : "all";


    const filteredDoctors = doctors.filter(function (doctor) {

        const matchesSearch =
            doctor.name.toLowerCase().includes(searchText) ||
            doctor.specialty.toLowerCase().includes(searchText);

        const matchesSpecialty =
            specialty === "all" ||
            doctor.specialty === specialty;

        let matchesAvailability = true;

        if (availability === "available") {
            matchesAvailability = doctor.available === true;
        }

        if (availability === "unavailable") {
            matchesAvailability = doctor.available === false;
        }

        return (
            matchesSearch &&
            matchesSpecialty &&
            matchesAvailability
        );
    });


    displayDoctors(filteredDoctors);
}


/* =====================================================
   SEARCH EVENT
   ===================================================== */

if (doctorSearch) {

    doctorSearch.addEventListener("input", function () {
        filterDoctors();
    });
}


/* =====================================================
   SPECIALTY FILTER EVENT
   ===================================================== */

if (specialtyFilter) {

    specialtyFilter.addEventListener("change", function () {
        filterDoctors();
    });
}


/* =====================================================
   AVAILABILITY FILTER EVENT
   ===================================================== */

if (availabilityFilter) {

    availabilityFilter.addEventListener("change", function () {
        filterDoctors();
    });
}


/* =====================================================
   FORM VALIDATION HELPERS
   ===================================================== */

function showError(input, errorElement, message) {

    if (input) {
        input.classList.add("input-error");
        input.classList.remove("input-success");
    }

    if (errorElement) {
        errorElement.textContent = message;
    }
}


function showSuccess(input, errorElement) {

    if (input) {
        input.classList.remove("input-error");
        input.classList.add("input-success");
    }

    if (errorElement) {
        errorElement.textContent = "";
    }
}


function clearFormStyles() {

    const inputs = [
        nameInput,
        emailInput,
        dateInput,
        departmentInput
    ];

    inputs.forEach(function (input) {

        if (input) {
            input.classList.remove("input-error");
            input.classList.remove("input-success");
        }
    });


    const errors = [
        nameError,
        emailError,
        dateError,
        departmentError
    ];

    errors.forEach(function (error) {

        if (error) {
            error.textContent = "";
        }
    });
}


/* =====================================================
   EMAIL VALIDATION
   ===================================================== */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


/* =====================================================
   DATE VALIDATION
   ===================================================== */

function isValidAppointmentDate(dateValue) {

    if (!dateValue) {
        return false;
    }

    const selectedDate = new Date(dateValue);

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return selectedDate >= today;
}


/* =====================================================
   APPOINTMENT FORM
   ===================================================== */

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearFormStyles();

        if (formMessage) {
            formMessage.className = "form-message";
            formMessage.textContent = "";
        }


        const name = nameInput
            ? nameInput.value.trim()
            : "";

        const email = emailInput
            ? emailInput.value.trim()
            : "";

        const date = dateInput
            ? dateInput.value
            : "";

        const department = departmentInput
            ? departmentInput.value
            : "";


        let isValid = true;


        /* ================= NAME ================= */

        if (name === "") {

            showError(
                nameInput,
                nameError,
                "Please enter your name."
            );

            isValid = false;

        } else if (name.length < 3) {

            showError(
                nameInput,
                nameError,
                "Name must contain at least 3 characters."
            );

            isValid = false;

        } else {

            showSuccess(
                nameInput,
                nameError
            );
        }


        /* ================= EMAIL ================= */

        if (email === "") {

            showError(
                emailInput,
                emailError,
                "Please enter your email address."
            );

            isValid = false;

        } else if (!isValidEmail(email)) {

            showError(
                emailInput,
                emailError,
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            showSuccess(
                emailInput,
                emailError
            );
        }


        /* ================= DATE ================= */

        if (date === "") {

            showError(
                dateInput,
                dateError,
                "Please select an appointment date."
            );

            isValid = false;

        } else if (!isValidAppointmentDate(date)) {

            showError(
                dateInput,
                dateError,
                "Please select today or a future date."
            );

            isValid = false;

        } else {

            showSuccess(
                dateInput,
                dateError
            );
        }


        /* ================= DEPARTMENT ================= */

        if (department === "") {

            showError(
                departmentInput,
                departmentError,
                "Please select a department."
            );

            isValid = false;

        } else {

            showSuccess(
                departmentInput,
                departmentError
            );
        }


        /* =================================================
           FORM RESULT
           ================================================= */

        if (!isValid) {

            if (formMessage) {

                formMessage.className =
                    "form-message error";

                formMessage.textContent =
                    "Please correct the errors and try again.";
            }

            return;
        }


        /* ================= SUCCESS ================= */

        if (formMessage) {

            formMessage.className =
                "form-message success";

            formMessage.textContent =
                `Appointment request submitted successfully for ${name}.`;
        }


        appointmentForm.reset();

        clearFormStyles();
    });
}


/* =====================================================
   REAL-TIME FORM VALIDATION
   ===================================================== */

if (nameInput) {

    nameInput.addEventListener("input", function () {

        const value = nameInput.value.trim();

        if (value.length >= 3) {

            showSuccess(
                nameInput,
                nameError
            );

        } else {

            nameInput.classList.remove("input-success");
        }
    });
}


if (emailInput) {

    emailInput.addEventListener("input", function () {

        const value = emailInput.value.trim();

        if (isValidEmail(value)) {

            showSuccess(
                emailInput,
                emailError
            );

        } else {

            emailInput.classList.remove("input-success");
        }
    });
}


if (dateInput) {

    dateInput.addEventListener("change", function () {

        if (isValidAppointmentDate(dateInput.value)) {

            showSuccess(
                dateInput,
                dateError
            );

        } else {

            dateInput.classList.remove("input-success");
        }
    });
}


if (departmentInput) {

    departmentInput.addEventListener("change", function () {

        if (departmentInput.value !== "") {

            showSuccess(
                departmentInput,
                departmentError
            );

        } else {

            departmentInput.classList.remove("input-success");
        }
    });
}


/* =====================================================
   SET MINIMUM DATE
   ===================================================== */

if (dateInput) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    const todayString =
        `${year}-${month}-${day}`;

    dateInput.min = todayString;
}


/* =====================================================
   INITIAL LOAD
   ===================================================== */

filterDoctors();

console.log(
    "CarePlus Hospital - Day 9 Task 2 loaded successfully."
);