const form = document.getElementById("feedback-form");
const feedbackDisplay = document.getElementById("feedback-display");
const comments = document.getElementById("comments");
const charCount = document.getElementById("char-count");

comments.addEventListener("input", () => {
  const length = comments.value.length;
  charCount.textContent = `${length}/300`;
  if (length > 300) {
    comments.value = comments.value.slice(0, 300);
  }
});

document.querySelector(".container").addEventListener("mouseover", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    tooltip.textContent = "💡 Type here...";
    tooltip.style.position = "absolute";
    tooltip.style.background = "#e63946";
    tooltip.style.color = "#fff";
    tooltip.style.padding = "5px 8px";
    tooltip.style.borderRadius = "4px";
    tooltip.style.fontSize = "0.8em";
    tooltip.style.whiteSpace = "nowrap";

    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = `${rect.left + rect.width / 2}px`;
    tooltip.style.top = `${rect.top - 30 + window.scrollY}px`;
    tooltip.style.transform = "translateX(-50%)";

    document.body.appendChild(tooltip);

    e.target.addEventListener(
      "mouseout",
      () => {
        tooltip.remove();
      },
      { once: true }
    );
  }
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const commentText = comments.value.trim();

  if (!username || !email || !commentText) {
    alert("Please fill in all fields before submitting.");
    return;
  }

  const entry = document.createElement("div");
  entry.classList.add("feedback-entry");
  entry.innerHTML = `<strong>${username}</strong> (${email})<br>${commentText}`;

  feedbackDisplay.appendChild(entry);
  form.reset();
  charCount.textContent = "0/300";
});

document.body.addEventListener("click", (e) => {
  console.log("Body clicked!");
});

form.addEventListener("click", (e) => {
  e.stopPropagation();
});
