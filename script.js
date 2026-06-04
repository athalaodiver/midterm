// View More Button
const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", () => {

  const aboutSection = document.getElementById("about");

  aboutSection.scrollIntoView({
    behavior: "smooth"
  });

});

// Download Button
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
  alert("CV Download Started!");
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {

    formMessage.textContent = "Please fill out all fields.";
    formMessage.style.color = "red";

  } else {

    formMessage.textContent = "Message sent successfully!";
    formMessage.style.color = "green";

    contactForm.reset();
  }

});