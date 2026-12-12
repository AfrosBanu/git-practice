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

    alert("Your assignment added successfully!");

    assignmentForm.reset();

});