let editingId = null;

const dashboardLink = document.getElementById("dashboardLink");
const assignmentsLink = document.getElementById("assignmentsLink");
const addAssignmentLink = document.getElementById("addAssignmentLink");
const notificationsLink = document.getElementById("notificationsLink");
const settingsLink = document.getElementById("settingsLink");
const aboutLink = document.getElementById("aboutLink");

const submitAssignmentLink = document.getElementById("submitAssignmentLink");
const viewSubmissionsLink = document.getElementById("viewSubmissionsLink");
const mySubmissionsLink = document.getElementById("mySubmissionsLink");

const myAssignmentsLink = document.getElementById("myAssignmentsLink");
const allAssignmentsLink = document.getElementById("allAssignmentsLink");

const dashboardPage = document.getElementById("dashboardPage");
const myAssignmentsPage = document.getElementById("myAssignmentsPage");
const allAssignmentsPage = document.getElementById("allAssignmentsPage");
const addAssignmentSection = document.getElementById("addAssignmentSection");

const assignmentMenu = document.getElementById("assignmentMenu");

function showPage(page) {

    dashboardPage.classList.add("hidden");
    myAssignmentsPage.classList.add("hidden");
    allAssignmentsPage.classList.add("hidden");
    addAssignmentSection.classList.add("hidden");

    document.getElementById("submitAssignmentPage").classList.add("hidden")
    document.getElementById("viewSubmissionsPage").classList.add("hidden")
    document.getElementById("mySubmissionsPage").classList.add("hidden");
    document.getElementById("notificationsPage").classList.add("hidden");
    document.getElementById("settingsPage").classList.add("hidden");
    document.getElementById("aboutPage").classList.add("hidden");

    dashboardLink.classList.remove("active");
    assignmentsLink.classList.remove("active");
    addAssignmentLink.classList.remove("active");

    myAssignmentsLink.classList.remove("active");
    allAssignmentsLink.classList.remove("active");

    page.classList.remove("hidden");
}


// Notifications Navigation

notificationsLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(document.getElementById("notificationsPage"));

    notificationsLink.classList.add("active");

    displayNotificationsPage();

});

// Settings Navigation

settingsLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(document.getElementById("settingsPage"));

    settingsLink.classList.add("active");

});

// About Navigation

aboutLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(document.getElementById("aboutPage"));

    aboutLink.classList.add("active");

});



// Submit Assignment Navigation

submitAssignmentLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(document.getElementById("submitAssignmentPage"));
    submitAssignmentLink.classList.add("active");
    
    loadSubmissionAssignments();

});

// View Submissions Navigation

viewSubmissionsLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(document.getElementById("viewSubmissionsPage"));
    viewSubmissionsLink.classList.add("active");

    displaySubmissions();

});

// My Submissions Navigation

mySubmissionsLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(document.getElementById("mySubmissionsPage"));
    mySubmissionsLink.classList.add("active");

    displayMySubmissions();
});

//Dashboard Navigation

dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(dashboardPage);
    dashboardLink.classList.add("active");

    displayDashboard();
});

//Assignments Dropdown

assignmentsLink.addEventListener("click",function(event) {
    event.preventDefault();

    assignmentMenu.classList.toggle("show");
});

//My Assignments Navigation

myAssignmentsLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(myAssignmentsPage);
    myAssignmentsLink.classList.add("active");

    displayAssignments();
});

//All Assignments Navigation

allAssignmentsLink.addEventListener("click",function(event) {
    event.preventDefault();

    showPage(allAssignmentsPage);
    allAssignmentsLink.classList.add("active");

    displayAllAssignments();
});

addAssignmentLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(addAssignmentSection);
    addAssignmentLink.classList.add("active");
});

// Dashboard View All Button

const dashboardViewAll = document.getElementById("dashboardViewAll");

dashboardViewAll.addEventListener("click", function() {

    showPage(allAssignmentsPage);

    allAssignmentsLink.classList.add("active");

    displayAllAssignments();

});

// Load Assignments for Student Submission

function loadSubmissionAssignments() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    const selectAssignment = document.getElementById("selectAssignment");

    selectAssignment.innerHTML = '<option value="">Select Assignment</option>';

    assignments.forEach(function(assignment) {

        selectAssignment.innerHTML += `
            <option value="${assignment.id}">
                ${assignment.title}
            </option>
        `;

    });

}

// Display Student Submissions

function displaySubmissions() {

    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    const submissionsList = document.getElementById("submissionsList");

    submissionsList.innerHTML = "";

    if (submissions.length === 0) {
        submissionsList.innerHTML = "<p>No submissions received yet.</p>";
        return;
    }

    submissions.forEach(function(submission) {

        submissionsList.innerHTML += `
            <div class="assignment-card">

                <h3>${submission.assignmentTitle}</h3>

                <p><strong>Student Name:</strong> ${submission.studentName}</p>

                <p><strong>PDF:</strong> ${submission.fileName}</p>

                <p><strong>Submitted At:</strong> ${submission.submittedAt}</p>

                <p><strong>Status:</strong><span class="status-completed">Submitted</span></p>

                <button type="button" onclick="viewSubmittedPDF(${submission.id})">
                    View PDF
                </button>

            </div>
        `;

    });
}

// Display My Submissions

function displayMySubmissions() {

    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    let currentUsername = localStorage.getItem("studentUsername");

    submissions = submissions.filter(function(submission) {
        return submission.studentUsername === currentUsername;
    })

    const mySubmissionsList = document.getElementById("mySubmissionsList");

    mySubmissionsList.innerHTML = "";

    if (submissions.length === 0) {
        mySubmissionsList.innerHTML = "<p>No submissions available.</p>";
        return;
    }

    submissions.forEach(function(submission) {

        mySubmissionsList.innerHTML += `
            <div class="assignment-card">

                <h3>${submission.assignmentTitle}</h3>

                <p><strong>Student Name:</strong> ${submission.studentName}</p>

                <p><strong>PDF:</strong> ${submission.fileName}</p>

                <p><strong>Submitted At:</strong> ${submission.submittedAt}</p>

                <p>
                    <strong>Status:</strong>
                    <span class="status-completed">Submitted</span>
                </p>

            </div>
        `;

    });
}

// View Submitted PDF

function viewSubmittedPDF(id) {

    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    let submission = submissions.find(function(item) {
        return item.id == id;
    });

    if (submission) {
        let pdfWindow = window.open();

        pdfWindow.document.write(`
            <iframe
                src="${submission.fileData}"
                width="100%"
                height="100%"
                style="border:none;">
            </iframe>
        `);
    }

}

// Submit Student Assignment

const submissionForm = document.getElementById("submissionForm");

console.log("Submission form connected");

submissionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Submit button clicked")

    const studentName = document.getElementById("studentName").value;
    const assignmentId = document.getElementById("selectAssignment").value;
    const submissionFile = document.getElementById("submissionFile").files[0];

    if (!submissionFile || submissionFile.type !== "application/pdf") {
        alert("Please select a PDF file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

        const assignment = JSON.parse(localStorage.getItem("assignments")) || [];

        const selectedAssignment = assignment.find(function(item) {
            return item.id == assignmentId;
        });

        if (!selectedAssignment) {
            alert("Please select a valid assignment.");
            return;
        }

        const submission = {
            id: Date.now(),
            studentName: studentName,
            studentUsername: localStorage.getItem("studentUsername"),
            assignmentTitle: selectedAssignment.title,
            fileName: submissionFile.name,
            fileData: reader.result,
            submittedAt: new Date().toLocaleString()
        };

        submissions.push(submission);

        localStorage.setItem("submissions", JSON.stringify(submissions));

        alert("Assignment submitted successfully!");

        submissionForm.reset();

    };

    reader.readAsDataURL(submissionFile);

});

function displayAssignments() {

    const assignmentsList = document.getElementById("assignmentsList");

let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

assignmentsList.innerHTML = "";

if (assignments.length === 0) {
    assignmentsList.innerHTML = "<p>No assignments added yet.</p>";
    return;
}

assignments.forEach(function(assignment) {

    assignmentsList.innerHTML += `
        <div class="assignment-card">

            <h3>${assignment.title}</h3>

            <p><strong>Subject:</strong> ${assignment.subject}</p>

            <p><strong>Description:</strong> ${assignment.description}</p>

            <p><strong>Due Date:</strong> ${assignment.dueDate}</p>

            <p><strong>Status:</strong>
                <span class="${assignment.status === 'Completed' ? 'status-completed' : 'status-pending'}">
                    ${assignment.status}
                </span>
            </p>

            <p><strong>PDF:</strong> ${assignment.pdfName || "No PDF attached"}</p>

            ${assignment.status !== 'Completed' ? `
                <button onclick="markAsCompleted(${assignment.id})">
                    Mark as Completed
                </button>
            ` : `
                <button onclick="markAsPending(${assignment.id})">
                  Mark as Pending
                </button>
            `}

            <button onclick="editAssignment(${assignment.id})">
                Edit
            </button>

            <button onclick="deleteAssignment(${assignment.id})">
                Delete
            </button>

        </div>
    `;

});

}

function markAsCompleted(id) {
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

assignments = assignments.map(function(assignment) {

    if (assignment.id === id) {
        assignment.status = "Completed";
    }

    return assignment;

});

localStorage.setItem("assignments", JSON.stringify(assignments));

displayAssignments();
displayAllAssignments();
displayDashboard();

}

function markAsPending(id) {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    assignments = assignments.map(function(assignment) {

        if (assignment.id === id) {
            assignment.status = "Pending";
        }

        return assignment;

    });

    localStorage.setItem("assignments", JSON.stringify(assignments));

    displayAssignments();
    displayAllAssignments();
    displayDashboard();
}

function displayAllAssignments() {
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

const allAssignmentsList = document.getElementById("allAssignmentsList");

allAssignmentsList.innerHTML = "";

if (assignments.length === 0) {

    allAssignmentsList.innerHTML = `
        <tr>
            <td colspan="5">No assignments added yet.</td>
        </tr>
    `;

    return;
}

assignments.forEach(function(assignment) {

    allAssignmentsList.innerHTML += `
        <tr>
            <td>${assignment.title}</td>
            <td>${assignment.subject}</td>
            <td>${assignment.dueDate}</td>

            <td>
                <span class="${assignment.status === 'Completed' ? 'status-completed' : 'status-pending'}">
                    ${assignment.status}
                </span>
            </td>

            <td>
                ${assignment.status !== 'Completed' ? `
                  <button onclick="markAsCompleted(${assignment.id})">
                     Mark as Completed
                   </button>
                ` : `
                  <button onclick="markAsPending(${assignment.id})">
                     Mark as Pending
                 </button>
                `}
            </td>
        </tr>
    `;

});

}

function editAssignment(id) {
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let assignment = assignments.find(function(item) {
        return item.id === id;
    });

    editingId = id;

    document.getElementById("title").value = assignment.title;
    document.getElementById("subject").value = assignment.subject;
    document.getElementById("description").value = assignment.description;
    document.getElementById("dueDate").value = assignment.dueDate;

    showPage(addAssignmentSection);
    addAssignmentLink.classList.add("active");
}

function deleteAssignment(id) {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let confirmDelete = confirm("Are you sure you want to delete this assignment?");

    if (confirmDelete) {

        assignments = assignments.filter(function(assignment) {
            return assignment.id !== id;
        });

        localStorage.setItem("assignments", JSON.stringify(assignments));

        displayAssignments();
        displayAllAssignments();
        displayDashboard();

        alert("Assignment deleted successfully!");
    }
}

function displayDashboard() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    displayDueDateReminders();
    displayAssignmentStatistics();

    let total = assignments.length;

    let pending = assignments.filter(function(assignment) {
        return assignment.status === "Pending";
    }).length;

    let completed = assignments.filter(function(assignment) {
        return assignment.status === "Completed";
    }).length;

    document.getElementById("totalAssignments").textContent = total;

    document.getElementById("pendingAssignments").textContent = pending;

    document.getElementById("completedAssignments").textContent = completed;

    const dashboardAssignments = document.getElementById("dashboardAssignments");

    dashboardAssignments.innerHTML = "";

    if (assignments.length === 0) {
        dashboardAssignments.innerHTML = `
            <tr>
                <td colspan="4">No assignments added yet.</td>
            </tr>
        `;
        return;
    }

    assignments.forEach(function(assignment) {

        dashboardAssignments.innerHTML += `
            <tr>
                <td>${assignment.title}</td>
                <td>${assignment.subject}</td>
                <td>${assignment.dueDate}</td>
                <td>${assignment.status}</td>
            </tr>
        `;

    });
}

// Due Date Reminders

function displayDueDateReminders() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let settings = JSON.parse(localStorage.getItem("userSettings")) || {};

    const reminders = document.getElementById("dueDateReminders");

    if (settings.reminders === false) {
        reminders.innerHTML = "<p>Due Date Reminders are disabled in Settings.</p>";
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let upcomingReminders = [];

    assignments.forEach(function(assignment) {

        if (assignment.status === "Completed") {
            return;
        }

        let dueDate = new Date(assignment.dueDate + "T00:00:00");

        let difference = Math.round(
            (dueDate - today) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) {
            upcomingReminders.push(
                `<p>🔴 ${assignment.title} - Overdue</p>`
            );
        }

        else if (difference === 0) {
            upcomingReminders.push(
                `<p>🟠 ${assignment.title} - Due Today</p>`
            );
        }

        else if (difference <= 7) {
            upcomingReminders.push(
                `<p>🔵 ${assignment.title} - Due in ${difference} days</p>`
            );
        }

    });

    if (upcomingReminders.length === 0) {
        reminders.innerHTML = "<p>No reminders available.</p>";
    } else {
        reminders.innerHTML = upcomingReminders.join("");
    }

}

// Assignment Statistics

function displayAssignmentStatistics() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let total = assignments.length;

    let completed = assignments.filter(function(assignment) {
        return assignment.status === "Completed";
    }).length;

    let pending = assignments.filter(function(assignment) {
        return assignment.status === "Pending";
    }).length;

    let percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById("statisticsCompleted").textContent = completed;

    document.getElementById("statisticsPending").textContent = pending;

    document.getElementById("completionPercentage").textContent = percentage + "%";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#4CAF50 ${percentage}%, #e5e7eb ${percentage}%)`;
}

const assignmentForm = document.getElementById("assignmentForm");

assignmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const subject = document.getElementById("subject").value;
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;
    const pdfFile = document.getElementById("pdfFile").files[0];

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    if (editingId !== null) {

        assignments = assignments.map(function(assignment) {
            if (assignment.id === editingId) {
                return {
                    ...assignment,
                    title: title,
                    subject: subject,
                    description: description,
                    dueDate: dueDate,
                    pdfName: pdfFile ? pdfFile.name : assignment.pdfName
                };
            }

            return assignment;
        });

        alert("Assignment updated successfully!");

        editingId = null;

    } else {

        const assignment = {
            id: Date.now(),
            title: title,
            subject: subject,
            description: description,
            dueDate: dueDate,
            pdfName: pdfFile ? pdfFile.name : "",
            status: "Pending"
        };

        assignments.push(assignment);

        alert("Your assignment added successfully!");
    }

    localStorage.setItem("assignments", JSON.stringify(assignments));

    displayDashboard();
    displayAssignments();
    displayAllAssignments();

    assignmentForm.reset();

    showPage(myAssignmentsPage);
    myAssignmentsLink.classList.add("active");
});

// Notification Bell

const notificationBtn = document.getElementById("notificationBtn");

const notificationDropdown = document.getElementById("notificationDropdown");

notificationBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    notificationDropdown.classList.toggle("show");

    displayNotifications();
});

// Close Notification Dropdown

document.addEventListener("click", function(event) {

    if (!event.target.closest(".notification-container")) {

        notificationDropdown.classList.remove("show");

    }

});

// Display Notifications

function displayNotifications() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let settings = JSON.parse(localStorage.getItem("userSettings")) || {};

    const notificationList = document.getElementById("notificationList");
    const notificationCount = document.getElementById("notificationCount");

    let notifications = [];

    if (settings.notifications === false || settings.reminders === false) {

        notificationCount.textContent = 0;
        notificationList.innerHTML = "<p>Notifications are disabled in Settings.</p>";
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    assignments.forEach(function(assignment) {

        if (assignment.status === "Completed") {
            return;
        }

        let dueDate = new Date(assignment.dueDate + "T00:00:00");

        let difference = Math.round(
            (dueDate - today) / (1000 * 60 * 60 * 24)
        );

        if (difference === 0) {
            notifications.push(assignment.title + " is due today.");
        }
        else if (difference === 1) {
            notifications.push(assignment.title + " is due tomorrow.");
        }
        else if (difference < 0) {
            notifications.push(assignment.title + " is overdue.");
        }

    });

    notificationCount.textContent = notifications.length;

    if (notifications.length === 0) {
        notificationList.innerHTML = "<p>No notifications available.</p>";
        return;
    }

    notificationList.innerHTML = "";

    notifications.forEach(function(message) {
        notificationList.innerHTML += `<p>${message}</p>`;
    });

}

// Search Assignments

const searchAssignments = document.getElementById("searchAssignments");

searchAssignments.addEventListener("input", function() {

    let searchValue = searchAssignments.value.toLowerCase();

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let filteredAssignments = assignments.filter(function(assignment) {

        return assignment.title.toLowerCase().includes(searchValue) ||
               assignment.subject.toLowerCase().includes(searchValue);

    });

    displayFilteredAssignments(filteredAssignments);

});


function displayFilteredAssignments(assignments) {

    const assignmentsList = document.getElementById("assignmentsList");

    assignmentsList.innerHTML = "";

    if (assignments.length === 0) {
        assignmentsList.innerHTML = "<p>No matching assignments found.</p>";
        return;
    }

    assignments.forEach(function(assignment) {

        assignmentsList.innerHTML += `
            <div class="assignment-card">

                <h3>${assignment.title}</h3>

                <p><strong>Subject:</strong> ${assignment.subject}</p>

                <p><strong>Description:</strong> ${assignment.description}</p>

                <p><strong>Due Date:</strong> ${assignment.dueDate}</p>

                <p>
                    <strong>Status:</strong>
                    <span class="${assignment.status === 'Completed' ? 'status-completed' : 'status-pending'}">
                        ${assignment.status}
                    </span>
                </p>

                <p><strong>PDF:</strong> ${assignment.pdfName || "No PDF attached"}</p>

                <button onclick="editAssignment(${assignment.id})">Edit</button>

                <button onclick="deleteAssignment(${assignment.id})">Delete</button>

            </div>
        `;

    });
}

// My Assignments Add Button

const myAssignmentsAddBtn = document.getElementById("myAssignmentsAddBtn");

myAssignmentsAddBtn.addEventListener("click", function() {

    showPage(addAssignmentSection);

    addAssignmentLink.classList.add("active");

    editingId = null;

    assignmentForm.reset();

});

// Search All Assignments

const searchAllAssignments = document.getElementById("searchAllAssignments");

searchAllAssignments.addEventListener("input", function() {

    let searchValue = searchAllAssignments.value.toLowerCase();

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    let filteredAssignments = assignments.filter(function(assignment) {

        return assignment.title.toLowerCase().includes(searchValue) ||
               assignment.subject.toLowerCase().includes(searchValue);

    });

    const allAssignmentsList = document.getElementById("allAssignmentsList");

    allAssignmentsList.innerHTML = "";

    if (filteredAssignments.length === 0) {

        allAssignmentsList.innerHTML = `
            <tr>
                <td colspan="4">No matching assignments found.</td>
            </tr>
        `;

        return;
    }

    filteredAssignments.forEach(function(assignment) {

        allAssignmentsList.innerHTML += `
            <tr>
                <td>${assignment.title}</td>
                <td>${assignment.subject}</td>
                <td>${assignment.dueDate}</td>
                <td>${assignment.status}</td>
            </tr>
        `;

    });

});

// User Role Access

let userRole = localStorage.getItem("userRole");

if (!userRole) {
    window.location.href = "login.html";
}

// Logout

document.getElementById("logoutBtn").addEventListener("click", function() {

    localStorage.removeItem("userRole");

    window.location.href = "login.html";

});

// Hide Add Assignment for Students

if (userRole === "student") {
    document.getElementById("addAssignmentLink").style.display = "none";
    document.getElementById("myAssignmentsAddBtn").style.display = "none";
    viewSubmissionsLink.style.display = "none";
}

if (userRole === "teacher") {
    submitAssignmentLink.style.display = "none";
    mySubmissionsLink.style.display = "none"
}

// Display Notifications Page

function displayNotificationsPage() {

    displayNotifications();

    const notificationList = document.getElementById("notificationsPageList");

    const notificationDropdownList = document.getElementById("notificationList");

    notificationList.innerHTML = notificationDropdownList.innerHTML;
}


// Load Profile and Saved Settings

function loadSettings() {

    const username = localStorage.getItem("currentUsername") || "";
    const name = localStorage.getItem("currentName") || "";
    const role = localStorage.getItem("userRole") || "";

    const savedSettings = JSON.parse(localStorage.getItem("userSettings")) || {};

    document.getElementById("settingsUsername").value =
        savedSettings.username || username;

    document.getElementById("settingsName").value =
        savedSettings.name || name;

    document.getElementById("settingsRole").value =
        role.charAt(0).toUpperCase() + role.slice(1);

    document.getElementById("enableNotifications").checked =
        savedSettings.notifications !== undefined ? savedSettings.notifications : true;

    document.getElementById("enableReminders").checked =
        savedSettings.reminders !== undefined ? savedSettings.reminders : true;

}


// Settings Navigation

settingsLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(document.getElementById("settingsPage"));

    settingsLink.classList.add("active");

    loadSettings();

});


// Save Settings

const saveSettingsBtn = document.getElementById("saveSettingsBtn");

saveSettingsBtn.addEventListener("click", function() {

    const username = document.getElementById("settingsUsername").value;
    const name = document.getElementById("settingsName").value;

    const notifications = document.getElementById("enableNotifications").checked;
    const reminders = document.getElementById("enableReminders").checked;

    const settings = {
        username: username,
        name: name,
        notifications: notifications,
        reminders: reminders
    };

    localStorage.setItem("userSettings", JSON.stringify(settings));

    document.getElementById("settingsMessage").textContent =
        "Settings saved successfully!";

});
