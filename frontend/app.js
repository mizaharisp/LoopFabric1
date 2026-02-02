console.log("✅ app.js loaded");

function goHome() {
  window.location.href = "index.html";
}
function goSearch() {
  window.location.href = "search.html";
}
function goFix() {
  window.location.href = "fix.html";
}
function goTailor() {
  window.location.href = "tailor.html";
}
function goRegister() {
  window.location.href = "register.html";
}

function scrollTailors() {
  document.getElementById("tailors").scrollBy({ left: 250, behavior: "smooth" });
}

function ideas() {
  const imageInput = document.getElementById("imageInput");
  const fabric = document.getElementById("fabricInput").value;
  const condition = document.getElementById("conditionInput").value;

  if (!imageInput.files[0]) {
    document.getElementById("idea").innerText = "Please select an image.";
    return;
  }

  const formData = new FormData();
  formData.append("image", imageInput.files[0]);
  formData.append("fabric", fabric);
  formData.append("condition", condition);

  fetch("http://localhost:5000/analyze", {
    method: "POST",
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      const analysis = data.analysis;
      document.getElementById("idea").innerText = 
        `${analysis.bestUse}\nSuggestions: ${analysis.suggestions.join(', ')}`;
    } else {
      document.getElementById("idea").innerText = "Error: " + data.message;
    }
  })
  .catch(error => {
    console.error("Error:", error);
    document.getElementById("idea").innerText = "Failed to get ideas. Please try again.";
  });
}

const cards = document.querySelectorAll('.flip-card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    card.querySelector('.flip-card-inner').classList.toggle('is-flipped');
  });
});
