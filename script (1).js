    document.querySelectorAll("input[type=file]").forEach((input, index) => {
  input.addEventListener("change", () => {
    const video = input.nextElementSibling;
    const status = input.parentElement.querySelector(".status");

    const file = input.files[0];
    if (file) {
      video.src = URL.createObjectURL(file);
      status.textContent = "Processing...";
      status.style.background = "#ff8800";

      setTimeout(() => {
        status.textContent = "Detected ✔";
        status.style.background = "#00ff99";
      }, 3000);
    }
  });
});
function scrollToGrid() {
  document.querySelector(".grid").scrollIntoView({
    behavior: "smooth"
  });
}
// function openResults() {
//   alert("Going to dashboard!");
//   window.location.href = "dashboard.html";
// }


