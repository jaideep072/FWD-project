 function jai(color)
          {
              document.getElementById('sidebar').style.backgroundColor=color;
              document.getElementById('right-panel').style.backgroundColor=color;
              document.getElementById('bg').style.backgroundColor=color;
              document.getElementById('right-panel').style.backgroundColor=color;
          }

          
const resources = [
  { title: "NCERT Physics", exam: "JEE / NEET", classLevel: "11th - 12th" },
  { title: "RS Aggarwal Mathematics", exam: "CBSE Board", classLevel: "9th - 10th" },
  { title: "Lucent’s General Knowledge", exam: "UPSC / SSC", classLevel: "Graduate Level" },
  { title: "Arihant Biology Guide", exam: "NEET", classLevel: "12th" },
  { title: "MTG Foundation Science", exam: "Olympiads", classLevel: "8th - 10th" },
  { title: "Quantitative Aptitude by R.S. Aggarwal", exam: "Bank / SSC", classLevel: "Graduate Level" },
  { title: "H.C. Verma - Concepts of Physics Vol 1 & 2", exam: "JEE / NEET", classLevel: "11th - 12th" },
  { title: "Lakhmir Singh Chemistry", exam: "CBSE Board", classLevel: "9th - 10th" },
  { title: "Pradeep’s Biology", exam: "NEET / CBSE", classLevel: "11th - 12th" },
  { title: "S. Chand Mathematics", exam: "CBSE / ICSE Board", classLevel: "8th - 10th" },
  { title: "NCERT Exemplar Problems", exam: "Olympiads / CBSE", classLevel: "6th - 12th" },
  { title: "Modern ABC Chemistry", exam: "NEET / CBSE", classLevel: "11th - 12th" },
  { title: "Pearson Guide to Quantitative Aptitude", exam: "CAT / MBA", classLevel: "Graduate Level" },
  { title: "Manorama Yearbook", exam: "UPSC / SSC", classLevel: "Graduate Level" },
  { title: "Arihant Pathfinder NDA Book", exam: "NDA / Defence Exams", classLevel: "12th" },
  { title: "Objective English by S.P. Bakshi", exam: "Bank / SSC", classLevel: "Graduate Level" },
  { title: "NCERT Mathematics", exam: "Foundation / CBSE", classLevel: "6th - 8th" },
  { title: "Oswaal Question Bank", exam: "CBSE / ICSE Boards", classLevel: "10th - 12th" },
  { title: "Together With English", exam: "CBSE Board", classLevel: "9th - 12th" },
  { title: "Arihant Olympiad Series", exam: "Science & Math Olympiads", classLevel: "6th - 10th" }
];


const container = document.getElementById("resourceGrid");
const input = document.getElementById("searchInput");


function displayResources(list) {
  container.innerHTML = "";
  list.forEach(resource => {
    const div = document.createElement("div");
    div.className = "resource-card";
    div.innerHTML = `
      <h3>${resource.title}</h3>
      <p><strong>Exam:</strong> ${resource.exam}</p>
      <p><strong>Class:</strong> ${resource.classLevel}</p>
    `;
    container.appendChild(div);
  });
}


input.oninput = () => {
  const keyword = input.value.toLowerCase();
  const filtered = resources.filter(res =>
    res.title.toLowerCase().includes(keyword) ||
    res.exam.toLowerCase().includes(keyword) ||
    res.classLevel.toLowerCase().includes(keyword)
  );
  displayResources(filtered);
};


displayResources(resources);