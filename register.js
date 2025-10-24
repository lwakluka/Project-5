const form = document.getElementById("dataForm");
const localStorageKey = "users";

// Event listener for form submission
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent form from submitting normally

  const formData = {
    name: form.name.value,
    email: form.email.value,
    age: form.age.value,
    phone: form.phone.value,
    job: form.job.value,
    password: form.password.value,
    isLoggedIn: false,
  };

  const storedData = JSON.parse(localStorage.getItem(localStorageKey)) || [];
  storedData.push(formData);
  console.log(storedData);
  localStorage.setItem(localStorageKey, JSON.stringify(storedData));

  form.reset(); // Clear the form

  // Redirect to login page after registration
  window.location.href = "login.html";
});
