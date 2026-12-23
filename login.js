// Teacher Login

document.getElementById("teacherLoginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("teacherUsername").value;
    let password = document.getElementById("teacherPassword").value;

    if (username === "teacher" && password === "12345") {

        localStorage.setItem("userRole", "teacher");
        localStorage.setItem("currentUsername", username);
        localStorage.setItem("currentName", "Teacher");

        window.location.href = "index.html";

    } else {

        document.getElementById("loginMessage").textContent =
            "Invalid Teacher Username or Password";

    }

});


// Student Login

document.getElementById("studentLoginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("studentUsername").value;
    let password = document.getElementById("studentPassword").value;

    if (username === "student" && password === "12345") {

        localStorage.setItem("userRole", "student");
        localStorage.setItem("studentUsername", username);
        localStorage.setItem("currentUsername", username);
        localStorage.setItem("currentName", "Student");

        window.location.href = "index.html";

    } else {

        document.getElementById("loginMessage").textContent =
            "Invalid Student Username or Password";

    }

});
