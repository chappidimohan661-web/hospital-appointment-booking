/* =====================================================
   CAREPLUS HOSPITAL
   DAY 9 - TASK 2
   DAY 10 - TASK 1
   DAY 11 - TASK 1
   VANILLA JAVASCRIPT + FETCH API + VITE ENVIRONMENT
   ===================================================== */


/* =====================================================
   1. VITE ENVIRONMENT CONFIGURATION
   ===================================================== */

const APP_NAME =
    import.meta.env.VITE_APP_NAME || "Hospital Appointment Booking";

const APP_ENV =
    import.meta.env.VITE_APP_ENV || "development";

const API_TIMEOUT =
    Number(import.meta.env.VITE_API_TIMEOUT) || 10000;


/* =====================================================
   2. STATIC DOCTOR DATA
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
   3. DOM ELEMENTS
   ===================================================== */

const doctorSearch =
    document.getElementById("doctorSearch");

const specialtyFilter =
    document.getElementById("specialtyFilter");

const availabilityFilter =
    document.getElementById("availabilityFilter");

const doctorList =
    document.getElementById("doctorList");

const dashboardStatus =
    document.getElementById("dashboardStatus");

const noResults =
    document.getElementById("noResults");

const appointmentForm =
    document.getElementById("appointmentForm");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const dateInput =
    document.getElementById("date");

const departmentInput =
    document.getElementById("department");

const nameError =
    document.getElementById("nameError");

const emailError =
    document.getElementById("emailError");

const dateError =
    document.getElementById("dateError");

const departmentError =
    document.getElementById("departmentError");

const formMessage =
    document.getElementById("formMessage");


/* =====================================================
   4. DISPLAY STATIC DOCTORS
   ===================================================== */

function displayDoctors(list) {

    if (!doctorList) {
        return;
    }

    doctorList.innerHTML = "";

    if (!Array.isArray(list) || list.length === 0) {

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
            `${list.length} doctor${list.length === 1 ? "" : "s"} found`;
    }

    list.forEach(function (doctor) {

        const card =
            document.createElement("article");

        card.className =
            "dynamic-doctor-card";

        card.innerHTML = `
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

        doctorList.appendChild(card);
    });
}


/* =====================================================
   5. FILTER STATIC DOCTORS
   ===================================================== */

function filterDoctors() {

    const searchText =
        doctorSearch
            ? doctorSearch.value.trim().toLowerCase()
            : "";

    const selectedSpecialty =
        specialtyFilter
            ? specialtyFilter.value
            : "all";

    const selectedAvailability =
        availabilityFilter
            ? availabilityFilter.value
            : "all";

    const filteredDoctors =
        doctors.filter(function (doctor) {

            const name =
                String(doctor.name || "").toLowerCase();

            const specialty =
                String(doctor.specialty || "").toLowerCase();

            const matchesSearch =
                name.includes(searchText) ||
                specialty.includes(searchText);

            const matchesSpecialty =
                selectedSpecialty === "all" ||
                doctor.specialty === selectedSpecialty;

            let matchesAvailability = true;

            if (selectedAvailability === "available") {
                matchesAvailability =
                    doctor.available === true;
            }

            if (selectedAvailability === "unavailable") {
                matchesAvailability =
                    doctor.available === false;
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
   6. SEARCH & FILTER EVENTS
   ===================================================== */

if (doctorSearch) {
    doctorSearch.addEventListener(
        "input",
        filterDoctors
    );
}

if (specialtyFilter) {
    specialtyFilter.addEventListener(
        "change",
        filterDoctors
    );
}

if (availabilityFilter) {
    availabilityFilter.addEventListener(
        "change",
        filterDoctors
    );
}


/* =====================================================
   7. FORM VALIDATION HELPERS
   ===================================================== */

function showError(
    input,
    errorElement,
    message
) {

    if (input) {
        input.classList.add("input-error");
        input.classList.remove("input-success");
    }

    if (errorElement) {
        errorElement.textContent = message;
    }
}


function showSuccess(
    input,
    errorElement
) {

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
   8. EMAIL VALIDATION
   ===================================================== */

function isValidEmail(email) {

    if (!email) {
        return false;
    }

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}


/* =====================================================
   9. DATE VALIDATION
   ===================================================== */

function isValidAppointmentDate(value) {

    if (!value) {
        return false;
    }

    const selectedDate =
        new Date(value + "T00:00:00");

    if (Number.isNaN(selectedDate.getTime())) {
        return false;
    }

    const today =
        new Date();

    today.setHours(0, 0, 0, 0);

    return selectedDate >= today;
}


/* =====================================================
   10. SET MINIMUM DATE
   ===================================================== */

function setMinimumDate() {

    if (!dateInput) {
        return;
    }

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        String(today.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(today.getDate())
            .padStart(2, "0");

    dateInput.min =
        `${year}-${month}-${day}`;
}

setMinimumDate();


/* =====================================================
   11. APPOINTMENT FORM
   ===================================================== */

if (appointmentForm) {

    appointmentForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            clearFormStyles();

            if (formMessage) {
                formMessage.className =
                    "form-message";

                formMessage.textContent =
                    "";
            }

            const name =
                nameInput
                    ? nameInput.value.trim()
                    : "";

            const email =
                emailInput
                    ? emailInput.value.trim()
                    : "";

            const date =
                dateInput
                    ? dateInput.value
                    : "";

            const department =
                departmentInput
                    ? departmentInput.value
                    : "";

            let valid = true;


            /* NAME */

            if (name.length === 0) {

                showError(
                    nameInput,
                    nameError,
                    "Please enter your name."
                );

                valid = false;

            } else if (name.length < 3) {

                showError(
                    nameInput,
                    nameError,
                    "Name must contain at least 3 characters."
                );

                valid = false;

            } else {

                showSuccess(
                    nameInput,
                    nameError
                );
            }


            /* EMAIL */

            if (email.length === 0) {

                showError(
                    emailInput,
                    emailError,
                    "Please enter your email address."
                );

                valid = false;

            } else if (!isValidEmail(email)) {

                showError(
                    emailInput,
                    emailError,
                    "Please enter a valid email address."
                );

                valid = false;

            } else {

                showSuccess(
                    emailInput,
                    emailError
                );
            }


            /* DATE */

            if (date.length === 0) {

                showError(
                    dateInput,
                    dateError,
                    "Please select an appointment date."
                );

                valid = false;

            } else if (!isValidAppointmentDate(date)) {

                showError(
                    dateInput,
                    dateError,
                    "Please select today or a future date."
                );

                valid = false;

            } else {

                showSuccess(
                    dateInput,
                    dateError
                );
            }


            /* DEPARTMENT */

            if (department.length === 0) {

                showError(
                    departmentInput,
                    departmentError,
                    "Please select a department."
                );

                valid = false;

            } else {

                showSuccess(
                    departmentInput,
                    departmentError
                );
            }


            /* VALIDATION FAILED */

            if (!valid) {

                if (formMessage) {

                    formMessage.className =
                        "form-message error";

                    formMessage.textContent =
                        "Please correct the errors and try again.";
                }

                return;
            }


            /* SUCCESS */

            if (formMessage) {

                formMessage.className =
                    "form-message success";

                formMessage.textContent =
                    `Appointment request submitted successfully for ${name}.`;
            }

            appointmentForm.reset();

            clearFormStyles();

            if (formMessage) {

                formMessage.className =
                    "form-message success";

                formMessage.textContent =
                    `Appointment request submitted successfully for ${name}.`;
            }

            setMinimumDate();
        }
    );
}


/* =====================================================
   12. REAL-TIME VALIDATION
   ===================================================== */

if (nameInput) {

    nameInput.addEventListener(
        "input",
        function () {

            const value =
                nameInput.value.trim();

            if (value.length >= 3) {

                showSuccess(
                    nameInput,
                    nameError
                );

            } else {

                nameInput.classList.remove(
                    "input-success"
                );
            }
        }
    );
}


if (emailInput) {

    emailInput.addEventListener(
        "input",
        function () {

            const value =
                emailInput.value.trim();

            if (isValidEmail(value)) {

                showSuccess(
                    emailInput,
                    emailError
                );

            } else {

                emailInput.classList.remove(
                    "input-success"
                );
            }
        }
    );
}


if (dateInput) {

    dateInput.addEventListener(
        "change",
        function () {

            if (
                isValidAppointmentDate(
                    dateInput.value
                )
            ) {

                showSuccess(
                    dateInput,
                    dateError
                );

            } else {

                dateInput.classList.remove(
                    "input-success"
                );
            }
        }
    );
}


if (departmentInput) {

    departmentInput.addEventListener(
        "change",
        function () {

            if (
                departmentInput.value !== ""
            ) {

                showSuccess(
                    departmentInput,
                    departmentError
                );

            } else {

                departmentInput.classList.remove(
                    "input-success"
                );
            }
        }
    );
}


/* =====================================================
   13. DAY 10 - PUBLIC API
   ===================================================== */

const API_URL =
    "https://jsonplaceholder.typicode.com/users";


/* =====================================================
   14. API DOM ELEMENTS
   ===================================================== */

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
   15. API LOADING STATE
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


/* =====================================================
   16. API ERROR STATE
   ===================================================== */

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

    if (apiDoctorList) {
        apiDoctorList.innerHTML = "";
    }

    if (apiStatus) {
        apiStatus.textContent =
            "Unable to load doctor data.";
    }

    if (apiErrorMessage) {
        apiErrorMessage.textContent =
            message;
    }
}


/* =====================================================
   17. API EMPTY STATE
   ===================================================== */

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

    if (apiDoctorList) {
        apiDoctorList.innerHTML = "";
    }

    if (apiStatus) {
        apiStatus.textContent =
            "The API returned no doctor records.";
    }
}


/* =====================================================
   18. CONVERT API USER
   ===================================================== */

function convertUserToDoctor(
    user,
    index
) {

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

    const name =
        user &&
        typeof user.name === "string"
            ? user.name
            : `Hospital Doctor ${index + 1}`;

    const email =
        user &&
        typeof user.email === "string"
            ? user.email
            : "Email not available";

    const city =
        user &&
        user.address &&
        typeof user.address.city === "string"
            ? user.address.city
            : "City not available";

    return {

        name:
            `Dr. ${name}`,

        specialty:
            specialties[
                index % specialties.length
            ],

        experience:
            `${5 + index} years experience`,

        fee:
            `₹${500 + index * 50} Consultation`,

        available:
            index % 3 !== 0,

        avatar:
            avatars[
                index % avatars.length
            ],

        email:
            email,

        city:
            city
    };
}


/* =====================================================
   19. DISPLAY API DOCTORS
   ===================================================== */

function displayApiDoctors(list) {

    if (!apiDoctorList) {
        return;
    }

    apiDoctorList.innerHTML = "";

    if (
        !Array.isArray(list) ||
        list.length === 0
    ) {
        showApiEmpty();
        return;
    }

    list.forEach(function (doctor) {

        const card =
            document.createElement("article");

        card.className =
            "dynamic-doctor-card";

        card.innerHTML = `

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

        apiDoctorList.appendChild(card);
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
            `${list.length} doctor records loaded successfully from the API.`;
    }
}


/* =====================================================
   20. FETCH WITH TIMEOUT
   ===================================================== */

async function fetchWithTimeout(
    url,
    timeout
) {

    const controller =
        new AbortController();

    const timeoutId =
        setTimeout(
            function () {
                controller.abort();
            },
            timeout
        );

    try {

        const response =
            await fetch(
                url,
                {
                    signal:
                        controller.signal
                }
            );

        return response;

    } finally {

        clearTimeout(timeoutId);
    }
}


/* =====================================================
   21. FETCH API DATA
   ===================================================== */

async function fetchDoctorsFromApi() {

    showApiLoading();

    try {

        const response =
            await fetchWithTimeout(
                API_URL,
                API_TIMEOUT
            );

        if (!response.ok) {

            throw new Error(
                `HTTP Error ${response.status}`
            );
        }

        const data =
            await response.json();

        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid API response format."
            );
        }

        if (data.length === 0) {

            showApiEmpty();
            return;
        }

        const validUsers =
            data.filter(function (user) {

                return (
                    user !== null &&
                    typeof user === "object"
                );
            });

        if (validUsers.length === 0) {

            showApiEmpty();
            return;
        }

        const apiDoctors =
            validUsers.map(
                function (user, index) {

                    return convertUserToDoctor(
                        user,
                        index
                    );
                }
            );

        displayApiDoctors(
            apiDoctors
        );

    } catch (error) {

        console.error(
            `${APP_NAME} API Error:`,
            error
        );

        if (error.name === "AbortError") {

            showApiError(
                "The API request timed out. Please try again."
            );

            return;
        }

        showApiError(
            "Could not retrieve doctor information. Please check your internet connection and try again."
        );
    }
}


/* =====================================================
   22. RETRY BUTTON
   ===================================================== */

if (retryApiButton) {

    retryApiButton.addEventListener(
        "click",
        fetchDoctorsFromApi
    );
}


/* =====================================================
   23. INITIAL PAGE LOAD
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        filterDoctors();

        fetchDoctorsFromApi();

    }
);


/* =====================================================
   24. ENVIRONMENT INFORMATION
   ===================================================== */

console.log(
    `${APP_NAME} loaded successfully.`
);

console.log(
    `Environment: ${APP_ENV}`
);

console.log(
    `API Timeout: ${API_TIMEOUT}ms`
);