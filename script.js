const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector("#video-modal");

function openModal(title = "مدارس وُد", text = "من بستان المدرسة إلى مشاريع المجتمع — نغطي أثر التعلم في حياة الطلاب والبيئة.") {
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector("h3").textContent = title;
  modal.querySelector(".modal-placeholder p").textContent = text;
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelector(".modal-close")?.addEventListener("click", closeModal);
document.querySelector(".modal-backdrop")?.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.querySelector("#visit-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.innerHTML = "تم استلام طلبك ✓";
  button.disabled = true;
  setTimeout(() => {
    event.currentTarget.reset();
    button.innerHTML = 'احجز زيارة <span>←</span>';
    button.disabled = false;
  }, 3500);
});
