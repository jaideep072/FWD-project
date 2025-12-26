const resourcesList = [
  { name: "NCERT Books", link: "https://ncert.nic.in" },
  { name: "BYJU'S", link: "https://byjus.com" },
  { name: "Unacademy", link: "https://unacademy.com" },
  { name: "Vedantu", link: "https://www.vedantu.com" },
  { name: "Khan Academy", link: "https://www.khanacademy.org" },
  { name: "Toppr", link: "https://www.toppr.com" },
  { name: "Physics Wallah", link: "https://www.pw.live" },
  { name: "Aakash Institute", link: "https://www.aakash.ac.in" },
  { name: "Allen Career Institute", link: "https://www.allen.ac.in" },
  { name: "Resonance", link: "https://www.resonance.ac.in" },
  { name: "FIITJEE", link: "https://www.fiitjee.com" },
  { name: "Embibe", link: "https://www.embibe.com" },
  { name: "Doubtnut", link: "https://www.doubtnut.com" },
  { name: "Chegg India", link: "https://www.cheggindia.com" },
  { name: "Swayam", link: "https://swayam.gov.in" },
  { name: "eGyanKosh", link: "https://egyankosh.ac.in" },
  { name: "OpenLearn", link: "https://www.open.edu/openlearn" },
  { name: "MIT OpenCourseWare", link: "https://ocw.mit.edu" },
  { name: "CollegeDunia", link: "https://collegedunia.com" },
  { name: "Shiksha", link: "https://www.shiksha.com" }
];

const interData = [
  { type: "Book", name: "HC Verma Physics", institute: "Concepts of Physics", location: "India" },
  { type: "Book", name: "RD Sharma Mathematics", institute: "Maths", location: "India" },
  { type: "Book", name: "Morrison Boyd Chemistry", institute: "Organic Chemistry", location: "India" },
  { type: "College", name: "IIT Hyderabad", institute: "Engineering", location: "Hyderabad" },
  { type: "College", name: "NIT Warangal", institute: "Engineering", location: "Warangal" },
  { type: "College", name: "IIIT Bangalore", institute: "Engineering", location: "Bangalore" },
  { type: "College", name: "VIT University", institute: "Engineering", location: "Vellore" }
];

const container = document.getElementById("container");
const input = document.getElementById("searchBox");

function displayInter(list) {
  container.innerHTML = "";

  list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    const resHTML = `
      <div class="resources">
        <strong>Resources:</strong><br>
        ${resourcesList.map(r =>
          `<a href="${r.link}" target="_blank">${r.name}</a>`
        ).join(" | ")}
      </div>
    `;

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p><strong>Type:</strong> ${item.type}</p>
      <span><strong>Location:</strong> ${item.location}</span>
      ${resHTML}
    `;

    container.appendChild(div);
  });
}

input.oninput = () => {
  const keyword = input.value.toLowerCase();
  const filtered = interData.filter(item =>
    item.name.toLowerCase().includes(keyword) ||
    item.type.toLowerCase().includes(keyword) ||
    item.location.toLowerCase().includes(keyword)
  );
  displayInter(filtered);
};

displayInter(interData);