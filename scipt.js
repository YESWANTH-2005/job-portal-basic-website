// Example Featured Jobs
const jobs = [
  { title: "Frontend Developer", company: "Google", location: "Bangalore", salary: "₹10LPA" },
  { title: "Backend Engineer", company: "Amazon", location: "Hyderabad", salary: "₹12LPA" },
  { title: "UI/UX Designer", company: "Adobe", location: "Remote", salary: "₹9LPA" },
  { title: "Data Scientist", company: "TCS", location: "Chennai", salary: "₹11LPA" },
];

const jobList = document.getElementById("jobList");
const jobInput = document.getElementById("jobInput");
const searchBtn = document.getElementById("searchBtn");

function displayJobs(filter = "") {
  jobList.innerHTML = "";
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(filter.toLowerCase()) ||
    job.company.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.className = "job-card";
    jobCard.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p><strong>Salary:</strong> ${job.salary}</p>
      <button class="apply-btn">Apply Now</button>
    `;
    jobList.appendChild(jobCard);
  });
}

searchBtn.addEventListener("click", () => {
  const keyword = jobInput.value.trim();
  displayJobs(keyword);
});

// Display all jobs initially
displayJobs();
