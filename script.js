// -------------------------
// 1. Smooth Scroll for Navbar
// -------------------------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// -------------------------
// 2. Hero Section Buttons Hover Animation
// -------------------------
document.querySelectorAll(".herosec button").forEach((btn) => {
  btn.addEventListener("mouseover", () => {
    btn.style.transform = "scale(1.1)";
    btn.style.transition = "transform 0.3s ease";
  });
  btn.addEventListener("mouseout", () => {
    btn.style.transform = "scale(1)";
  });
});

// -------------------------
// 3. Footer Dynamic Year
// -------------------------
document.getElementById("year").textContent = new Date().getFullYear();

// -------------------------
// 4. Project Card Hover Animation
// -------------------------
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "translateY(-5px) scale(1.02)";
    card.style.transition = "transform 0.3s ease";
  });
  card.addEventListener("mouseout", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// -------------------------
// 5. Scroll-to-Top Button (Extra Feature)
// -------------------------
const topBtn = document.createElement("button");
topBtn.innerHTML = "⬆ Top";
topBtn.id = "topBtn";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.backgroundColor = "#007bff";
topBtn.style.color = "white";
topBtn.style.border = "none";
topBtn.style.borderRadius = "8px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";

// Show button on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

// Scroll to top on click
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document
  .getElementById("contactForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = {
      name: this.name.value,
      email: this.email.value,
      message: this.message.value,
    };

    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Message sent successfully!");
        this.reset();
      } else {
        alert("Failed to send message. Try again later.");
      }
    } catch (error) {
      alert("Error sending message. Try again later.");
      console.error(error);
    }
  });
