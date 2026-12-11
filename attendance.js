
const students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let attendance = JSON.parse(
    localStorage.getItem("attendance") || "[]"
);

let marked = new Map();
let unsaved = false;

const dateInput = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const todayDate = `${year}-${month}-${day}`;

dateInput.value = todayDate;
dateInput.max = todayDate;

let selectedDate = todayDate;


// Load previously saved attendance

function loadAttendance() {

    marked.clear();

    attendance.forEach(record => {

        if (record.date === selectedDate) {
            marked.set(record.usn, record.status);
        }

    });

    unsaved = false;

    document.getElementById("message").textContent = "";

    displayStudents();
}


// Filter students using search and semester

function getFilteredStudents() {

    const search = document.getElementById("search")
                           .value.toLowerCase().trim();

    const filter = document.getElementById("filter").value;

    return students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(search) ||
            student.usn.toLowerCase().includes(search);

        const matchesSemester =
            filter === "all" ||
            Number(student.semester) === Number(filter);

        return matchesSearch && matchesSemester;
    });
}


// Display students in the attendance table

function displayStudents() {

    const table = document.getElementById("attendanceList");

    table.innerHTML = "";

    const filtered = getFilteredStudents();

    filtered.forEach(student => {

        const row = table.insertRow();

        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.usn;
        row.insertCell().textContent = student.semester;

        const actions = row.insertCell();

        const currentStatus = marked.get(student.usn);

        const presentBtn = document.createElement("button");

        presentBtn.textContent = "Present";

        presentBtn.className = currentStatus === "Present"
            ? "present-btn selected-present"
            : "present-btn";

        presentBtn.setAttribute(
            "aria-pressed",
            currentStatus === "Present"
        );

        presentBtn.onclick = function() {
            markStudent(student.usn, "Present");
        };

        const absentBtn = document.createElement("button");

        absentBtn.textContent = "Absent";

        absentBtn.className = currentStatus === "Absent"
            ? "absent-btn selected-absent"
            : "absent-btn";

        absentBtn.setAttribute(
            "aria-pressed",
            currentStatus === "Absent"
        );

        absentBtn.onclick = function() {
            markStudent(student.usn, "Absent");
        };

        actions.appendChild(presentBtn);
        actions.appendChild(absentBtn);

    });

    if (filtered.length === 0) {

        const cell = table.insertRow().insertCell();

        cell.colSpan = 4;

        cell.textContent = students.length === 0
            ? "No students registered. Add students first."
            : "No matching students found.";
    }

    updateStatistics();
}


// Mark individual student attendance

function markStudent(usn, status) {

    marked.set(usn, status);

    unsaved = true;

    document.getElementById("message").textContent =
        "Unsaved changes.";

    displayStudents();
}


// Mark all visible students

function markAll(status) {

    const filtered = getFilteredStudents();

    if (filtered.length === 0) {
        return;
    }

    filtered.forEach(student => {

        marked.set(student.usn, status);

    });

    unsaved = true;

    document.getElementById("message").textContent =
        "Unsaved changes.";

    displayStudents();
}


// Update live dashboard statistics

function updateStatistics() {

    const total = students.length;

    let present = 0;
    let absent = 0;

    students.forEach(student => {

        const status = marked.get(student.usn);

        if (status === "Present") {
            present++;
        }

        if (status === "Absent") {
            absent++;
        }

    });

    const completed = present + absent;

    const pending = total - completed;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("totalStudents").textContent =
        total;

    document.getElementById("presentCount").textContent =
        present;

    document.getElementById("absentCount").textContent =
        absent;

    document.getElementById("pendingCount").textContent =
        pending;

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressDetails").textContent =
        completed + " of " + total + " students marked";

    document.getElementById("saveBtn").disabled =
        total === 0;
}


// Reset unsaved changes

function resetAttendance() {

    if (unsaved && !confirm("Discard unsaved changes?")) {
        return;
    }

    loadAttendance();
}


// Save attendance in Local Storage

function saveAttendance() {

    if (!dateInput.value || !dateInput.checkValidity()) {

        alert("Please select a valid date.");

        return;
    }

    if (students.length === 0) {

        alert("Register students first.");

        return;
    }

    const pending = students.filter(student =>
        !marked.has(student.usn)
    );

    if (pending.length > 0) {

        alert(
            "Please mark attendance for all students. " +
            pending.length + " students remaining."
        );

        return;
    }

    // Reload existing records before saving

    attendance = JSON.parse(
        localStorage.getItem("attendance") || "[]"
    );

    // Replace records for the selected date

    const studentUSNs = new Set(
        students.map(student => student.usn)
    );

    attendance = attendance.filter(record =>
        record.date !== selectedDate ||
        !studentUSNs.has(record.usn)
    );

    students.forEach(student => {

        attendance.push({

            usn: student.usn,
            date: selectedDate,
            status: marked.get(student.usn)

        });

    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    unsaved = false;

    document.getElementById("message").textContent =
        "Attendance saved successfully!";

    updateStatistics();
}


// Change attendance date

dateInput.addEventListener("change", function() {

    if (!dateInput.value || !dateInput.checkValidity()) {

        dateInput.value = selectedDate;

        return;
    }

    if (unsaved && !confirm("Discard unsaved attendance changes?")) {

        dateInput.value = selectedDate;

        return;
    }

    selectedDate = dateInput.value;

    loadAttendance();
});


// Live search and semester filter

document.getElementById("search")
    .addEventListener("input", displayStudents);

document.getElementById("filter")
    .addEventListener("change", displayStudents);


// Warn before leaving with unsaved changes

window.addEventListener("beforeunload", function(event) {

    if (unsaved) {

        event.preventDefault();
        event.returnValue = "";

    }

});


// Initial page loading

loadAttendance();
