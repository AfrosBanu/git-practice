let editingId = null;

const dashboardLink = document.getElementById("dashboardLink");
const assignmentsLink = document.getElementById("assignmentsLink");
const addAssignmentLink = document.getElementById("addAssignmentLink");

const dashboardPage = document.getElementById("dashboardPage");
const assignmentsPage = document.getElementById("assignmentsPage");
const addAssignmentSection = document.getElementById("addAssignmentSection");

function showPage(page) {

    dashboardPage.classList.add("hidden");
    assignmentsPage.classList.add("hidden");
    addAssignmentSection.classList.add("hidden");

    dashboardLink.classList.remove("active");
    assignmentsLink.classList.remove("active");
    addAssignmentLink.classList.remove("active");

    page.classList.remove("hidden");
}

dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(dashboardPage);
    dashboardLink.classList.add("active");

    displayDashboard();
});

assignmentsLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(assignmentsPage);
    assignmentsLink.classList.add("active");

    displayAssignments();
});

addAssignmentLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(addAssignmentSection);
    addAssignmentLink.classList.add("active");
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

                <p><strong>Status:</strong> ${assignment.status}</p>

                <p><strong>PDF:</strong> ${assignment.pdfName || "No PDF attached"}</p>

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

        displayDashboard();

        alert("Assignment deleted successfully!");
    }
}

function displayDashboard() {

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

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

    assignmentForm.reset();

    showPage(assignmentsPage);
    assignmentsLink.classList.add("active");
});

const assignmentMenu = document.getElementById("assignmentMenu");

assignmentsLink.addEventListener("click", function(event) {
    event.preventDefault();

    assignmentMenu.classList.toggle("show");
});