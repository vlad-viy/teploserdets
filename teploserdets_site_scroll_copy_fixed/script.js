const donateButtons = document.querySelectorAll(".btn-donate");
const moreButtons = document.querySelectorAll(".btn-more");
const closeButtons = document.querySelectorAll("[data-close]");
const donateModal = document.getElementById("donateModal");
const modalText = document.getElementById("modalText");
const donateDetails = document.getElementById("donateDetails");
const copyDetails = document.getElementById("copyDetails");

function openModal(modal) {
  modal.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeModal(modal) {
  modal.classList.remove("active");
  const hasOpenModal = document.querySelector(".modal.active");
  if (!hasOpenModal) {
    document.body.classList.remove("no-scroll");
  }
}

donateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const childName = button.dataset.child;
    const payText = button.dataset.pay || "";
    modalText.textContent = `Вы выбрали сбор для: ${childName}`;

    donateDetails.innerHTML = payText
      .split("\n")
      .map(line => `<p>${line}</p>`)
      .join("");

    copyDetails.dataset.copy = button.dataset.copyPhone || "89048739347";
    openModal(donateModal);
  });
});

moreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.modal);
    openModal(modal);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.getElementById(button.dataset.close);
    closeModal(modal);
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.active").forEach(closeModal);
  }
});

copyDetails.addEventListener("click", async () => {
  const details = copyDetails.dataset.copy || "";
  try {
    await navigator.clipboard.writeText(details);
    copyDetails.textContent = "Скопировано";
    setTimeout(() => {
      copyDetails.textContent = "Скопировать реквизиты";
    }, 1800);
  } catch (error) {
    alert("Не удалось скопировать. Скопируйте реквизиты вручную.");
  }
});
