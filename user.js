//From the form in the html let's grab the elements we need and create a form that storest the data in the local storage and fetches it i the table

const form = document.getElementById("dataForm");
const tableBody = document.getElementById("tableBody");
const localStorageKey = "users";

// Function to load data from local storage and display it in the table
function loadData() {
  const storedData = JSON.parse(localStorage.getItem(localStorageKey)) || [];
  tableBody.innerHTML = `<tr class="bg-gray-200">
        <th class="p-3">Name</th>
        <th class="p-3">Email</th>
        <th class="p-3">Age</th>
        <th class="p-3">Phone Number</th>
        <th class="p-3">Job Role</th>
        <th class="p-3">Action</th>
      </tr>`;

  storedData.forEach((data, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td class="p-3">${data.name}</td>
            <td class="p-3">${data.email}</td>
            <td class="p-3">${data.age}</td>
            <td class="p-3">${data.phone}</td>
            <td class="p-3">${data.job}</td>
            <td class="flex items-end justify-end"><button class="p-2 px-10 text-white bg-red-700 py-3" onclick="deleteRow(${index})">Delete</button></td>
        `;
    tableBody.appendChild(row);
  });
}

// Function to delete a row from the table and local storage
function deleteRow(index) {
  const storedData = JSON.parse(localStorage.getItem(localStorageKey)) || [];
  storedData.splice(index, 1); // Remove the item at the specified index
  localStorage.setItem(localStorageKey, JSON.stringify(storedData)); // Setting the localstorage
  loadData(); // Refresh the table
}

// Load existing dataForm on page load
window.onload = loadData;
