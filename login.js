//login functionality
const form = document.getElementById("dataForm");
const localStorageKey = "users";

//check if users email and password exists in local storage
// if exists set isLoggedIn to true and redirect to home page

form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent form submission

  const formData = new FormData(form);
  const email = formData.get("email").trim();
  const password = formData.get("password").trim();

  const users = JSON.parse(localStorage.getItem(localStorageKey)) || [];

  const existingUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (existingUser) {
    // set isLoggedIn to true for the existing user
    const updatedUsers = users.map((user) => {
      if (user.email === email && user.password === password) {
        return { ...user, isLoggedIn: true };
      }
      return user;
    });
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    // redirect to home page
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password. Please try again.");
  }
});
