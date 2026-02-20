// DARK MODE
function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
}


let screenHistory = [];

function navigate(screenFunction) {
  screenHistory.push(screenFunction);
  screenFunction();
}

function goBack() {
  screenHistory.pop();
  const previous = screenHistory.pop();
  if (previous) previous();
}

// Technician Data
const technician = {
  id: "tech101",
  password: "1234",
  name: "Rahul Patil",
  designation: "Senior Technician",
  area: "Mumbai West"
};

// LOGIN
function login() {
  const id = document.getElementById("techId").value;
  const pass = document.getElementById("password").value;

  if (id === technician.id && pass === technician.password) {
    navigate(loadDashboard);
  } else {
    document.getElementById("errorMsg").innerText =
      "Invalid ID or Password";
  }
}

// DASHBOARD
function loadDashboard() {
  document.querySelector(".content").innerHTML = `
    <h2 class="text-2xl font-bold mb-4">Welcome ${technician.name} 👋</h2>

    <div class="bg-white shadow rounded-xl p-4 mb-4">
      <p class="font-semibold">ID: ${technician.id}</p>
      <p>${technician.designation}</p>
      <p class="text-gray-500">${technician.area}</p>
    </div>

    <div class="bg-white shadow rounded-xl p-4">
      <h3 class="font-semibold mb-2">Track Complaint 🔍</h3>
      <input id="searchId"
        class="border p-2 rounded w-full mb-2"
        placeholder="Enter Complaint ID">
      <button onclick="searchJob()"
        class="bg-blue-500 text-white px-4 py-2 rounded w-full">
        Search
      </button>
    </div>
  `;
}

// JOB DATA
const jobs = [
  {
    id: "CMP1023",
    customer: "Mrs. Sham",
    address: "Andheri East",
    phone: "9876543210",
    problem: "AC not cooling",
    priority: "Urgent",
    status: "Assigned",
    visit: "Today 4 PM",
    customerConfirmed: false
  },
  {
    id: "CMP1024",
    customer: "Mr. Khan",
    address: "Bandra West",
    phone: "9823456781",
    problem: "Water leakage",
    priority: "Normal",
    status: "Assigned",
    visit: "Tomorrow 11 AM",
    customerConfirmed: false
  }
];

// JOB LIST
function loadJobs() {
  let html = `<h2 class="text-xl font-bold mb-3">Assigned Jobs</h2>`;

  jobs.forEach(job => {
    html += `
      <div class="bg-white shadow rounded-xl p-4 mb-3">
        <p class="font-bold">${job.id}</p>
        <p>${job.customer}</p>
        <p class="text-gray-500">${job.problem}</p>

        <p class="${job.priority === "Urgent" ? "text-red-600 font-bold" : "text-green-600"}">
          ${job.priority}
        </p>

        <button
          class="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
          onclick="navigate(() => viewJob('${job.id}'))">
          View
        </button>
      </div>
    `;
  });

  document.querySelector(".content").innerHTML = html;
}

// VIEW JOB
function viewJob(id) {
  const job = jobs.find(j => j.id === id);
  let actionSection = "";

  if (job.status === "Assigned") {
    actionSection = `
      <div class="bg-white shadow rounded-xl p-4 mt-3">
        <h3 class="font-semibold mb-2">Job Action</h3>
        <button class="bg-green-500 text-white px-4 py-2 rounded mr-2"
          onclick="acceptJob('${job.id}')">Accept</button>
        <button class="bg-red-500 text-white px-4 py-2 rounded"
          onclick="rejectJob('${job.id}')">Reject</button>
      </div>`;
  }

  else if (job.status === "Accepted") {
    actionSection = `
      <div class="bg-white shadow rounded-xl p-4 mt-3">
        <button class="bg-blue-500 text-white px-4 py-2 rounded"
          onclick="updateStatus('${job.id}','In Progress')">
          Start Work
        </button>
      </div>`;
  }

  else if (job.status === "In Progress" && !job.customerConfirmed) {
    actionSection = `
      <div class="bg-white shadow rounded-xl p-4 mt-3">
        <p class="mb-2">Confirm with customer before closing</p>
        <button class="bg-green-500 text-white px-4 py-2 rounded"
          onclick="confirmCustomer('${job.id}')">
          Customer Confirmed ✔
        </button>
      </div>`;
  }

  else if (job.customerConfirmed && job.status !== "Completed") {
    actionSection = `
      <div class="bg-white shadow rounded-xl p-4 mt-3">
        <button class="bg-green-600 text-white px-4 py-2 rounded"
          onclick="completeJob('${job.id}')">
          Mark Completed ✅
        </button>
      </div>`;
  }

  else if (job.status === "Completed") {
    actionSection = `
      <div class="bg-green-100 text-green-700 p-3 rounded-xl mt-3">
        ✅ Job Completed
      </div>`;
  }

  document.querySelector(".content").innerHTML = `
    <h2 class="text-xl font-bold mb-3">Complaint Details</h2>

    <div class="bg-white shadow rounded-xl p-4 space-y-2">
      <p><b>Complaint ID:</b> ${job.id}</p>
      <p><b>Customer Name:</b> ${job.customer}</p>
      <p><b>Address:</b> ${job.address}</p>
      <p><b>Phone:</b> <a class="text-blue-500" href="tel:${job.phone}">${job.phone}</a></p>
      <p><b>Problem:</b> ${job.problem}</p>
      <p><b>Priority:</b> ${job.priority}</p>
      <p><b>Visit:</b> ${job.visit}</p>
      <p><b>Status:</b> ${job.status}</p>
    </div>

    ${actionSection}

    <button onclick="goBack()"
      class="mt-4 text-blue-600 font-semibold">⬅ Back</button>
  `;
}

// ACTIONS
function acceptJob(id) {
  const job = jobs.find(j => j.id === id);
  job.status = "Accepted";
  alert("Job Accepted ✅");
  viewJob(id);
}

function rejectJob(id) {
  const job = jobs.find(j => j.id === id);
  job.status = "Rejected";
  alert("Job Rejected ❌");
  loadJobs();
}

function updateStatus(id, status) {
  const job = jobs.find(j => j.id === id);
  job.status = status;
  viewJob(id);
}

function confirmCustomer(id) {
  const job = jobs.find(j => j.id === id);
  job.customerConfirmed = true;
  alert("Customer confirmed completion ✅");
  viewJob(id);
}

function completeJob(id) {
  const job = jobs.find(j => j.id === id);
  job.status = "Completed";
  viewJob(id);
}

// SEARCH
function searchJob() {
  const id = document.getElementById("searchId").value.toUpperCase();
  const job = jobs.find(j => j.id === id);
  if (!job) return alert("Complaint not found ❌");
  navigate(() => viewJob(job.id));
}

// NOTIFICATIONS
function loadNotifications() {
  document.querySelector(".content").innerHTML = `
    <h2 class="text-xl font-bold mb-3">Notifications 🔔</h2>
    <div class="bg-white shadow p-3 rounded-xl mb-2">🆕 New job assigned</div>
    <div class="bg-red-100 text-red-700 p-3 rounded-xl mb-2">⚠ Urgent job pending</div>
    <div class="bg-white shadow p-3 rounded-xl">⏰ Visit reminder</div>
  `;
}

// PROFILE
function loadProfile() {
  document.querySelector(".content").innerHTML = `
    <h2 class="text-xl font-bold mb-3">Profile</h2>
    <div class="bg-white shadow rounded-xl p-4">
      <p class="font-bold">${technician.name}</p>
      <p>ID: ${technician.id}</p>
      <p>${technician.designation}</p>
      <p>${technician.area}</p>
    </div>
  `;
}
