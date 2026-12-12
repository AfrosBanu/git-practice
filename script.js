const dashboardLink = document.getElementById("dashboardLink");
const addAssignmentLink = document.getElementById("addAssignmentLink");

const dashboardPage = document.getElementById("dashboardPage");
const addAssignmentSection = document.getElementById("addAssignmentSection");

addAssignmentLink.addEventListener("click", function(event) {
    event.preventDefault();

    dashboardPage.classList.add("hidden");
    addAssignmentSection.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    addAssignmentLink.classList.add("active");
});

dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();

    addAssignmentSection.classList.add("hidden");
    dashboardPage.classList.remove("hidden");

    addAssignmentLink.classList.remove("active");
    dashboardLink.classList.add("active");
});