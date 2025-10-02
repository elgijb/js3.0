const daySelect = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const fioOutput = document.getElementById("fioOutput");

function showResult() {
  console.log("Значение поменялось!");

  const adjective = daySelect.options[daySelect.selectedIndex].dataset.word;
  const color = monthSelect.options[monthSelect.selectedIndex].dataset.word;
  const animal = yearSelect.options[yearSelect.selectedIndex].dataset.word;

  console.log(adjective);
  console.log(color);
  console.log(animal);

  fioOutput.value = `${adjective} ${color} ${animal}`;
}

daySelect.addEventListener("change", showResult);
monthSelect.addEventListener("change", showResult);
yearSelect.addEventListener("change", showResult);
