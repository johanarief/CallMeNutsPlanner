function showTab(name) {
  document.querySelectorAll("section").forEach(s => s.hidden = true);
  document.getElementById(name).hidden = false;
}

const table = document.getElementById("schedule");

for (let hour = 0; hour < 24; hour++) {
  const suffix = hour < 12 ? "AM" : "PM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  const label = display + " " + suffix;

  let row = "<tr><th>" + label + "</th>";
  for (let day = 0; day < 7; day++) {
    row += `<td class="wrap-text" data-day="${day}" data-hour="${hour}"></td>`;
  }
  row += "</tr>";

  table.innerHTML += row;
}

function addBlock(day, hour, title) {
  const cell = document.querySelector(`td[data-day="${day}"][data-hour="${hour}"]`);
  cell.textContent = title;
}

addBlock(0, 9, "Maths revision");   
addBlock(2, 14, "Chemistry");    