const API = "http://localhost:5000/api";

function register() {
  const username =
    document.getElementById("username").value;

  const email =
    document.getElementById("registerEmail").value;

  const password =
    document.getElementById("registerPassword").value;

  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username,
      email,
      password
    })
  })
    .then(res => res.text())
    .then(data => alert(data));
}

function login() {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  if(email === "" || password === ""){
    alert("Please fill all fields");
    return;
  }

  fetch("http://localhost:5000/api/auth/login", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      email,
      password
    })

  })

  .then(res => res.json())

  .then(data => {

    if(data.id){

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      window.location.href =
        "dashboard.html";

    }

    else{
      alert("Invalid Credentials");
    }

  });

}
function addTask() {

  const title =
    document.getElementById("title").value;

  const description =
    document.getElementById("description").value;

  const user =
    JSON.parse(localStorage.getItem("user"));

  if(title === "" || description === ""){
    alert("Please fill all fields");
    return;
  }

  fetch("http://localhost:5000/api/tasks", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({

      title,
      description,
      status: "Pending",
      user_id: user.id

    })

  })

  .then(res => res.text())

  .then(data => {

    loadTasks();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

  });

}
function loadTasks() {

  fetch("http://localhost:5000/api/tasks")

  .then(res => res.json())

  .then(data => {

    let output = "";

    data.forEach(task => {

      output += `

      <div class="task-card">

        <div class="status">

          ${
            task.task_status === "Completed"

            ?

            `<span class="completed">
              Completed
            </span>`

            :

            `<span class="pending">
              Pending
            </span>`
          }

        </div>

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <div class="task-buttons">

          <button
            onclick="updateTask(${task.id})"
          >
            Edit
          </button>

          <button
            onclick="completeTask(${task.id})"
          >
            Complete
          </button>

          <button
            class="delete-btn"
            onclick="deleteTask(${task.id})"
          >
            Delete
          </button>

        </div>

      </div>

      `;

    });

    document.getElementById("tasks").innerHTML =
      output;

  });

}

function deleteTask(id) {
  fetch(`${API}/tasks/${id}`, {
    method: "DELETE"
  })
    .then(res => res.text())
    .then(data => {
      alert(data);
      loadTasks();
    });
}

if (window.location.pathname.includes("dashboard")) {
  loadTasks();
}
function logout(){

  localStorage.removeItem("user");

  window.location.href = "index.html";

}
function updateTask(id) {

  const newTitle =
    prompt("Enter new title");

  const newDescription =
    prompt("Enter new description");

  fetch(`http://localhost:5000/api/tasks/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({

      title: newTitle,
      description: newDescription,
      status: "Pending"

    })

  })

  .then(res => res.text())

  .then(data => {

    loadTasks();

  });

}
function completeTask(id) {

  fetch(`http://localhost:5000/api/tasks/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({

      title: "",
      description: "",
      status: "Completed"

    })

  })

  .then(res => res.text())

  .then(data => {

    loadTasks();

  });

}