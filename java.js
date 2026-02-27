// Language toggle
const buttons = document.querySelectorAll(".lang button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

const platforms = document.querySelectorAll(".platform");

platforms.forEach((p) => {
  p.addEventListener("click", () => {
    platforms.forEach((el) => el.classList.remove("active"));
    p.classList.add("active");
  });
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((i) => {
      if (i !== item) {
        i.classList.remove("active");
        i.querySelector(".faq-toggle").textContent = "+";
      }
    });

    item.classList.toggle("active");

    const toggle = item.querySelector(".faq-toggle");
    toggle.textContent = item.classList.contains("active") ? "×" : "+";
  });
});