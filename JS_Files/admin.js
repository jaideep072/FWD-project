// USER COUNT
document.getElementById("userCount").innerText =
  localStorage.getItem("userCount") || 0;

// LOAD RESOURCES
let resources = JSON.parse(localStorage.getItem("resources")) || [];

function showResources() {
  const list = document.getElementById("resourceList");
  list.innerHTML = "";
  resources.forEach(r => {
    const li = document.createElement("li");
    li.innerText = `${r.name} - ${r.link}`;
    list.appendChild(li);
  });
}

function addResource() {
  const name = document.getElementById("resName").value;
  const link = document.getElementById("resLink").value;
  if (!name || !link) return;

  resources.push({ name, link });
  localStorage.setItem("resources", JSON.stringify(resources));
  showResources();

  document.getElementById("resName").value = "";
  document.getElementById("resLink").value = "";
}

// LOAD FEEDBACK
function showFeedback() {
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  const list = document.getElementById("feedbackList");
  list.innerHTML = "";

  feedbacks.forEach((f, i) => {
    const li = document.createElement("li");
    li.innerText = (i + 1) + ". " + f;
    list.appendChild(li);
  });
}

showResources();
showFeedback();

    function jai(color)
          {
              document.getElementById('background').style.backgroundColor=color;
              document.getElementById('content').style.backgroundColor=color;
              document.getElementById('box').style.backgroundColor=color;
              document.getElementById('bg').style.backgroundColor=color;
          }