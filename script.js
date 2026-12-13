/* =====================================================
   CAREPLUS HOSPITAL
   DAY 9 - TASK 2
   DAY 10 - TASK 1
   DAY 11 - TASK 1 & TASK 2
   DAY 12 - TASK 1
   STATE PERSISTENCE WITH LOCAL STORAGE
   ===================================================== */


/* =====================================================
   1. VITE ENVIRONMENT CONFIGURATION
   ===================================================== */

const APP_NAME =
    import.meta.env.VITE_APP_NAME ||
    "Hospital Appointment Booking";

const APP_ENV =
    import.meta.env.VITE_APP_ENV ||
    "development";

const API_TIMEOUT =
    Number(import.meta.env.VITE_API_TIMEOUT) ||
    10000;


/* =====================================================
   2. STORAGE CONFIGURATION
   ===================================================== */

const STORAGE_KEYS = {
    filters: "careplus_filters",
    appointment: "careplus_appointment",
    bookmarks: "careplus_bookmarks"
};


/* =====================================================
   3. SAFE LOCAL STORAGE HELPERS
   ===================================================== */

function readStorage(key, fallback) {

    try {

        const stored =
            localStorage.getItem(key);

        if (!stored) {
            return fallback;
        }

        return JSON.parse(stored);

    } catch (error) {

        console.warn(
            `Unable to read localStorage key "${key}":`,
            error
        );

        return fallback;
    }
}


function writeStorage(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {

        console.warn(
            `Unable to save localStorage key "${key}":`,
            error
        );

        return false;
    }
}


function removeStorage(key) {

    try {

        localStorage.removeItem(key);

    } catch (error) {

        console.warn(
            `Unable to remove localStorage key "${key}":`,
            error
        );
    }
}


/* =====================================================
   4. STATIC DOCTOR DATA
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
   5. DOM ELEMENTS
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

const clearStorageButton =
    document.getElementById("clearStorageButton");

const storageStatus =
    document.getElementById("storageStatus");


/* =====================================================
   6. APPOINTMENT DOM ELEMENTS
   ===================================================== */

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
   7. BOOKMARK STATE
   ===================================================== */

let bookmarkedDoctors =
    readStorage(
        STORAGE_KEYS.bookmarks,
        []
    );

if (!Array.isArray(bookmarkedDoctors)) {
    bookmarkedDoctors = [];
}


/* =====================================================
   8. BOOKMARK HELPERS
   ===================================================== */

function getDoctorKey(doctor) {

    return [
        String(doctor.name || ""),
        String(doctor.specialty || "")
    ]
        .join("|")
        .toLowerCase();
}


function isBookmarked(doctor) {

    return bookmarkedDoctors.includes(
        getDoctorKey(doctor)
    );
}


function toggleBookmark(doctor) {

    const key =
        getDoctorKey(doctor);

    if (isBookmarked(doctor)) {

        bookmarkedDoctors =
            bookmarkedDoctors.filter(
                function (item) {
                    return item !== key;
                }
            );

    } else {

        bookmarkedDoctors.push(key);
    }

    writeStorage(
        STORAGE_KEYS.bookmarks,
        bookmarkedDoctors
    );

    filterDoctors();
}


/* =====================================================
   9. SAFE HTML
   ===================================================== */

function escapeHtml(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


/* =====================================================
   10. DISPLAY STATIC DOCTORS
   ===================================================== */

function displayDoctors(list) {

    if (!doctorList) {
        return;
    }

    doctorList.innerHTML = "";

    if (
        !Array.isArray(list) ||
        list.length === 0
    ) {

        if (noResults) {
            noResults.hidden = false;
        }

        if (dashboardStatus) {
            dashboardStatus.textContent =
                "No doctors found matching your search.";
        }

        return;
    }


    if (noResults) {
        noResults.hidden = true;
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


        const top =
            document.createElement("div");

        top.className =
            "dynamic-doctor-top";

        top.innerHTML = `
            <div class="dynamic-doctor-avatar">
                ${escapeHtml(doctor.avatar)}
            </div>

            <div>
                <h3 class="dynamic-doctor-name">
                    ${escapeHtml(doctor.name)}
                </h3>

                <p class="dynamic-doctor-specialty">
                    ${escapeHtml(doctor.specialty)}
                </p>
            </div>
        `;


        const details =
            document.createElement("div");

        details.className =
            "dynamic-doctor-details";

        details.innerHTML = `
            <span>
                🎓 ${escapeHtml(doctor.experience)}
            </span>

            <span>
                💳 ${escapeHtml(doctor.fee)}
            </span>
        `;


        const availability =
            document.createElement("div");

        availability.className =
            `doctor-availability ${
                doctor.available
                    ? "available"
                    : "unavailable"
            }`;

        availability.innerHTML = `
            <span class="availability-indicator"></span>
            ${
                doctor.available
                    ? "Available for Appointment"
                    : "Currently Unavailable"
            }
        `;


        const bookmarkButton =
            document.createElement("button");

        bookmarkButton.type =
            "button";

        bookmarkButton.className =
            "bookmark-button";

        const saved =
            isBookmarked(doctor);

        bookmarkButton.textContent =
            saved
                ? "★ Saved"
                : "☆ Bookmark";

        bookmarkButton.setAttribute(
            "aria-label",
            saved
                ? `Remove ${doctor.name} bookmark`
                : `Bookmark ${doctor.name}`
        );

        bookmarkButton.setAttribute(
            "aria-pressed",
            String(saved)
        );

        bookmarkButton.addEventListener(
            "click",
            function () {
                toggleBookmark(doctor);
            }
        );


        card.appendChild(top);
        card.appendChild(details);
        card.appendChild(availability);
        card.appendChild(bookmarkButton);

        doctorList.appendChild(card);
    });
}


/* =====================================================
   11. FILTER STATE
   ===================================================== */

function saveFilterState() {

    const state = {

        search:
            doctorSearch
                ? doctorSearch.value.trim()
                : "",

        specialty:
            specialtyFilter
                ? specialtyFilter.value
                : "all",

        availability:
            availabilityFilter
                ? availabilityFilter.value
                : "all"

    };

    writeStorage(
        STORAGE_KEYS.filters,
        state
    );
}


function restoreFilterState() {

    const saved =
        readStorage(
            STORAGE_KEYS.filters,
            null
        );

    if (
        !saved ||
        typeof saved !== "object"
    ) {
        return;
    }


    if (doctorSearch) {

        doctorSearch.value =
            typeof saved.search === "string"
                ? saved.search
                : "";
    }


    if (specialtyFilter) {

        const valid =
            Array.from(
                specialtyFilter.options
            ).some(
                function (option) {
                    return option.value === saved.specialty;
                }
            );

        specialtyFilter.value =
            valid
                ? saved.specialty
                : "all";
    }


    if (availabilityFilter) {

        const valid =
            Array.from(
                availabilityFilter.options
            ).some(
                function (option) {
                    return option.value === saved.availability;
                }
            );

        availabilityFilter.value =
            valid
                ? saved.availability
                : "all";
    }
}


/* =====================================================
   12. FILTER DOCTORS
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
                doctor.name.toLowerCase();

            const specialty =
                doctor.specialty.toLowerCase();


            const matchesSearch =
                name.includes(searchText) ||
                specialty.includes(searchText);


            const matchesSpecialty =
                selectedSpecialty === "all" ||
                doctor.specialty === selectedSpecialty;


            const matchesAvailability =
                selectedAvailability === "all" ||
                (
                    selectedAvailability === "available" &&
                    doctor.available === true
                ) ||
                (
                    selectedAvailability === "unavailable" &&
                    doctor.available === false
                );


            return (
                matchesSearch &&
                matchesSpecialty &&
                matchesAvailability
            );
        });


    saveFilterState();

    displayDoctors(
        filteredDoctors
    );
}


/* =====================================================
   13. SEARCH & FILTER EVENTS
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
   14. FORM VALIDATION
   ===================================================== */

function showError(
    input,
    errorElement,
    message
) {

    if (input) {

        input.classList.add(
            "input-error"
        );

        input.classList.remove(
            "input-success"
        );
    }

    if (errorElement) {
        errorElement.textContent =
            message;
    }
}


function showSuccess(
    input,
    errorElement
) {

    if (input) {

        input.classList.remove(
            "input-error"
        );

        input.classList.add(
            "input-success"
        );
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

            input.classList.remove(
                "input-error"
            );

            input.classList.remove(
                "input-success"
            );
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
   15. EMAIL VALIDATION
   ===================================================== */

function isValidEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}


/* =====================================================
   16. DATE VALIDATION
   ===================================================== */

function isValidAppointmentDate(value) {

    if (!value) {
        return false;
    }


    const selectedDate =
        new Date(
            `${value}T00:00:00`
        );


    if (
        Number.isNaN(
            selectedDate.getTime()
        )
    ) {
        return false;
    }


    const today =
        new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );


    return selectedDate >= today;
}


/* =====================================================
   17. MINIMUM DATE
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
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    dateInput.min =
        `${year}-${month}-${day}`;
}


/* =====================================================
   18. APPOINTMENT STORAGE
   ===================================================== */

function saveAppointmentState() {

    const state = {

        name:
            nameInput
                ? nameInput.value
                : "",

        email:
            emailInput
                ? emailInput.value
                : "",

        date:
            dateInput
                ? dateInput.value
                : "",

        department:
            departmentInput
                ? departmentInput.value
                : ""

    };


    writeStorage(
        STORAGE_KEYS.appointment,
        state
    );
}


function restoreAppointmentState() {

    const saved =
        readStorage(
            STORAGE_KEYS.appointment,
            null
        );


    if (
        !saved ||
        typeof saved !== "object"
    ) {
        return;
    }


    if (nameInput) {

        nameInput.value =
            typeof saved.name === "string"
                ? saved.name
                : "";
    }


    if (emailInput) {

        emailInput.value =
            typeof saved.email === "string"
                ? saved.email
                : "";
    }


    if (dateInput) {

        dateInput.value =
            typeof saved.date === "string"
                ? saved.date
                : "";
    }


    if (departmentInput) {

        departmentInput.value =
            typeof saved.department === "string"
                ? saved.department
                : "";
    }
}


/* =====================================================
   19. APPOINTMENT FORM EVENTS
   ===================================================== */

if (appointmentForm) {

    appointmentForm.addEventListener(
        "input",
        saveAppointmentState
    );


    appointmentForm.addEventListener(
        "change",
        saveAppointmentState
    );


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

            if (!name) {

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

            if (!email) {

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

            if (!date) {

                showError(
                    dateInput,
                    dateError,
                    "Please select an appointment date."
                );

                valid = false;

            } else if (
                !isValidAppointmentDate(date)
            ) {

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

            if (!department) {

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


            /* INVALID */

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


            removeStorage(
                STORAGE_KEYS.appointment
            );


            appointmentForm.reset();

            clearFormStyles();

            setMinimumDate();


            if (formMessage) {

                formMessage.className =
                    "form-message success";

                formMessage.textContent =
                    `Appointment request submitted successfully for ${name}.`;
            }
        }
    );
}


/* =====================================================
   20. REAL-TIME VALIDATION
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
   21. CLEAR SAVED STATE
   ===================================================== */

if (clearStorageButton) {

    clearStorageButton.addEventListener(
        "click",
        function () {

            removeStorage(
                STORAGE_KEYS.filters
            );

            removeStorage(
                STORAGE_KEYS.appointment
            );

            removeStorage(
                STORAGE_KEYS.bookmarks
            );


            bookmarkedDoctors = [];


            if (doctorSearch) {
                doctorSearch.value = "";
            }


            if (specialtyFilter) {
                specialtyFilter.value = "all";
            }


            if (availabilityFilter) {
                availabilityFilter.value = "all";
            }


            if (appointmentForm) {
                appointmentForm.reset();
            }


            clearFormStyles();


            if (formMessage) {

                formMessage.className =
                    "form-message";

                formMessage.textContent =
                    "";
            }


            /*
             * Display cleared state without
             * immediately saving default filters.
             */

            displayDoctors(doctors);


            if (storageStatus) {

                storageStatus.textContent =
                    "Saved filters, bookmarks and form inputs cleared.";
            }


            setTimeout(
                function () {

                    if (storageStatus) {
                        storageStatus.textContent = "";
                    }

                },
                3000
            );
        }
    );
}


/* =====================================================
   22. PUBLIC API
   ===================================================== */

const API_URL =
    "https://jsonplaceholder.typicode.com/users";


/* =====================================================
   23. API DOM ELEMENTS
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
   24. API LOADING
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
   25. API ERROR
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
   26. API EMPTY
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
   27. CONVERT API USER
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
   28. DISPLAY API DOCTORS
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


        const top =
            document.createElement("div");

        top.className =
            "dynamic-doctor-top";


        top.innerHTML = `
            <div class="dynamic-doctor-avatar">
                ${escapeHtml(doctor.avatar)}
            </div>

            <div>
                <h3 class="dynamic-doctor-name">
                    ${escapeHtml(doctor.name)}
                </h3>

                <p class="dynamic-doctor-specialty">
                    ${escapeHtml(doctor.specialty)}
                </p>
            </div>
        `;


        const details =
            document.createElement("div");

        details.className =
            "dynamic-doctor-details";


        details.innerHTML = `
            <span>
                🎓 ${escapeHtml(doctor.experience)}
            </span>

            <span>
                💳 ${escapeHtml(doctor.fee)}
            </span>

            <span>
                📧 ${escapeHtml(doctor.email)}
            </span>

            <span>
                📍 ${escapeHtml(doctor.city)}
            </span>
        `;


        const availability =
            document.createElement("div");

        availability.className =
            `doctor-availability ${
                doctor.available
                    ? "available"
                    : "unavailable"
            }`;


        availability.innerHTML = `
            <span class="availability-indicator"></span>
            ${
                doctor.available
                    ? "Available for Appointment"
                    : "Currently Unavailable"
            }
        `;


        const bookmarkButton =
            document.createElement("button");

        bookmarkButton.type =
            "button";

        bookmarkButton.className =
            "bookmark-button";


        const saved =
            isBookmarked(doctor);


        bookmarkButton.textContent =
            saved
                ? "★ Saved"
                : "☆ Bookmark";


        bookmarkButton.setAttribute(
            "aria-label",
            saved
                ? `Remove ${doctor.name} bookmark`
                : `Bookmark ${doctor.name}`
        );


        bookmarkButton.setAttribute(
            "aria-pressed",
            String(saved)
        );


        bookmarkButton.addEventListener(
            "click",
            function () {

                toggleBookmarkForApi(
                    doctor,
                    list
                );
            }
        );


        card.appendChild(top);
        card.appendChild(details);
        card.appendChild(availability);
        card.appendChild(bookmarkButton);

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
   29. API BOOKMARK
   ===================================================== */

function toggleBookmarkForApi(
    doctor,
    list
) {

    const key =
        getDoctorKey(doctor);


    if (
        bookmarkedDoctors.includes(key)
    ) {

        bookmarkedDoctors =
            bookmarkedDoctors.filter(
                function (item) {
                    return item !== key;
                }
            );

    } else {

        bookmarkedDoctors.push(key);
    }


    writeStorage(
        STORAGE_KEYS.bookmarks,
        bookmarkedDoctors
    );


    displayApiDoctors(list);
}


/* =====================================================
   30. FETCH WITH TIMEOUT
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
   31. FETCH API DATA
   ===================================================== */

async function fetchDoctorsFromApi() {

    showApiLoading();


    const startTime =
        performance.now();


    try {

        const response =
            await fetchWithTimeout(
                API_URL,
                API_TIMEOUT
            );


        const responseTime =
            Math.round(
                performance.now() -
                startTime
            );


        console.log(
            `API response time: ${responseTime}ms`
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
            data.filter(
                function (user) {

                    return (
                        user !== null &&
                        typeof user === "object"
                    );
                }
            );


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


        if (
            error &&
            error.name === "AbortError"
        ) {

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
   32. RETRY API
   ===================================================== */

if (retryApiButton) {

    retryApiButton.addEventListener(
        "click",
        fetchDoctorsFromApi
    );
}


/* =====================================================
   33. INITIAL PAGE LOAD
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        setMinimumDate();

        restoreFilterState();

        restoreAppointmentState();

        filterDoctors();

        fetchDoctorsFromApi();

    }
);


/* =====================================================
   34. ENVIRONMENT INFORMATION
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

console.log(
    "Day 12 State Persistence: Local Storage enabled."
);