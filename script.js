let employeePayrollList = [];

window.addEventListener("DOMContentLoaded", () => {
  employeePayrollList = getEmployeePayrollDataFromStorage();
  createInnerHtml();
});

const getEmployeePayrollDataFromStorage = () => {
  let employeePayrollList = JSON.parse(localStorage.getItem("EmployeePayrollList"));

  if (employeePayrollList !== undefined && employeePayrollList !== null) {
    return employeePayrollList;
  }

  return [];
};

const createInnerHtml = () => {
  let innerHtml = "";

  for (const employeePayrollData of employeePayrollList) {
    innerHtml += `
      <tr>
        <td>${employeePayrollData._name || employeePayrollData.name}</td>
        <td>${employeePayrollData._gender || employeePayrollData.gender}</td>
        <td>${getDepartmentHtml(employeePayrollData._department || employeePayrollData.department)}</td>
        <td>₹${employeePayrollData._salary || employeePayrollData.salary}</td>
        <td>${employeePayrollData._startDate || employeePayrollData.startDate}</td>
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
  if (!departmentList) return "";

  let departmentHtml = "";

  for (const department of departmentList) {
    departmentHtml += `<span class="dept-label">${department}</span>`;
  }

  return departmentHtml;
};