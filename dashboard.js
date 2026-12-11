
const students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

const studentUSNs = new Set(
    students.map(student => student.usn)
);

const attendance = JSON.parse(
    localStorage.getItem("attendance") || "[]"
).filter(record =>
    studentUSNs.has(record.usn) &&
    (record.status === "Present" ||
     record.status === "Absent")
);


// Get local date in YYYY-MM-DD format

function formatDate(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const today = new Date();

const todayDate = formatDate(today);


// Display date and greeting

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

const hour = today.getHours();

let greeting;

if (hour < 12) {
    greeting = "Good Morning";
} else if (hour < 17) {
    greeting = "Good Afternoon";
} else {
    greeting = "Good Evening";
}

document.getElementById("greeting").textContent =
    greeting + ", Admin!";


// Update dashboard statistics

function updateStatistics() {

    const todaysRecords = attendance.filter(record =>
        record.date === todayDate
    );

    const present = todaysRecords.filter(record =>
        record.status === "Present"
    ).length;

    const absent = todaysRecords.filter(record =>
        record.status === "Absent"
    ).length;

    const pending = Math.max(
        students.length - present - absent, 0
    );

    const totalPresent = attendance.filter(record =>
        record.status === "Present"
    ).length;

    const overall = attendance.length > 0
        ? (totalPresent / attendance.length) * 100
        : null;

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("presentToday").textContent =
        present;

    document.getElementById("absentToday").textContent =
        absent;

    document.getElementById("overallAttendance").textContent =
        overall === null
            ? "N/A"
            : overall.toFixed(1) + "%";

    updateDonut(present, absent, pending);
}


// Today's circular attendance chart

function updateDonut(present, absent, pending) {

    const total = present + absent + pending;

    const donut = document.getElementById("todayDonut");

    document.getElementById("legendPresent").textContent =
        present;

    document.getElementById("legendAbsent").textContent =
        absent;

    document.getElementById("legendPending").textContent =
        pending;

    if (total === 0) {

        donut.style.background = "#e2e8f0";

        document.getElementById("todayPercentage")
            .textContent = "N/A";

        return;
    }

    const presentPercent = (present / total) * 100;

    const absentPercent = (absent / total) * 100;

    const secondPoint = presentPercent + absentPercent;

    donut.style.background = `
        conic-gradient(
            #16a34a 0% ${presentPercent}%,
            #ef4444 ${presentPercent}% ${secondPoint}%,
            #f59e0b ${secondPoint}% 100%
        )
    `;

    document.getElementById("todayPercentage").textContent =
        presentPercent.toFixed(0) + "%";
}


// Interactive attendance bar chart

function renderChart() {

    const chart = document.getElementById("attendanceChart");

    const range = Number(
        document.getElementById("chartRange").value
    );

    const info = document.getElementById("chartInfo");

    chart.innerHTML = "";

    info.textContent =
        "Select a bar to view attendance details.";

    const startDate = new Date(today);

    startDate.setDate(
        startDate.getDate() - range + 1
    );

    const start = formatDate(startDate);

    const dates = [...new Set(
        attendance
            .filter(record =>
                record.date >= start &&
                record.date <= todayDate
            )
            .map(record => record.date)
    )].sort();

    if (dates.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-state";

        empty.textContent =
            "No attendance records in this date range.";

        chart.appendChild(empty);

        return;
    }

    dates.forEach(date => {

        const records = attendance.filter(record =>
            record.date === date
        );

        const present = records.filter(record =>
            record.status === "Present"
        ).length;

        const absent = records.filter(record =>
            record.status === "Absent"
        ).length;

        const percentage =
            (present / records.length) * 100;

        const item = document.createElement("div");

        item.className = "chart-item";

        const value = document.createElement("span");

        value.className = "bar-value";

        value.textContent =
            percentage.toFixed(0) + "%";

        const track = document.createElement("div");

        track.className = "bar-track";

        const bar = document.createElement("button");

        bar.className = "chart-bar";

        bar.style.height =
            Math.max(percentage, 2) + "%";

        bar.title = `${date}: ${percentage.toFixed(1)}%`;

        bar.setAttribute("aria-label", bar.title);

        bar.onclick = function() {

            info.textContent =
                `${date} | Present: ${present} | ` +
                `Absent: ${absent} | ` +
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


// Display students with low attendance

function displayShortages() {

    const list = document.getElementById("shortageList");

    list.innerHTML = "";

    const shortages = students.map(student => {

        const records = attendance.filter(record =>
            record.usn === student.usn
        );

        const present = records.filter(record =>
            record.status === "Present"
        ).length;

        return {
            ...student,

            percentage: records.length > 0
                ? (present / records.length) * 100
                : null
        };

    }).filter(student =>
        student.percentage !== null &&
        student.percentage < 75
    ).sort((a, b) =>
        a.percentage - b.percentage
    ).slice(0, 5);

    if (shortages.length === 0) {

        list.textContent =
            "No students with recorded attendance below 75%.";

        return;
    }

    shortages.forEach(student => {

        const item = document.createElement("div");

        item.className = "shortage-item";

        const name = document.createElement("strong");

        name.textContent = student.name;

        const percentage = document.createElement("span");

        percentage.className = "red-text";

        percentage.textContent =
            student.percentage.toFixed(1) + "%";

        const track = document.createElement("div");

        track.className = "shortage-track";

        const fill = document.createElement("div");

        fill.style.width = student.percentage + "%";

        track.appendChild(fill);

        item.appendChild(name);
        item.appendChild(percentage);
        item.appendChild(track);

        list.appendChild(item);

    });
}


// Display recent attendance records

function displayRecentActivity() {

    const list = document.getElementById("recentActivity");

    list.innerHTML = "";

    const recent = [...attendance]
        .reverse()
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5);

    if (recent.length === 0) {

        list.textContent =
            "No attendance recorded yet.";

        return;
    }

    recent.forEach(record => {

        const student = students.find(student =>
            student.usn === record.usn
        );

        if (!student) return;

        const item = document.createElement("div");

        item.className = "activity-item";

        const avatar = document.createElement("div");

        avatar.className = "avatar";

        avatar.textContent =
            student.name.charAt(0).toUpperCase();

        const details = document.createElement("div");

        details.className = "activity-details";

        const name = document.createElement("strong");

        name.textContent = student.name;

        const date = document.createElement("small");

        date.textContent = record.date;

        details.appendChild(name);
        details.appendChild(date);

        const status = document.createElement("span");

        status.textContent = record.status;

        status.className = record.status === "Present"
            ? "status present"
            : "status absent";

        item.appendChild(avatar);
        item.appendChild(details);
        item.appendChild(status);

        list.appendChild(item);

    });
}


// Change attendance chart range

document.getElementById("chartRange")
    .addEventListener("change", renderChart);


// Initialize dashboard

updateStatistics();

renderChart();

displayShortages();

displayRecentActivity();


// Refresh when returning from browser history

window.addEventListener("pageshow", function(event) {

    if (event.persisted) {
        window.location.reload();
    }

});
