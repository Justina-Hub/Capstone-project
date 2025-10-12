document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('activityForm');
  const tableBody = document.querySelector('#activityTable tbody');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('activityName').value;
    const duration = document.getElementById('duration').value;
    const calories = document.getElementById('calories').value;

    // Create new row
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${name}</td>
      <td>${duration}</td>
      <td>${calories}</td>
      <td><button class="delete-btn">Delete</button></td>
    `;
    tableBody.appendChild(row);

    // Clear form fields
    form.reset();

    // Delete functionality
    row.querySelector('.delete-btn').addEventListener('click', () => {
      row.remove();
    });
  });
});
