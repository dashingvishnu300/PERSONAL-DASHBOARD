// Vishnu Bhargava - Personal Data
const user = {
    name: "Vishnu Bhargava",
    branch: "B.Tech in Computer Science (AI & DS)",
    semester: "6th Semester",
    cgpa: 6.79,
    credits: 125
};

// Display Data
document.getElementById("name").innerText = user.name;
document.getElementById("branch").innerText = user.branch;
document.getElementById("semester").innerText = user.semester;
document.getElementById("cgpa").innerText = user.cgpa;
document.getElementById("credits").innerText = user.credits;

// CGPA Progress
document.getElementById("cgpaBar").style.width =
    (user.cgpa / 10) * 100 + "%";

// To-Do
function addTask() {
    const input = document.getElementById("taskInput");
    if (input.value === "") return;

    const li = document.createElement("li");
    li.innerText = input.value;
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
