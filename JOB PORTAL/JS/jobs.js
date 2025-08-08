const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    category: "IT",
    location: "Chennai",
    description: "Build responsive web interfaces using HTML, CSS, and JavaScript.",
  },
  {
    id: 2,
    title: "Digital Marketing Specialist",
    company: "MarketMinds",
    category: "Marketing",
    location: "Mumbai",
    description: "Plan and execute digital campaigns across social media and search engines.",
  },
  {
    id: 3,
    title: "Financial Analyst",
    company: "FinEdge",
    category: "Finance",
    location: "Bangalore",
    description: "Analyze financial data and create reports for strategic decision-making.",
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "DesignHive",
    category: "IT",
    location: "Hyderabad",
    description: "Design user-centric interfaces and improve user experience across platforms.",
  },
  {
    id: 5,
    title: "Content Writer",
    company: "WriteRight",
    category: "Marketing",
    location: "Delhi",
    description: "Create engaging content for blogs, websites, and social media.",
  },
  {
    id: 6,
    title: "Accountant",
    company: "LedgerLogic",
    category: "Finance",
    location: "Chennai",
    description: "Manage financial records, prepare tax documents, and ensure compliance.",
  },
  {
    id: 7,
    title: "Backend Developer",
    company: "CodeCraft",
    category: "IT",
    location: "Pune",
    description: "Develop server-side logic and APIs using Node.js and Express.",
  },
  {
    id: 8,
    title: "SEO Analyst",
    company: "SearchBoost",
    category: "Marketing",
    location: "Kolkata",
    description: "Optimize website content and structure to improve search engine rankings.",
  },
  {
    id: 9,
    title: "Investment Banker",
    company: "CapitalCore",
    category: "Finance",
    location: "Mumbai",
    description: "Advise clients on financial strategies and manage investment portfolios.",
  },
  {
    id: 10,
    title: "Mobile App Developer",
    company: "AppNest",
    category: "IT",
    location: "Bangalore",
    description: "Build cross-platform mobile apps using Flutter and React Native.",
  }
];


const categorySelect = document.getElementById("categoryFilter");
const locationSelect = document.getElementById("locationFilter");
const jobList = document.getElementById("jobList");

function renderJobs() {
  const selectedCategory = categorySelect.value;
  const selectedLocation = locationSelect.value;

  jobList.innerHTML = "";

  const filteredJobs = jobs.filter(job => {
    const matchCategory = selectedCategory === "" || job.category === selectedCategory;
    const matchLocation = selectedLocation === "" || job.location === selectedLocation;
    return matchCategory && matchLocation;
  });

  if (filteredJobs.length === 0) {
    jobList.innerHTML = "<p>No jobs found matching your criteria.</p>";
    return;
  }

  filteredJobs.forEach(job => {
    const card = document.createElement("div");
    card.className = "job-card";
    card.innerHTML = `
      <h4>${job.title}</h4>
      <p><strong>${job.company}</strong></p>
      <p>${job.category} - ${job.location}</p>
      <p>${job.description}</p>
      <a href="job-details.html?id=${job.id}">View Details</a>
      <button onclick="saveJob(${job.id})">Save Job</button>
    `;
    jobList.appendChild(card);
  });
}

function saveJob(id) {
  let saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
  if (!saved.includes(id)) saved.push(id);
  localStorage.setItem("savedJobs", JSON.stringify(saved));
  alert("Job saved!");
}

// Event listeners
categorySelect.addEventListener("change", renderJobs);
locationSelect.addEventListener("change", renderJobs);

// Initial render
renderJobs();
