window.addEventListener("DOMContentLoaded", () => {
  createInnerHtml();
});

const employeePayrollList = [
  {
    name: "Brahmika",
    gender: "Female",
    department: ["HR", "Finance"],
    salary: "400000",
    startDate: "01 Jan 2026"
  },
  {
    name: "Karthik",
    gender: "Male",
    department: ["Engineer"],
    salary: "500000",
    startDate: "05 Jan 2026"
  }
];

const createInnerHtml = () => {
  let innerHtml = "";

  for (const employeePayrollData of employeePayrollList) {
    innerHtml += `
      <tr>
        <td>${employeePayrollData.name}</td>
        <td>${employeePayrollData.gender}</td>
        <td>${getDepartmentHtml(employeePayrollData.department)}</td>
        <td>₹${employeePayrollData.salary}</td>
        <td>${employeePayrollData.startDate}</td>
        <td>
          <button class="action-btn">Edit</button>
          <button class="action-btn">Delete</button>
        </td>
      </tr>
    `;
  }

  document.querySelector("#table-display").innerHTML = innerHtml;
  document.querySelector(".emp-count").textContent = employeePayrollList.length;
};

const getDepartmentHtml = (departmentList) => {
  let departmentHtml = "";

  for (const department of departmentList) {
    departmentHtml += `<span class="dept-label">${department}</span>`;
  }

  return departmentHtml;
};