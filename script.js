// Dynamic home page to display users data if logged in or not
const body = document.getElementById('homeContainer');
const localStorageItem = 'users'

// Get all users from local storage
const users = JSON.parse(localStorage.getItem(localStorageItem)) || [];

// Check if any user is logged in
const loggedInUser = users.find(user => user.isLoggedIn);

if (loggedInUser) {
    // if user is logged in, display welcome message and user data
    body.innerHTML = "";
    body.innerHTML = `
        <a href="user.html"> <button class="p-3 absolute top-5 right-5 bg-white border-gray-400 border text-base text-blue-700">View all users</button></a>  
        <div class="flex flex-col gap-4 p-4 border-2 border-gray-500 w-full">
            <h2 class="text-2xl font-semibold">Welcome <span class="text-blue-700">${loggedInUser.name}</span>!</h2>
            <p>Your Email: ${loggedInUser.email}</p>
            <p>Your Age: ${loggedInUser.age}</p>
            <p>Your Phone: ${loggedInUser.phone}</p>
            <p>Your Job: ${loggedInUser.job}</p>
            <button id="logoutBtn" onclick="logOutUser()" class="p-3 bg-red-700 text-white">Logout</button>
        </div>
    `;
}

function logOutUser() {
    // set isLoggedIn to false for the logged in user
    const users = JSON.parse(localStorage.getItem(localStorageItem)) || [];
    const updatedUsers = users.map(user => {
        if (user.isLoggedIn) {
            return { ...user, isLoggedIn: false };
        }
        return user;
    });
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    // redirect to home page
    window.location.href = "index.html"
};