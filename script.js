window.addEventListener("DOMContentLoaded", () => {
  createInnerHtml();
});

const createInnerHtml = () => {
  const innerHtml = `
    <tr>
      <td>Brahmika</td>
      <td>Female</td>
      <td>
        <span class="dept-label">HR</span>
        <span class="dept-label">Finance</span>
      </td>
      <td>₹400000</td>
      <td>01 Jan 2026</td>
      <td>
        <button class="action-btn">Edit</button>
        <button class="action-btn">Delete</button>
      </td>
    </tr>
  `;

  document.querySelector("#table-display").innerHTML = innerHtml;
};