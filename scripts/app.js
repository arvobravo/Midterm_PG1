const optBtn = document.getElementById("optToggleBtn");
const dropdownOption = document.getElementById("dropdownOpt")
const scrBtn = document.getElementById("scrollBtn");

const setBtns = document.querySelectorAll(".setBtns");
const toggleImages = document.querySelectorAll(".toggle-img");

optBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownOption.classList.toggle("show");
});

scrBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "instant"
    })
});

setBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selectedSet = btn.dataset.set;

        toggleImages.forEach((img) => {
            img.src = selectedSet === "alt" ? img.dataset.alt : img.dataset.default;
        });

        setBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active")
    })
});