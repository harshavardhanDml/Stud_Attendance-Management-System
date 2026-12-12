
# Attendify - Student Attendance Management System

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)

## About the Project

Attendify is an interactive web-based Student Attendance
Management System developed as part of the Project
Management with Git laboratory.

The application simplifies student registration, daily
attendance management and attendance analysis through
a user-friendly dashboard.

This project also demonstrates collaborative software
development using Git and GitHub.

## Project Objectives

- Simplify student attendance management.
- Maintain digital student records.
- Calculate attendance percentages automatically.
- Identify students with attendance shortages.
- Provide interactive reports and visualizations.
- Understand Git branching, merging and collaboration.

## Key Features

### 1. Interactive Dashboard

- Dynamic student statistics
- Today's present and absent counts
- Overall attendance percentage
- Interactive attendance charts
- Attendance shortage alerts
- Recent attendance records
- Quick navigation between modules

### 2. Student Management

- Register new students
- Edit student information
- Delete student records
- Prevent duplicate USNs
- Search students by name or USN
- Filter students by semester

### 3. Attendance Management

- Date-wise attendance tracking
- Interactive Present and Absent buttons
- Bulk attendance marking
- Live attendance statistics
- Attendance completion progress bar
- View and update previous attendance records

### 4. Reports and Analytics

- Automatic attendance percentage calculation
- Circular attendance chart
- Interactive daily attendance bar chart
- Attendance shortage alerts below 75%
- Search and filter attendance reports
- Download reports in CSV format
- Print attendance reports

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| Local Storage | Student and attendance data storage |
| Git | Version control |
| GitHub | Team collaboration and source code management |
| VS Code | Development environment |

## Project Structure

    Stud_Attendance-Management-System/
    |
    |-- index.html
    |-- dashboard.js
    |-- dashboard.css
    |
    |-- student.html
    |-- student.js
    |-- student.css
    |
    |-- attendance.html
    |-- attendance.js
    |-- attendance.css
    |
    |-- report.html
    |-- report.js
    |-- report.css
    |
    |-- README.md

## Team Members and Contributions

## Team Members and Contributions

| Member Name | Contribution | Branch |
|-------------|--------------|--------|
| Harshavardhan (Team Head) | Home, Dashboard and Project Integration | feature/home, feature/dashboard |
| Guru | Student Management | feature/branch |
| Gurunath SM | Attendance Management | feature/attendance |
| Gurushantling | Reports and Analytics | feature/report |
| Haseena Gour | UI Enhancement, Dark Mode and Responsive Design | feature/ui-enhancement |

## Git and GitHub Workflow

Each team member develops their assigned module in
a separate feature branch.

    Main Repository
          |
          |-- feature/home
          |-- feature/branch
          |-- feature/attendance
          |-- feature/report
          |-- feature/dashboard
          |
          v
    Pull Requests
          |
          v
    Review and Merge
          |
          v
    Integrated Application

The team head reviews the contributions and merges
the Pull Requests into the main branch.

## Git Commands Used

    git clone
    git config
    git branch
    git checkout
    git status
    git add
    git commit
    git push
    git pull
    git merge

## How to Run the Project

1. Clone the repository.

       git clone https://github.com/harshavardhanDml/Stud_Attendance-Management-System.git

2. Navigate to the project directory.

       cd Stud_Attendance-Management-System

3. Open the project in Visual Studio Code.

       code .

4. Install the Live Server extension.

5. Right-click index.html and select Open with Live Server.

6. Register students, mark attendance and view reports.

## Attendance Calculation

Attendance Percentage = (Present Days / Total Recorded Days) x 100

Students with recorded attendance below 75% are
identified through attendance shortage alerts.

## Data Storage

The application uses browser Local Storage to
maintain student information and attendance records.

No external database or backend server is required.

Records are stored locally in each browser and are
not automatically synchronized between devices.

## Live Website

GitHub Pages deployment is planned after completing
all development and testing.

## Future Enhancements

- User authentication
- Faculty and student login
- Centralized database
- Cloud-based attendance storage
- Subject-wise attendance
- QR code-based attendance
- Dark mode

## Academic Details

Institution: Alva's Institute of Engineering and Technology

Department: Computer Science and Engineering

Course: Project Management with Git

Project: Student Attendance Management System

## Conclusion

Attendify demonstrates how web technologies and Git
can be used together to develop an interactive
attendance management application.

The project provides practical experience in team
collaboration, version control, branching, Pull
Requests and software integration.
