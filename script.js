
// إنشاء النجوم المتحركة
const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
  const star = document.createElement("span");
  star.className = "star";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = (2 + Math.random() * 4) + "s";

  starsContainer.appendChild(star);
}

// ظهور العناصر تدريجياً عند التمرير
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

// زر اكتشاف الحكاية
document.getElementById("discover").addEventListener("click", () => {
  document.querySelector(".intro").scrollIntoView({
    behavior: "smooth"
  });
});
