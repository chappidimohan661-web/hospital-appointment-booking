/* =====================================================
   CAREPLUS HOSPITAL
   DAY 9 - TASK 2 + DAY 10 - TASK 1
   VANILLA JAVASCRIPT + ASYNCHRONOUS FETCH OPERATIONS
   ===================================================== */


/* =====================================================
   DAY 9 - DOCTOR DATA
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
   DAY 9 - DISPLAY DOCTORS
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
   DAY 9 - FILTER DOCTORS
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
   DAY 9 - SEARCH EVENTS
   ===================================================== */

if (doctorSearch) {

    doctorSearch.addEventListener("input", function () {
        filterDoctors();
    });
}


if (specialtyFilter) {

    specialtyFilter.addEventListener("change", function () {
        filterDoctors();
    });
}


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


        /* ================= FORM RESULT ================= */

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
   SET MINIMUM APPOINTMENT DATE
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
   DAY 10 - TASK 1
   ASYNCHRONOUS FETCH OPERATIONS
   ===================================================== */

/*
   Public API:
   JSONPlaceholder Users API

   The API provides user information.
   The returned user data is transformed into
   hospital-style doctor records for display.
*/

const API_URL = "https://jsonplaceholder.typicode.com/users";


const apiDoctorList =
    document.getElementById("apiDoctorList");

const apiStatus =
    document.getElementById("apiStatus");

const apiLoading =
    document.getElementById("apiLoading");

const apiError =
    document.getElementById("apiError");

const apiErrorMessage =
    document.getElementById("apiErrorMessage");

const apiEmpty =
    document.getElementById("apiEmpty");

const retryApiButton =
    document.getElementById("retryApiButton");


/* =====================================================
   API UI STATE
   ===================================================== */

function showApiLoading() {

    if (apiLoading) {
        apiLoading.hidden = false;
    }

    if (apiError) {
        apiError.hidden = true;
    }

    if (apiEmpty) {
        apiEmpty.hidden = true;
    }

    if (apiDoctorList) {
        apiDoctorList.innerHTML = "";
    }

    if (apiStatus) {
        apiStatus.textContent =
            "Loading doctor data from public API...";
    }
}


function showApiError(message) {

    if (apiLoading) {
        apiLoading.hidden = true;
    }

    if (apiError) {
        apiError.hidden = false;
    }

    if (apiEmpty) {
        apiEmpty.hidden = true;
    }

    if (apiStatus) {
        apiStatus.textContent =
            "Unable to load doctor data.";
    }

    if (apiErrorMessage) {
        apiErrorMessage.textContent = message;
    }
}


function showApiEmpty() {

    if (apiLoading) {
        apiLoading.hidden = true;
    }

    if (apiError) {
        apiError.hidden = true;
    }

    if (apiEmpty) {
        apiEmpty.hidden = false;
    }

    if (apiStatus) {
        apiStatus.textContent =
            "The API returned no doctor records.";
    }
}


/* =====================================================
   CREATE DOCTOR DATA FROM API USER
   ===================================================== */

function convertUserToDoctor(user, index) {

    const specialties = [
        "Cardiologist",
        "Neurologist",
        "General Physician",
        "Pediatrician"
    ];

    const avatars = [
        "👨‍⚕️",
        "👩‍⚕️"
    ];

    const specialty =
        specialties[index % specialties.length];

    const experience =
        `${5 + index} years experience`;

    const fee =
        `₹${500 + (index * 50)} Consultation`;

    const available =
        index % 3 !== 0;

    return {
        name: `Dr. ${user.name}`,
        specialty: specialty,
        experience: experience,
        fee: fee,
        available: available,
        avatar: avatars[index % avatars.length],
        email: user.email,
        city: user.address
            ? user.address.city
            : "Unknown"
    };
}


/* =====================================================
   DISPLAY API DOCTORS
   ===================================================== */

function displayApiDoctors(apiDoctors) {

    if (!apiDoctorList) {
        return;
    }

    apiDoctorList.innerHTML = "";

    apiDoctors.forEach(function (doctor) {

        const doctorCard =
            document.createElement("article");

        doctorCard.className =
            "dynamic-doctor-card";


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

                <span>
                    🎓 ${doctor.experience}
                </span>

                <span>
                    💳 ${doctor.fee}
                </span>

                <span>
                    📧 ${doctor.email}
                </span>

                <span>
                    📍 ${doctor.city}
                </span>

            </div>


            <div class="doctor-availability ${
                doctor.available
                    ? "available"
                    : "unavailable"
            }">

                <span class="availability-indicator"></span>

                ${
                    doctor.available
                        ? "Available for Appointment"
                        : "Currently Unavailable"
                }

            </div>
        `;

        apiDoctorList.appendChild(doctorCard);
    });


    if (apiLoading) {
        apiLoading.hidden = true;
    }

    if (apiError) {
        apiError.hidden = true;
    }

    if (apiEmpty) {
        apiEmpty.hidden = true;
    }

    if (apiStatus) {

        apiStatus.textContent =
            `${apiDoctors.length} doctor records loaded successfully from the API.`;
    }
}


/* =====================================================
   FETCH DOCTOR DATA
   ===================================================== */

async function fetchDoctorsFromApi() {

    showApiLoading();

    try {

        const response =
            await fetch(API_URL);


        /* ================= HTTP ERROR ================= */

        if (!response.ok) {

            throw new Error(
                `API request failed with status ${response.status}.`
            );
        }


        /* ================= JSON RESPONSE ================= */

        const data =
            await response.json();


        /* ================= EMPTY RESPONSE ================= */

        if (!Array.isArray(data) || data.length === 0) {

            showApiEmpty();

            return;
        }


        /* ================= TRANSFORM API DATA ================= */

        const apiDoctors =
            data.map(function (user, index) {

                return convertUserToDoctor(
                    user,
                    index
                );
            });


        /* ================= DISPLAY ================= */

        displayApiDoctors(apiDoctors);


    } catch (error) {

        console.error(
            "API Fetch Error:",
            error
        );


        showApiError(
            "Could not retrieve doctor information. Please check your internet connection and try again."
        );
    }
}


/* =====================================================
   RETRY API REQUEST
   ===================================================== */

if (retryApiButton) {

    retryApiButton.addEventListener(
        "click",
        function () {

            fetchDoctorsFromApi();

        }
    );
}


/* =====================================================
   INITIAL LOAD
   ===================================================== */

filterDoctors();

fetchDoctorsFromApi();


console.log(
    "CarePlus Hospital - Day 9 Task 2 + Day 10 Task 1 loaded successfully."
);