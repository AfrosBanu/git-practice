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
});

assignmentsLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(assignmentsPage);
    assignmentsLink.classList.add("active");
});

addAssignmentLink.addEventListener("click", function(event) {
    event.preventDefault();

    showPage(addAssignmentSection);
    addAssignmentLink.classList.add("active");
});

const assignmentForm = document.getElementById("assignmentForm");

assignmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const subject = document.getElementById("subject").value;
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;
    const pdfFile = document.getElementById("pdfFile").files[0];

    const assignment = {
        id: Date.now(),
        title: title,
        subject: subject,
        description: description,
        dueDate: dueDate,
        pdfName: pdfFile ? pdfFile.name : "",
        status: "Pending"
    };

    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

    assignments.push(assignment);

    localStorage.setItem("assignments", JSON.stringify(assignments));

    alert("Your assignment added successfully!");

    assignmentForm.reset();
});