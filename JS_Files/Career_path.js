function showCourses(level) {

    // Hide all course sections first
    document.getElementById("tenth").style.display = "none";
    document.getElementById("inter").style.display = "none";
    document.getElementById("btech").style.display = "none";

    // Show the selected course section
    document.getElementById(level).style.display = "block";
}
  function jai(color)
          {
              document.getElementById('left-panel').style.backgroundColor=color;
              document.getElementById('right-panel').style.backgroundColor=color;
              document.getElementById('bg').style.backgroundColor=color;
              document.getElementById('right-panel').style.backgroundColor=color;
          }