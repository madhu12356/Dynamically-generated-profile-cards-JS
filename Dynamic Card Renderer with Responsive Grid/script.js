const icons = [
  "https://cdn-icons-png.flaticon.com/512/5231/5231019.png",
  "https://cdn-icons-png.flaticon.com/512/4842/4842456.png",
  "https://cdn-icons-png.flaticon.com/512/3371/3371977.png",
  "https://cdn-icons-png.flaticon.com/512/2118/2118573.png",
  "https://cdn-icons-png.flaticon.com/512/921/921139.png",
  "https://cdn-icons-png.flaticon.com/512/4527/4527703.png"
];

const names = ["Charani", "Kowshika", "Sravani", "Lavanay", "Viajya", "Gowthami"];

const container = document.getElementById("card-container");

icons.forEach((src, index) => {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = src;
  img.alt = "icon";

  const details = document.createElement("div");
  details.className = "details";
  details.innerHTML = `
    <h3>${names[index]}</h3>
    <p>Age: ${20 + index}</p>
    <p>Status: Active</p>
    <p>Profession: Student</p>
    <div class="buttons">
      <button class="follow">Follow</button>
      <button class="remove">Remove</button>
    </div>
    <div class="social-icons">
      <i class="fab fa-facebook-f"></i>
      <i class="fab fa-instagram"></i>
      <i class="fab fa-linkedin-in"></i>
    </div>
  `;

  card.appendChild(img);
  card.appendChild(details);

  // Expand card on click
  card.addEventListener("click", (e) => {
    // Prevent button clicks from toggling card
    if (!e.target.classList.contains("follow") && !e.target.classList.contains("remove")) {
      card.classList.toggle("active");
    }
  });

  // Follow button toggle
  details.querySelector(".follow").addEventListener("click", (e) => {
    e.stopPropagation(); // prevent card toggle
    const btn = e.target;
    if (btn.textContent === "Follow") {
      btn.textContent = "Following";
      btn.style.backgroundColor = "#28a745"; // green when following
    } else {
      btn.textContent = "Follow";
      btn.style.backgroundColor = "#0077ff"; // back to blue
    }
  });

  // Remove button deletes card
  details.querySelector(".remove").addEventListener("click", (e) => {
    e.stopPropagation(); // prevent card toggle
    card.remove();
  });

  container.appendChild(card);
});
