/* Show Employee Modal */

function showAddEmpModal() {
    document.getElementById("employeeModal").style.display = "block";
}

/* Show Interview Modal */

function showAddIntModal() {
    document.getElementById("interviewModal").style.display = "block";
}

/* Close Modals */

function closeEmpModal() {
    document.getElementById("employeeModal").style.display = "none";
}

function closeIntModal() {
    document.getElementById("interviewModal").style.display = "none";
}


/* Add Employee Function */

function addEmployee() {

    var name = document.getElementById("name").value;
    var surname = document.getElementById("surname").value;
    var position = document.getElementById("position").value;
    var department = document.getElementById("department").value;
    var email = document.getElementById("email").value;
    var salary = document.getElementById("salary").value;

    var employeeList = document.querySelector(".employee-list");

    var li = document.createElement("li");

    li.innerHTML =
    `<div class="employee-card">
        <img class="user-img" src="img/user.png">
        <div class="employment-details">
            <span>${name} ${surname}</span><br>
            <span>${position}</span><br>
            <span>${department}</span><br>
            <span>${email}</span><br>
            <span>${salary}</span>
        </div>
    </div>`;

    employeeList.appendChild(li);

    closeEmpModal();
}


/* Add Interview Function */

function addInterview() {

    var department = document.getElementById("int-department").value;
    var position = document.getElementById("int-position").value;

    var interviewList = document.querySelector(".interviews");

    var li = document.createElement("li");

    li.innerHTML =
    `<div class="list-item">
        <h3>${department}</h3>
        <p>${position}</p>
        <button class="accept-btn">Accept</button>
        <button class="reject-btn">Reject</button>
    </div>`;

    interviewList.appendChild(li);

    closeIntModal();
}