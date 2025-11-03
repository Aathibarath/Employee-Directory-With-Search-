const employees = [
  { name: "Aadhi Barath", role: "Team Leader", department: "CSE", image: "https://randomuser.me/api/portraits/men/10.jpg" },
  { name: "Akash Raj", role: "Frontend Developer", department: "CSE", image: "https://randomuser.me/api/portraits/men/11.jpg" },
  { name: "Dinesh", role: "Backend Developer", department: "CSE", image: "https://randomuser.me/api/portraits/men/12.jpg" },
  { name: "Enoch Jebastin", role: "UI/UX Designer", department: "CSE", image: "https://randomuser.me/api/portraits/men/13.jpg" },
  { name: "Ilam Barath", role: "Database Manager", department: "CSE", image: "https://randomuser.me/api/portraits/men/14.jpg" },
  { name: "Manthiri Kumar", role: "Tester", department: "CSE", image: "https://randomuser.me/api/portraits/men/15.jpg" }
];

const employeeList = document.getElementById("employeeList");
const searchInput = document.getElementById("searchInput");

function displayEmployees(list) {
  employeeList.innerHTML = "";
  list.forEach(emp => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${emp.image}" alt="${emp.name}">
      <h2>${emp.name}</h2>
      <p>${emp.role}</p>
      <p><b>${emp.department}</b></p>
    `;
    employeeList.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(value) ||
    emp.department.toLowerCase().includes(value)
  );
  displayEmployees(filtered);
});

displayEmployees(employees);

