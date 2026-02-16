document.querySelectorAll(".bg-blue-100").forEach((chip) => {
  chip.addEventListener("click", () => {
    chip.classList.toggle("bg-blue-100");
    chip.classList.toggle("bg-blue-600");
    chip.classList.toggle("text-blue-800");
    chip.classList.toggle("text-white");
  });
});
