
  function openModal(img, title, desc) {
    const modal = document.getElementById("projectModal");

    document.getElementById("modalImg").src = img;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;

    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}

// Close modal when clicking outside content
window.addEventListener("click", function (e) {
    const modal = document.getElementById("projectModal");

    if (e.target === modal) {
        modal.style.display = "none";
    }
});


document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const successMsg = document.getElementById("successMsg");

    if (!contactForm) {
        console.error("Contact form not found!");
        return;
    }

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // 🚨 stops page jump/reload

        successMsg.style.display = "block";

        setTimeout(() => {
            successMsg.style.display = "none";
        }, 3000);

        contactForm.reset();
    });

});

function goHome() {
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
}

function goSkills() {
    document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
}

function goContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function goInterest() {
    document.getElementById("interest").scrollIntoView({ behavior: "smooth" });
}