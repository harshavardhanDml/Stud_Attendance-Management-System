
const students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

const attendance = JSON.parse(
    localStorage.getItem("attendance") || "[]"
).filter(record =>
    record.status === "Present" ||
    record.status === "Absent"
);

const minimumAttendance = 75;

let currentReport = [];


// Calculate attendance for each student

function calculateReport() {

    return students.map(student => {

        const records = attendance.filter(record =>
            record.usn === student.usn
        );

        const total = records.length;

        const present = records.filter(record =>
            record.status === "Present"
        ).length;

        const absent = records.filter(record =>
            record.status === "Absent"
        ).length;

        const percentage = total > 0
            ? (present / total) * 100
            : null;

        let status;

        if (total === 0) {
            status = "No Records";
        } else if (percentage >= minimumAttendance) {
            status = "Good";
        } else {
            status = "Low Attendance";
        }

        return {
            ...student,
            total,
            present,
            absent,
            percentage,
            status
        };

    });
}


// Search and filter students

function getFilteredReport() {

    const search = document.getElementById("search")
                           .value.toLowerCase().trim();

    const semester = document.getElementById(
        "semesterFilter"
    ).value;

    const status = document.getElementById(
        "statusFilter"
    ).value;

    return calculateReport().filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(search) ||
            student.usn.toLowerCase().includes(search);

        const matchesSemester =
            semester === "all" ||
            Number(student.semester) === Number(semester);

        const matchesStatus =
            status === "all" ||
            (status === "good" && student.status === "Good") ||
            (status === "low" && student.status === "Low Attendance") ||
            (status === "none" && student.status === "No Records");

        return matchesSearch &&
               matchesSemester &&
               matchesStatus;

    });
}


// Update dashboard statistics

function updateStatistics(report) {

    const totalPresent = report.reduce(
        (sum, student) => sum + student.present, 0
    );

    const totalAbsent = report.reduce(
        (sum, student) => sum + student.absent, 0
    );

    const totalRecords = totalPresent + totalAbsent;

    const average = totalRecords > 0
        ? (totalPresent / totalRecords) * 100
        : null;

    const good = report.filter(student =>
        student.status === "Good"
    ).length;

    const low = report.filter(student =>
        student.status === "Low Attendance"
    ).length;

    document.getElementById("totalStudents").textContent =
        report.length;

    document.getElementById("averageAttendance").textContent =
        average === null ? "N/A" : average.toFixed(1) + "%";

    document.getElementById("goodAttendance").textContent =
        good;

    document.getElementById("lowAttendance").textContent =
        low;

    updateDonutChart(totalPresent, totalAbsent);
}


// Generate the circular attendance chart

function updateDonutChart(present, absent) {

    const total = present + absent;

    const percentage = total > 0
        ? (present / total) * 100
        : 0;

    const donut = document.getElementById("donut");

    if (total === 0) {

        donut.style.background = "#e2e8f0";

    } else {

        donut.style.background =
            `conic-gradient(
                #16a34a 0% ${percentage}%,
                #ef4444 ${percentage}% 100%
            )`;
    }

    document.getElementById("donutPercentage").textContent =
        total > 0 ? percentage.toFixed(1) + "%" : "N/A";

    document.getElementById("totalPresent").textContent =
        present;

    document.getElementById("totalAbsent").textContent =
        absent;
}


// Generate daily attendance bar chart

function updateBarChart(report) {

    const chart = document.getElementById("barChart");

    const details = document.getElementById("chartDetails");

    chart.innerHTML = "";

    details.textContent = "Select a bar to view details.";

    const studentUSNs = new Set(
        report.map(student => student.usn)
    );

    const records = attendance.filter(record =>
        studentUSNs.has(record.usn)
    );

    const dates = [...new Set(
        records.map(record => record.date)
    )].sort().slice(-7);

    if (dates.length === 0) {

        chart.textContent = "No attendance records available.";

        details.textContent = "";

        return;
    }

    dates.forEach(date => {

        const dailyRecords = records.filter(record =>
            record.date === date
        );

        const present = dailyRecords.filter(record =>
            record.status === "Present"
        ).length;

        const absent = dailyRecords.filter(record =>
            record.status === "Absent"
        ).length;

        const percentage =
            (present / dailyRecords.length) * 100;

        const item = document.createElement("div");

        item.className = "chart-item";

        const value = document.createElement("span");

        value.className = "bar-value";

        value.textContent = percentage.toFixed(0) + "%";

        const track = document.createElement("div");

        track.className = "bar-track";

        const bar = document.createElement("button");

        bar.className = "chart-bar";

        bar.style.height = Math.max(percentage, 2) + "%";

        bar.title =
            `${date}: ${present} Present, ${absent} Absent`;

        bar.setAttribute("aria-label", bar.title);

        bar.onclick = function() {

            details.textContent =
                `${date} — Present: ${present}, ` +
                `Absent: ${absent}, ` +
                `Attendance: ${percentage.toFixed(1)}%`;
        };

        const label = document.createElement("span");

        label.className = "bar-label";

        label.textContent = date.slice(5);

        track.appendChild(bar);

        item.appendChild(value);
        item.appendChild(track);
        item.appendChild(label);

        chart.appendChild(item);

    });
}


// Display students with attendance below 75%

function displayShortages(report) {

    const list = document.getElementById("shortageList");

    list.innerHTML = "";

    const shortages = report.filter(student =>
        student.status === "Low Attendance"
    ).sort((a, b) => a.percentage - b.percentage);

    if (shortages.length === 0) {

        const message = document.createElement("p");

        message.className = "muted";

        message.textContent =
            "No attendance shortages in the selected records.";

        list.appendChild(message);

        return;
    }

    shortages.forEach(student => {

        const item = document.createElement("div");

        item.className = "shortage-item";

        const name = document.createElement("strong");

        name.textContent =
            student.name + " — " + student.usn;

        const percentage = document.createElement("span");

        percentage.className = "absent-text";

        percentage.textContent =
            student.percentage.toFixed(1) + "%";

        const track = document.createElement("div");

        track.className = "percentage-track";

        const fill = document.createElement("div");

        fill.className = "percentage-fill low-fill";

        fill.style.width = student.percentage + "%";

        track.appendChild(fill);

        item.appendChild(name);
        item.appendChild(percentage);
        item.appendChild(track);

        list.appendChild(item);

    });
}


// Generate detailed report table

function displayTable(report) {

    const table = document.getElementById("reportList");

    table.innerHTML = "";

    report.forEach(student => {

        const row = table.insertRow();

        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.usn;
        row.insertCell().textContent = student.semester;
        row.insertCell().textContent = student.total;
        row.insertCell().textContent = student.present;
        row.insertCell().textContent = student.absent;

        const percentageCell = row.insertCell();

        if (student.percentage === null) {

            percentageCell.textContent = "N/A";

        } else {

            const value = document.createElement("span");

            value.textContent =
                student.percentage.toFixed(1) + "%";

            const track = document.createElement("div");

            track.className = "percentage-track";

            const fill = document.createElement("div");

            fill.className = student.percentage >= 75
                ? "percentage-fill good-fill"
                : "percentage-fill low-fill";

            fill.style.width = student.percentage + "%";

            track.appendChild(fill);

            percentageCell.appendChild(value);
            percentageCell.appendChild(track);
        }

        const statusCell = row.insertCell();

        const badge = document.createElement("span");

        badge.textContent = student.status;

        badge.className =
            student.status === "Good" ? "badge good" :
            student.status === "Low Attendance" ? "badge low" :
            "badge neutral";

        statusCell.appendChild(badge);

    });

    if (report.length === 0) {

        const cell = table.insertRow().insertCell();

        cell.colSpan = 8;

        cell.textContent = "No matching students found.";
    }
}


// Safely format values for CSV files

function csvCell(value) {

    let text = String(value ?? "");

    if (/^\s*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)) {

        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}


// Download attendance report as CSV

function exportCSV() {

    if (currentReport.length === 0) {

        alert("No student records to export.");

        return;
    }

    const headers = [
        "Name",
        "USN",
        "Semester",
        "Total Days",
        "Present",
        "Absent",
        "Attendance Percentage",
        "Status"
    ];

    const rows = currentReport.map(student => [

        student.name,
        student.usn,
        student.semester,
        student.total,
        student.present,
        student.absent,

        student.percentage === null
            ? "N/A"
            : student.percentage.toFixed(2) + "%",

        student.status

    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(csvCell).join(","))
        .join("\r\n");

    const file = new Blob(
        ["\uFEFF", csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Attendify_Attendance_Report.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


// Refresh the complete report

function renderReport() {

    currentReport = getFilteredReport();

    updateStatistics(currentReport);

    updateBarChart(currentReport);

    displayShortages(currentReport);

    displayTable(currentReport);
}


// Interactive filters

document.getElementById("search")
    .addEventListener("input", renderReport);

document.getElementById("semesterFilter")
    .addEventListener("change", renderReport);

document.getElementById("statusFilter")
    .addEventListener("change", renderReport);


// Initial page loading

renderReport();
