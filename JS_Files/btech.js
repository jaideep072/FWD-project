const commonResources = [
  { name: "Coursera", link: "https://www.coursera.org" },
  { name: "Udemy", link: "https://www.udemy.com" },
  { name: "edX", link: "https://www.edx.org" },
  { name: "AWS Training", link: "https://aws.amazon.com/training" },
  { name: "Google Careers", link: "https://careers.google.com" },
  { name: "Microsoft Learn", link: "https://learn.microsoft.com" },
  { name: "Amazon Jobs", link: "https://www.amazon.jobs" },
  { name: "Infosys Careers", link: "https://www.infosys.com/careers" },
  { name: "TCS Careers", link: "https://www.tcs.com/careers" },
  { name: "LinkedIn Learning", link: "https://www.linkedin.com/learning" },
  { name: "Internshala", link: "https://internshala.com" },
  { name: "Indeed", link: "https://www.indeed.com" },
  { name: "Glassdoor", link: "https://www.glassdoor.com" },
  { name: "GeeksforGeeks", link: "https://www.geeksforgeeks.org" },
  { name: "HackerRank", link: "https://www.hackerrank.com" },
  { name: "LeetCode", link: "https://leetcode.com" },
  { name: "Kaggle", link: "https://www.kaggle.com" },
  { name: "FreeCodeCamp", link: "https://www.freecodecamp.org" },
  { name: "Simplilearn", link: "https://www.simplilearn.com" },
  { name: "Great Learning", link: "https://www.mygreatlearning.com" }
];

const btechData = [
  { title: "Data Science", company: "Coursera", location: "Online", resources: commonResources },
  { title: "Artificial Intelligence", company: "Udemy", location: "Online", resources: commonResources },
  { title: "Cloud Computing", company: "AWS", location: "Online", resources: commonResources },
  { title: "Web Development Internship", company: "Google", location: "Hyderabad", resources: commonResources },
  { title: "AI Internship", company: "Microsoft", location: "Bangalore", resources: commonResources },
  { title: "Software Internship", company: "Amazon", location: "Chennai", resources: commonResources },
  { title: "Cyber Security Internship", company: "TCS", location: "Pune", resources: commonResources },
  { title: "Data Analyst Internship", company: "Infosys", location: "Mysore", resources: commonResources }
];

const container = document.getElementById("container");
const input = document.getElementById("searchBox");

function displayBtech(list) {
  container.innerHTML = "";

  list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    const resourceHTML = `
      <div class="resources">
        <strong>Resources:</strong><br>
        ${item.resources
          .map(r => `<a href="${r.link}" target="_blank">${r.name}</a>`)
          .join(" | ")}
      </div>
    `;

    div.innerHTML = `
      <h3>${item.title}</h3>
      <p><strong>Company:</strong> ${item.company}</p>
      <span><strong>Location:</strong> ${item.location}</span>
      ${resourceHTML}
    `;

    container.appendChild(div);
  });
}

input.oninput = () => {
  const keyword = input.value.toLowerCase();
  const filtered = btechData.filter(item =>
    item.title.toLowerCase().includes(keyword) ||
    item.company.toLowerCase().includes(keyword) ||
    item.location.toLowerCase().includes(keyword)
  );
  displayBtech(filtered);
};

displayBtech(btechData);