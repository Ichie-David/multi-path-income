// Save progress to local storage simulation (using variables since localStorage isn't available)
let progressData = {};

document.querySelectorAll(".tracker-checkbox").forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    progressData[this.id] = this.checked;

    // Visual feedback
    const parentItem = this.closest(".tracker-item");
    if (this.checked) {
      parentItem.style.backgroundColor = "#d4edda";
      parentItem.style.transform = "scale(1.02)";
    } else {
      parentItem.style.backgroundColor = "white";
      parentItem.style.transform = "scale(1)";
    }
  });
});

// Add smooth scrolling for better UX
document.querySelectorAll(".phase").forEach((phase, index) => {
  phase.style.animationDelay = `${index * 0.1}s`;
});

// Add some interactive elements to voice notes
document.querySelectorAll(".voice-note").forEach((note) => {
  note.addEventListener("click", function () {
    this.style.transform =
      this.style.transform === "scale(1.02)" ? "scale(1)" : "scale(1.02)";
  });
});
