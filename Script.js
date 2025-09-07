// ----- Interactive Feature 1: Background Color Changer -----
const colorBtn = document.getElementById('color-btn');
colorBtn.addEventListener('click', () => {
  // Change background color to a random color
  const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
});


// ----- Interactive Feature 2: Live Character Counter -----
const textInput = document.getElementById('text-input');
const charCount = document.getElementById('char-count');

textInput.addEventListener('input', () => {
  charCount.textContent = textInput.value.length;
});


// ----- Custom Form Validation -----
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent form from submitting by default

  // Clear previous errors and success message
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formSuccess.textContent = '';

  let isValid = true;

  // Validate Name: required, min length 2
  if (!nameInput.value.trim()) {
    nameError.textContent = 'Name is required.';
    isValid = false;
  } else if (nameInput.value.trim().length < 2) {
    nameError.textContent = 'Name must be at least 2 characters.';
    isValid = false;
  }

  // Validate Email: required, basic email pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email is required.';
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  // Validate Message: required, min length 10
  if (!messageInput.value.trim()) {
    messageError.textContent = 'Message is required.';
    isValid = false;
  } else if (messageInput.value.trim().length < 10) {
    messageError.textContent = 'Message must be at least 10 characters.';
    isValid = false;
  }

  // If all validations pass, simulate form submission success
  if (isValid) {
    formSuccess.textContent = 'Thank you for contacting us!';
    form.reset();
    charCount.textContent = '0'; // reset character counter too
  }
});
