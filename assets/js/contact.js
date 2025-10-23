function validateForm() {
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  const name = document.querySelector("#name");
  const subject = document.querySelector("#subject");

  const emailErrorElement = document.querySelector(".email_error");
  const messageErrorElement = document.querySelector(".message_error");
  const subjectErrorElement = document.querySelector(".subject_error");
  const nameErrorElement = document.querySelector(".name_error");

  let isValid = true;

  // Clear previous error messages
  email.setCustomValidity("");
  message.setCustomValidity("");
  name.setCustomValidity("");
  subject.setCustomValidity("");

  emailErrorElement.textContent = "";
  messageErrorElement.textContent = "";
  nameErrorElement.textContent = "";
  subjectErrorElement.textContent = "";

  // Simple email validation
  if (!email.value.includes("@")) {
    const message = "Please enter a valid email address.";
    email.setCustomValidity(message);
    const errorElement = document.querySelector(".email_error");
    errorElement.textContent = message;
    isValid = false;
  }

  // Message length validation
  if (message.value.length < 10) {
    const ErrorMessage = "Message must be at least 10 characters long.";
    message.setCustomValidity(ErrorMessage);
    const errorElement = document.querySelector(".message_error");
    errorElement.textContent = ErrorMessage;
    isValid = false;
  }

  // check if fields are not empty
  if (!name.value) {
    const message = `Name is required`;
    name.setCustomValidity(message);
    nameErrorElement.textContent = message;
    isValid = false;
  }

  if (!subject.value) {
    const message = `Subject is required`;
    subject.setCustomValidity(message);
    subjectErrorElement.textContent = message;
    isValid = false;
  }

  if (!message.value) {
    const messageError = `Message is required`;
    message.setCustomValidity(messageError);
    messageErrorElement.textContent = messageError;
    isValid = false;
  }

  if (!email.value) {
    const message = `Email is required`;
    email.setCustomValidity(message);
    emailErrorElement.textContent = message;
    isValid = false;
  }

  return isValid;
}
document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
      const successMessage = document.querySelector(".success");
      successMessage.style.display = "block";
    }
  });
