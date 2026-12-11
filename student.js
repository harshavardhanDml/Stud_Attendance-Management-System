let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let editingUSN = null;

const form = document.getElementById("studentForm");

function openForm() {

    editingUSN = null;

    form.reset();

    document.getElementById("usn").readOnly = false;

    document.getElementById("semester").value = "3";

    document.getElementById("formTitle").textContent =
        "Register Student";

    document.getElementById("formBox").hidden = false;

    document.getElementById("name").focus();
}

function closeForm() {

    document.getElementById("formBox").hidden = true;

    editingUSN = null;

    form.reset();
}

function notify(message) {

    document.getElementById("message").textContent = message;
}

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const usn = document.getElementById("usn")
                        .value.trim().toUpperCase();

    const semester = Number(
        document.getElementById("semester").value
    );

    if (!name || !usn) {
        alert("Please enter valid student details.");
        return;
    }

    if (editingUSN !== null) {

        const student = students.find(
            student => student.usn === editingUSN
        );

        if (!student) {
            closeForm();
            return;
        }

        student.name = name;
        student.semester = semester;

        notify("Student updated successfully!");

    } else {

        const exists = students.some(
            student => student.usn === usn
        );

        if (exists) {
            alert("This USN already exists!");
            return;
        }

        students.push({
            name: name,
            usn: usn,
            semester: semester
        });

        notify("Student added successfully!");
    }

    saveStudents();

    closeForm();
});

function displayStudents() {

    const search = document.getElementById("search")
                           .value.toLowerCase().trim();

    const filter = document.getElementById("filter").value;

    const table = document.getElementById("studentList");

    const filtered = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(search) ||
            student.usn.toLowerCase().includes(search);

        const matchesSemester =
            filter === "all" ||
            student.semester === Number(filter);

        return matchesSearch && matchesSemester;

    });

    table.innerHTML = "";

    filtered.forEach(student => {

        const row = table.insertRow();

        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.usn;
        row.insertCell().textContent = student.semester;

        const actions = row.insertCell();

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.onclick = function() {
            editStudent(student.usn);
        };

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteStudent(student.usn);
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

    });

    if (filtered.length === 0) {

        const cell = table.insertRow().insertCell();

        cell.colSpan = 4;

        cell.textContent = "No matching students found.";
    }

    document.getElementById("totalStudents").textContent =
        students.length;

    const semesters = new Set(
        students.map(student => student.semester)
    );

    document.getElementById("totalSemesters").textContent =
        semesters.size;

    document.getElementById("matchingStudents").textContent =
        filtered.length;
}

function editStudent(usn) {

    const student = students.find(
        student => student.usn === usn
    );

    if (!student) return;

    openForm();

    editingUSN = usn;

    document.getElementById("name").value = student.name;
    document.getElementById("usn").value = student.usn;
    document.getElementById("semester").value = student.semester;

    document.getElementById("usn").readOnly = true;

    document.getElementById("formTitle").textContent =
        "Edit Student";
}

function deleteStudent(usn) {

    const confirmed = confirm(
        "Delete this student and their attendance records?"
    );

    if (!confirmed) return;

    students = students.filter(
        student => student.usn !== usn
    );

    let attendance = JSON.parse(
        localStorage.getItem("attendance") || "[]"
    );

    attendance = attendance.filter(
        record => record.usn !== usn
    );

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    if (editingUSN === usn) {
        closeForm();
    }

    saveStudents();

    notify("Student deleted successfully!");
}

document.getElementById("search")
    .addEventListener("input", displayStudents);

document.getElementById("filter")
    .addEventListener("change", displayStudents);

displayStudents();